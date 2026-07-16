use atomic_write_file::AtomicWriteFile;
use serde::{Deserialize, Serialize};
use std::fs;
use std::io::Write;
use std::path::{Component, Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};

static TEMP_PROJECT_COUNTER: AtomicU64 = AtomicU64::new(0);

#[derive(Serialize)]
struct AppInfo {
    name: &'static str,
    version: &'static str,
    promise: &'static str,
}

#[derive(Deserialize)]
struct ProjectTemplateFile {
    relative_path: String,
    content: String,
}

#[derive(Deserialize)]
struct CreateProjectInput {
    workspace_path: String,
    project_name: String,
    files: Vec<ProjectTemplateFile>,
}

#[derive(Serialize)]
struct CreatedProject {
    name: String,
    root_path: String,
}

#[derive(Serialize)]
struct ProjectFile {
    relative_path: String,
}

#[derive(Deserialize)]
struct ProjectFileInput {
    project_root: String,
    relative_path: String,
}

#[derive(Deserialize)]
struct WriteProjectFileInput {
    project_root: String,
    relative_path: String,
    content: String,
}

#[tauri::command]
fn app_info() -> AppInfo {
    AppInfo {
        name: "XIL",
        version: env!("CARGO_PKG_VERSION"),
        promise: "Safe, quality, amazing.",
    }
}

#[tauri::command]
fn create_project(input: CreateProjectInput) -> Result<CreatedProject, String> {
    let workspace = PathBuf::from(&input.workspace_path);
    validate_workspace_path(&workspace)?;

    let project_name = sanitize_project_name(&input.project_name)?;
    let project_root = workspace.join(&project_name);

    if project_root.exists() {
        return Err("A project with that name already exists in this workspace.".to_string());
    }

    let staging_root = create_staging_directory(&workspace)?;
    let creation_result = populate_project(&staging_root, input.files).and_then(|()| {
        fs::rename(&staging_root, &project_root)
            .map_err(|error| format_safe_error("finish creating project", error))
    });

    if let Err(error) = creation_result {
        let _ = fs::remove_dir_all(&staging_root);
        return Err(error);
    }

    Ok(CreatedProject {
        name: project_name,
        root_path: project_root.to_string_lossy().to_string(),
    })
}

#[tauri::command]
fn list_project_files(project_root: String) -> Result<Vec<ProjectFile>, String> {
    let root = validate_project_root(Path::new(&project_root))?;
    let mut files = Vec::new();
    collect_markdown_files(&root, &root, &mut files)?;
    files.sort_by(|left, right| left.relative_path.cmp(&right.relative_path));
    Ok(files)
}

#[tauri::command]
fn read_project_file(input: ProjectFileInput) -> Result<String, String> {
    let path = validated_existing_project_file(&input.project_root, &input.relative_path)?;
    fs::read_to_string(path).map_err(|error| format_safe_error("read project file", error))
}

#[tauri::command]
fn write_project_file(input: WriteProjectFileInput) -> Result<(), String> {
    let path = validated_existing_project_file(&input.project_root, &input.relative_path)?;
    let mut file = AtomicWriteFile::options()
        .open(path)
        .map_err(|error| format_safe_error("prepare project file", error))?;
    file.write_all(input.content.as_bytes())
        .map_err(|error| format_safe_error("write project file", error))?;
    file.commit()
        .map_err(|error| format_safe_error("finish writing project file", error))
}

fn validate_project_root(path: &Path) -> Result<PathBuf, String> {
    let root = path
        .canonicalize()
        .map_err(|error| format_safe_error("open project", error))?;
    if !root.is_dir() || !root.join(".xil/settings.json").is_file() {
        return Err("The selected folder is not an XIL project.".to_string());
    }
    Ok(root)
}

