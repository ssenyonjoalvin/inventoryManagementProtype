# 🚀 Quick Start - Build Your .exe Installer

## The Easiest Way (2 Steps!)

### Step 1: Convert Your Icon (5 minutes)

1. Open: https://convertio.co/svg-ico/
2. Upload: `assets/icon.svg` (the file in your project)
3. Download the converted file
4. Save it as: `assets/icon.ico` in your project folder

### Step 2: Build the Installer (5 minutes)

**Double-click**: `BUILD.bat`

That's it! The script will:
- ✅ Check if Node.js is installed
- ✅ Install dependencies automatically
- ✅ Build your Windows installer
- ✅ Show you where to find it

---

## Alternative: Manual Build

If you prefer to do it manually:

```bash
# 1. Install dependencies
npm install

# 2. Build the installer
npm run build-win
```

Your installer will be in: `dist/DaWhite Inventory System Setup 1.0.0.exe`

---

## What You Get

✨ **A professional Windows installer** that:
- Installs on any Windows 10/11 computer
- Works completely offline (no internet needed)
- Creates desktop and start menu shortcuts
- Includes everything needed to run

📦 **Installer size**: ~80-150 MB
- Includes Chromium browser engine
- Includes Node.js runtime
- This is normal for Electron apps!

---

## Don't Have Node.js?

Download and install from: https://nodejs.org/

**Choose**: LTS (Long Term Support) version

After installing:
1. Restart your terminal/PowerShell
2. Run `BUILD.bat` again

---

## Troubleshooting

### ❌ "Icon file not found"

**Fix**: Convert your icon using the link above, or skip the icon:
- Open `package.json`
- Line 48: Change `"icon": "assets/icon.ico"` to `// "icon": "assets/icon.ico"`

### ❌ "npm not found"

**Fix**: Install Node.js from https://nodejs.org/

### ❌ Build is slow

**Normal!** First build takes 5-10 minutes. Grab a coffee ☕

### ❌ Installer won't run

**Fix**: Windows Defender might block it
- Right-click the installer
- Click "Run as administrator"
- Or click "More info" → "Run anyway"

---

## Share Your App

Once built, you can:
- 📧 Email the installer (if under 25 MB)
- ☁️ Upload to Google Drive / Dropbox
- 💾 Copy to USB drive
- 🌐 Host on your website

Anyone can install it - no other software needed!

---

## Next Steps

After your first successful build:

1. **Test the installer**:
   - Install on your computer
   - Test all features
   - Try on another computer (if available)

2. **Update version** (for future releases):
   - Edit `package.json` → change `"version": "1.0.0"` to `"1.1.0"`
   - Rebuild with `BUILD.bat`

3. **Add features**:
   - Your app is in `index.html`
   - Edit and rebuild anytime

---

## File Structure

```
DaWhiteInventorySystem/
├── assets/
│   ├── icon.svg          ← Your original icon
│   └── icon.ico          ← Windows icon (you need to create this)
├── index.html            ← Your app
├── main.js               ← Desktop app logic
├── preload.js            ← Security bridge
├── package.json          ← App configuration
├── BUILD.bat             ← Easy build script ⭐
└── dist/                 ← Your installer appears here
    └── DaWhite Inventory System Setup 1.0.0.exe
```

---

## Ready to Build?

**Just 2 steps:**

1. **Convert icon**: https://convertio.co/svg-ico/ → save as `assets/icon.ico`
2. **Run**: Double-click `BUILD.bat`

Your installer will be ready in 5-10 minutes! 🎉

---

## Need Help?

Check these files:
- `SETUP_INSTRUCTIONS.md` - Detailed step-by-step guide
- `ICON_CONVERSION_GUIDE.md` - Icon help
- `README.md` - Full documentation

Or search for the error message online with "electron-builder" prefix.

---

**👉 Start now**: Convert your icon, then run `BUILD.bat`!

