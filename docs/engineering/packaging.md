# Packaging

## Goal

XIL should ship like a normal desktop app, including a traditional Windows installer.

## Tauri packaging targets

Tauri can produce platform-native bundles:

- Windows: NSIS installer and/or MSI;
- macOS: DMG/app bundle;
- Linux: deb/rpm/AppImage depending on configuration and environment.

## Windows release expectation

The preferred Windows deliverable is a signed installer, likely NSIS for the familiar setup experience. MSI can also be produced if enterprise deployment becomes important.

Windows installers should be built on Windows, either locally or through CI. Building a polished Windows installer from a Linux/WSL container is not the normal path.

## 0.1 packaging requirements

- App name: XIL.
- Installer should use the XIL wordmark and icon once final assets exist.
- Installer must not require users to manage Node, Rust, or developer tools.
- API keys remain in the OS credential store, not installation folders.
- User projects remain in the workspace folder chosen by the writer.

## Windows installer and uninstall behavior

The configured NSIS package installs XIL for the current Windows user, creates the normal Windows uninstall registration, and includes an uninstaller. Removing XIL through Windows Settings or the generated uninstaller removes the application binaries, shortcuts, and installer registration.

Uninstall must not delete writer-owned project folders. Projects are normal Markdown workspaces outside the application installation and remain available after uninstall. Future app-owned preferences or cached indexes outside project folders may be offered as an explicit cleanup choice, but must never be confused with deleting a writer's work.

## Release pipeline

`.github/workflows/windows-installer.yml` builds and validates the unsigned NSIS installer on a Windows runner, then uploads it as a workflow artifact. It runs manually or for a `v*` tag.

Production distribution still requires a trusted Windows code-signing certificate. Until signing is configured, Windows may show an unknown-publisher warning.

Future CI additions should build signed artifacts per platform:

- Windows runner for NSIS/MSI;
- macOS runner for DMG and signing/notarization;
- Linux runner for AppImage/deb.
