# Quick Setup Instructions

Follow these steps to create your Windows installer (.exe):

## Step 1: Create Icon File

Your app needs a proper Windows icon file:

1. Go to https://convertio.co/svg-ico/
2. Upload your `assets/icon.svg`
3. Convert to ICO format with 256x256 pixels
4. Download and save as `assets/icon.ico`

**OR** if you don't have an icon yet:
- You can skip this step and the app will use the default Electron icon
- Just comment out the icon line in `package.json` temporarily

## Step 2: Install Node.js

If you don't have Node.js installed:

1. Visit: https://nodejs.org/
2. Download the **LTS** version (recommended)
3. Run the installer
4. Restart your terminal/PowerShell

Verify installation:
```bash
node --version
npm --version
```

## Step 3: Install Dependencies

Open PowerShell or Command Prompt in this project folder and run:

```bash
npm install
```

This will download all required packages. It may take a few minutes.

## Step 4: Test the App

Before building, test that everything works:

```bash
npm start
```

The app should open in a desktop window. If it works, you're ready to build!

## Step 5: Build the Installer

Create the Windows installer:

```bash
npm run build-win
```

**This will take 3-5 minutes.** The process will:
- Package your app
- Create an installer
- Output to the `dist` folder

## Step 6: Find Your Installer

After building completes, look in the `dist` folder:

```
dist/
  └── DaWhite Inventory System Setup 1.0.0.exe
```

This is your installer! You can:
- Install it on your computer
- Share it with others
- Copy it to other Windows computers

## Step 7: Install and Run

Double-click the installer:
1. Choose installation location
2. Select "Create desktop shortcut" (recommended)
3. Click Install
4. Launch the app!

## Troubleshooting

### Error: "icon.ico not found"

**Solution**: Either create the icon.ico file (Step 1) or edit `package.json`:

Find this line (around line 41):
```json
"icon": "assets/icon.ico"
```

Comment it out:
```json
// "icon": "assets/icon.ico"
```

### Error: "npm not found"

**Solution**: Install Node.js (Step 2) and restart your terminal

### Error: "electron-builder not found"

**Solution**: Run `npm install` again

### Build takes very long

**Normal!** The first build can take 5-10 minutes. Subsequent builds are faster.

### App builds but won't start

**Check:**
1. Antivirus isn't blocking it
2. You have administrator rights
3. Windows Defender SmartScreen - click "More info" then "Run anyway"

## File Size

The installer will be around 80-150 MB. This is normal for Electron apps because they include:
- Chromium browser engine
- Node.js runtime
- Your application code

## Updating the App

To create a new version:

1. Update the version in `package.json`:
   ```json
   "version": "1.1.0"
   ```

2. Rebuild:
   ```bash
   npm run build-win
   ```

3. New installer will be created in `dist/`

## Distribution

You can distribute your installer by:
- Uploading to Google Drive / Dropbox
- Hosting on your website
- Sharing via USB drive
- Emailing (if size permits)

Users just need to:
1. Download the .exe
2. Run it
3. Follow installation wizard

No additional software needed!

---

## Need Help?

Common issues and solutions:

| Problem | Solution |
|---------|----------|
| "Cannot find module" | Run `npm install` |
| "Permission denied" | Run as Administrator |
| Icon not showing | Create proper .ico file or remove icon config |
| Build fails | Check error message and ensure all files exist |
| App crashes on start | Check `main.js` for syntax errors |

---

**Ready to build?** Just run: `npm install` then `npm run build-win`

The installer will be in the `dist/` folder when complete!

