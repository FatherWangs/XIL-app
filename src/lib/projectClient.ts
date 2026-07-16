import { invoke } from '@tauri-apps/api/core'
import { open } from '@tauri-apps/plugin-dialog'
import {
  createFictionProjectFiles,
  type CreatedProject,
  type CreateProjectInput,
  type ProjectFile,
} from '../domain/project'

interface TauriCreateProjectResponse {
  name: string
  root_path: string
}

interface TauriProjectFile {
  relative_path: string
}

export function isTauriRuntime() {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window
}

export async function chooseWorkspaceFolder(): Promise<string | null> {
  if (!isTauriRuntime()) return null
  const selected = await open({ directory: true, multiple: false, title: 'Choose your XIL workspace' })
  return selected
}

export async function createProject(input: CreateProjectInput): Promise<CreatedProject> {
  const templates = createFictionProjectFiles(input.projectName, input.brief)

  if (!isTauriRuntime()) {
    return {
      name: input.projectName,
      rootPath: `${input.workspacePath}/${input.projectName}`,
      files: templates.map((file) => ({ relativePath: file.relativePath, previewContent: file.content })),
    }
  }

  const response = await invoke<TauriCreateProjectResponse>('create_project', {
    input: {
      workspace_path: input.workspacePath,
      project_name: input.projectName,
      files: templates.map((file) => ({
        relative_path: file.relativePath,
        content: file.content,
      })),
    },
  })

  return {
    name: response.name,
    rootPath: response.root_path,
    files: await listProjectFiles(response.root_path),
  }
}

export async function listProjectFiles(projectRoot: string): Promise<ProjectFile[]> {
  const files = await invoke<TauriProjectFile[]>('list_project_files', { projectRoot })
  return files.map((file) => ({ relativePath: file.relative_path }))
}

export async function readProjectFile(project: CreatedProject, relativePath: string): Promise<string> {
  if (!isTauriRuntime()) {
    return project.files.find((file) => file.relativePath === relativePath)?.previewContent ?? ''
  }
  return invoke<string>('read_project_file', {
    input: { project_root: project.rootPath, relative_path: relativePath },
  })
}

export async function writeProjectFile(
  project: CreatedProject,
  relativePath: string,
  content: string,
): Promise<void> {
  if (!isTauriRuntime()) return
  await invoke('write_project_file', {
    input: { project_root: project.rootPath, relative_path: relativePath, content },
  })
}
