# Icon Conversion Guide

Your app needs a Windows icon file (`.ico`) for the installer and application.

You currently have: `assets/icon.svg` ✅

You need: `assets/icon.ico` ❌

## Quick Conversion (5 minutes)

### Method 1: Online Converter (Easiest)

1. **Go to**: https://convertio.co/svg-ico/

2. **Upload** your `assets/icon.svg` file

3. **Settings** (if available):
   - Size: 256x256 pixels
   - Format: ICO

4. **Convert** and download

5. **Save** the downloaded file as:
   ```
   assets/icon.ico
   ```

6. **Done!** You can now build your installer

### Method 2: CloudConvert (Alternative)

1. **Go to**: https://cloudconvert.com/svg-to-ico

2. **Upload** `assets/icon.svg`

3. **Options**:
   - Width: 256
   - Height: 256

4. **Convert** and download

5. **Save** as `assets/icon.ico`

### Method 3: Using Photoshop/GIMP (Manual)

If you have image editing software:

1. Open `assets/icon.svg` in Photoshop or GIMP

2. Resize to 256x256 pixels

3. Export/Save As → ICO format

4. Save as `assets/icon.ico`

## Verification

After conversion, check:

```
assets/
  ├── icon.svg  (original)
  └── icon.ico  (new - for Windows)
```

Both files should exist.

## Optional: Icons for Other Platforms

If you want to build for Mac or Linux later:

**For Mac** (.icns):
- Use: https://cloudconvert.com/svg-to-icns
- Size: 512x512 pixels
- Save as: `assets/icon.icns`

**For Linux** (.png):
- Use: https://cloudconvert.com/svg-to-png
- Size: 512x512 pixels
- Save as: `assets/icon.png`

## Build Without Custom Icon (Temporary Solution)

If you want to build NOW without waiting for icon conversion:

1. Open `package.json`

2. Find line 48:
   ```json
   "icon": "assets/icon.ico"
   ```

3. Comment it out:
   ```json
   // "icon": "assets/icon.ico"
   ```

4. Save and build

Your app will use the default Electron icon instead.

⚠️ **Not recommended for final release** - users won't see your custom icon in:
- Desktop shortcut
- Start menu
- Taskbar
- Installation wizard

## File Sizes

Expected file sizes:
- `icon.svg`: ~1-5 KB (text-based)
- `icon.ico`: ~50-200 KB (contains multiple resolutions)
- `icon.icns`: ~100-300 KB (Mac format)
- `icon.png`: ~20-100 KB (at 512x512)

## Troubleshooting

### "Icon file not found" error during build

**Check:**
1. File exists: `assets/icon.ico`
2. File name is correct (not `icon.ico.ico`)
3. File is in the `assets` folder (not root)

### Icon doesn't show in installer

**Possible causes:**
1. .ico file is corrupted - try converting again
2. File size is too large - should be under 1 MB
3. Wrong format - must be .ico not .png renamed to .ico

### Icon shows incorrectly

**Solution:**
- Ensure icon.ico contains multiple sizes (16, 32, 48, 256)
- Most online converters handle this automatically

---

**Quick Start**: Just go to https://convertio.co/svg-ico/ and convert your icon.svg!

After conversion, run: `BUILD.bat` or `npm run build-win`

