# VIBEKO for Windows

The Windows client wraps the VIBEKO web interface in a sandboxed Electron window.

## Build locally

- Install Node.js 20 or newer.
- Run `npm install`.
- Run `npm run dist:win`.
- The NSIS installer is written to `release/Vibeko-Setup-0.3.0.exe`.

The installer lets the user choose an installation folder and creates Start Menu and optional desktop shortcuts. It keeps app data when uninstalled.

Account registration is shown on first launch inside VIBEKO, not during setup. Current registration and channel data are local-device demo data; shared real accounts, email verification, and cross-device channels require a deployed backend.