fn validated_existing_project_file(
    project_root: &str,
    relative_path: &str,
) -> Result<PathBuf, String> {
    let root = validate_project_root(Path::new(project_root))?;
    let relative = safe_relative_path(relative_path)?;
    if relative
        .extension()
        .and_then(|extension| extension.to_str())
        != Some("md")
    {
        return Err("XIL can only open Markdown project files.".to_string());
    }

    let target = root
        .join(relative)
        .canonicalize()
        .map_err(|error| format_safe_error("open project file", error))?;
    if !target.starts_with(&root) || !target.is_file() {
        return Err("The requested file is outside this XIL project.".to_string());
    }
    Ok(target)
}

fn collect_markdown_files(
    root: &Path,
    directory: &Path,
    files: &mut Vec<ProjectFile>,
) -> Result<(), String> {
    for entry in
        fs::read_dir(directory).map_err(|error| format_safe_error("list project files", error))?
    {
        let entry = entry.map_err(|error| format_safe_error("list project files", error))?;
        let file_type = entry
            .file_type()
            .map_err(|error| format_safe_error("inspect project file", error))?;
        let path = entry.path();

        if file_type.is_symlink() || path.file_name().is_some_and(|name| name == ".xil") {
            continue;
        }
        if file_type.is_dir() {
            collect_markdown_files(root, &path, files)?;
        } else if file_type.is_file()
            && path.extension().and_then(|extension| extension.to_str()) == Some("md")
        {
            let relative = path
                .strip_prefix(root)
                .expect("collected files must remain under the project root");
            files.push(ProjectFile {
                relative_path: relative
                    .components()
                    .map(|component| component.as_os_str().to_string_lossy())
                    .collect::<Vec<_>>()
                    .join("/"),
            });
        }
    }
    Ok(())
}

fn create_staging_directory(workspace: &Path) -> Result<PathBuf, String> {
    for _ in 0..100 {
        let id = TEMP_PROJECT_COUNTER.fetch_add(1, Ordering::Relaxed);
        let path = workspace.join(format!(".xil-project-{}-{id}.tmp", std::process::id()));

        match fs::create_dir(&path) {
            Ok(()) => return Ok(path),
            Err(error) if error.kind() == std::io::ErrorKind::AlreadyExists => continue,
            Err(error) => return Err(format_safe_error("create temporary project folder", error)),
        }
    }

    Err("Could not allocate a temporary project folder.".to_string())
}

fn populate_project(project_root: &Path, files: Vec<ProjectTemplateFile>) -> Result<(), String> {
    for folder in [
        "Manuscript",
        "Characters",
        "Lore",
        "Locations",
        "Timeline",
        "Research",
        "Planning",
        ".xil/indexes",
    ] {
        fs::create_dir_all(project_root.join(folder))
            .map_err(|error| format_safe_error("create project structure", error))?;
    }

    for file in files {
        let relative_path = safe_relative_path(&file.relative_path)?;
        let destination = project_root.join(relative_path);

        if let Some(parent) = destination.parent() {
            fs::create_dir_all(parent)
                .map_err(|error| format_safe_error("create file parent folder", error))?;
        }

        fs::write(destination, file.content)
            .map_err(|error| format_safe_error("write project file", error))?;
    }

    fs::write(
        project_root.join(".xil/settings.json"),
        "{\n  \"schemaVersion\": 1\n}\n",
    )
    .map_err(|error| format_safe_error("write project settings", error))
}

fn validate_workspace_path(path: &Path) -> Result<(), String> {
    if path.as_os_str().is_empty() {
        return Err("Choose a workspace folder before creating a project.".to_string());
    }

    if !path.exists() {
        return Err("The selected workspace folder does not exist.".to_string());
    }

    if !path.is_dir() {
        return Err("The selected workspace must be a folder.".to_string());
    }

    Ok(())
}

fn sanitize_project_name(name: &str) -> Result<String, String> {
    let trimmed = name.trim();

    if trimmed.is_empty() {
        return Err("Project name is required.".to_string());
    }

    let has_unsafe_character = trimmed.chars().any(|character| {
        matches!(
            character,
            '/' | '\\' | ':' | '*' | '?' | '"' | '<' | '>' | '|'
        )
    });

    if has_unsafe_character || trimmed == "." || trimmed == ".." {
        return Err(
            "Project name contains characters that are unsafe for folder names.".to_string(),
        );
    }

    Ok(trimmed.to_string())
}

