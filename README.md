# DaWhite Inventory System

A desktop inventory management application built with Electron.

## What this project does

- Manage inventory items with opening quantity, ordered quantity, and closing stock
- Track transaction dates
- Export inventory reports as PDF
- Run entirely offline after installation
- Build a Windows installer using `electron-builder`

## Requirements

- Node.js installed (LTS recommended)
- Git installed for cloning the repository
- Windows machine for building the `.exe` installer

## Quick start

1. Open PowerShell in this project folder
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Run the app in development mode:
   ```powershell
   npm start
   ```

If you want DevTools enabled, use:
```powershell
npm run dev
```

## Build the Windows installer

1. Install dependencies if needed:
   ```powershell
   npm install
   ```
2. Build the installer:
   ```powershell
   npm run build-win
   ```
3. Find the installer in the `dist` folder:
   - `dist/DaWhite Inventory System Setup 1.0.0.exe`

## Alternative build commands

- `npm run build` — build for all configured platforms
- `npm run build-mac` — build a macOS `.dmg`
- `npm run build-linux` — build a Linux `AppImage`
- `npm run dist` — package without publishing

## Recommended Windows build flow

1. Confirm `assets/icon.ico` exists
2. Run `npm install`
3. Run `npm run build-win`
4. Open `dist` and test the generated installer

## Icon requirements

For Windows builds to produce a branded installer and shortcuts, include:

- `assets/icon.ico` (recommended 256×256)

If you do not yet have `assets/icon.ico`, convert `assets/icon.svg` using an online service such as:

- https://convertio.co/svg-ico/
- https://cloudconvert.com/svg-to-ico

If you only need to test the app and do not need a custom icon, you can temporarily remove or comment out the icon setting in `package.json`.

## Project files you should not commit

The following folders are generated and should remain ignored or untracked:

- `node_modules/`
- `dist/`

This repository includes a `.gitignore` to prevent these folders from being committed.

## How to run the app after installing dependencies

```powershell
npm install
npm start
```

## App behavior

- The app opens as a desktop window
- Inventory data is saved locally
- PDF export works from the application UI
- The installer creates desktop and Start Menu shortcuts

## Troubleshooting

### `npm start` fails

- Verify Node.js is installed:
  ```powershell
  node --version
  npm --version
  ```
- Remove `node_modules` and reinstall:
  ```powershell
  rm -r node_modules
  npm install
  ```

### Build fails with icon error

- Ensure `assets/icon.ico` exists
- Confirm the file name is exactly `icon.ico`
- If needed, comment out the icon setting in `package.json`

### Installer build fails because of large files

- Do not commit generated build artifacts from `dist/`
- Keep `dist/` out of Git
- Run builds locally instead of pushing generated installers into the repository

### App data is missing after reinstall

- Data is stored locally within application storage
- Back up reports using the PDF export feature

## File structure

```
DaWhiteInventorySystem/
├── assets/
│   ├── icon.svg
│   └── icon.ico
├── dist/                 # generated installer output
├── node_modules/         # installed dependencies
├── index.html            # app UI
├── main.js               # Electron main process
├── preload.js            # Preload script
├── package.json          # app configuration and build scripts
├── BUILD.bat             # easy Windows build script
├── README.md             # this file
└── .gitignore            # ignores node_modules and dist
```

## Support

If the app is not opening or the build fails, check the output for errors and verify:

- Node.js version
- `assets/icon.ico` presence
- `npm install` completed successfully

For more details, use `SETUP_INSTRUCTIONS.md` and `QUICK_START.md`.