fn safe_relative_path(relative_path: &str) -> Result<PathBuf, String> {
    let path = PathBuf::from(relative_path);
    let is_safe = !relative_path.is_empty()
        && !relative_path.contains('\\')
        && path
            .components()
            .all(|component| matches!(component, Component::Normal(_)));

    if !is_safe {
        return Err("Project template contains an unsafe file path.".to_string());
    }

    Ok(path)
}

fn format_safe_error(action: &str, error: std::io::Error) -> String {
    format!("Could not {action}: {error}")
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            app_info,
            create_project,
            list_project_files,
            read_project_file,
            write_project_file
        ])
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::time::{SystemTime, UNIX_EPOCH};

    fn temporary_workspace() -> PathBuf {
        let unique = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .expect("system clock should be after the Unix epoch")
            .as_nanos();
        let path = std::env::temp_dir().join(format!("xil-test-{}-{unique}", std::process::id()));
        fs::create_dir(&path).expect("temporary workspace should be created");
        path
    }

    #[test]
    fn relative_paths_allow_dots_inside_file_names() {
        assert_eq!(
            safe_relative_path("Manuscript/draft..v2.md").unwrap(),
            PathBuf::from("Manuscript/draft..v2.md")
        );
    }

    #[test]
    fn relative_paths_reject_navigation_and_absolute_paths() {
        for path in [
            "",
            "../outside.md",
            "Manuscript/../outside.md",
            "/outside.md",
            "C:\\outside.md",
        ] {
            assert!(
                safe_relative_path(path).is_err(),
                "accepted unsafe path: {path}"
            );
        }
    }

    #[test]
    fn project_files_are_listed_read_and_written_inside_the_project() {
        let workspace = temporary_workspace();
        let created = create_project(CreateProjectInput {
            workspace_path: workspace.to_string_lossy().into_owned(),
            project_name: "Novel".to_string(),
            files: vec![ProjectTemplateFile {
                relative_path: "Manuscript/Chapter 01.md".to_string(),
                content: "# First draft\n".to_string(),
            }],
        })
        .expect("project should be created");

        let files = list_project_files(created.root_path.clone()).expect("files should be listed");
        assert_eq!(files.len(), 1);
        assert_eq!(files[0].relative_path, "Manuscript/Chapter 01.md");

        let input = ProjectFileInput {
            project_root: created.root_path.clone(),
            relative_path: files[0].relative_path.clone(),
        };
        assert_eq!(read_project_file(input).unwrap(), "# First draft\n");

        write_project_file(WriteProjectFileInput {
            project_root: created.root_path.clone(),
            relative_path: "Manuscript/Chapter 01.md".to_string(),
            content: "# Revised\n".to_string(),
        })
        .expect("file should be written");
        assert_eq!(
            fs::read_to_string(Path::new(&created.root_path).join("Manuscript/Chapter 01.md"))
                .unwrap(),
            "# Revised\n"
        );

        assert!(read_project_file(ProjectFileInput {
            project_root: created.root_path,
            relative_path: "../outside.md".to_string(),
        })
        .is_err());
        fs::remove_dir_all(workspace).expect("temporary workspace should be removed");
    }

    #[test]
    fn failed_creation_does_not_publish_a_partial_project() {
        let workspace = temporary_workspace();
        let result = create_project(CreateProjectInput {
            workspace_path: workspace.to_string_lossy().into_owned(),
            project_name: "Novel".to_string(),
            files: vec![ProjectTemplateFile {
                relative_path: "../outside.md".to_string(),
                content: "should not be written".to_string(),
            }],
        });

        assert!(result.is_err());
        assert!(!workspace.join("Novel").exists());
        assert!(!workspace.join("outside.md").exists());
        assert_eq!(fs::read_dir(&workspace).unwrap().count(), 0);

        fs::remove_dir(workspace).expect("temporary workspace should be removed");
    }
}
