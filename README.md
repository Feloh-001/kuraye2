# Linda Kura v17 — PWA Installation Guide
**Parallel Vote Tabulation System | Iconic Productions**

---

## 📦 Package Contents
```
kura_watch_pwa/
├── index.html        ← Main application (all-in-one)
├── manifest.json     ← PWA install manifest
├── sw.js             ← Service worker (offline support)
├── icons/            ← App icons (all sizes)
│   ├── icon-72.png
│   ├── icon-96.png
│   ├── icon-128.png
│   ├── icon-144.png
│   ├── icon-152.png
│   ├── icon-192.png
│   ├── icon-384.png
│   └── icon-512.png
└── README.md         ← This file
```

---

## 🚀 How to Install

### Option A — Host & Install as PWA (Recommended)
1. Upload all files to a web server (must be **HTTPS**) or Firebase Hosting
2. Open the URL in **Chrome** (Android/Desktop) or **Safari** (iPhone/iPad)
3. A prompt will appear: **"Add to Home Screen"** / **"Install App"**
4. Tap Install — the app installs like a native app with its own icon

**Firebase Hosting (easiest):**
```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # set public dir to this folder
firebase deploy
```

### Option B — Android (Chrome)
1. Open Chrome → navigate to your hosted URL
2. Tap the 3-dot menu → **"Add to Home screen"**
3. Confirm install — app appears on home screen

### Option C — iPhone / iPad (Safari)
1. Open Safari → navigate to your hosted URL
2. Tap the **Share** button (box with arrow)
3. Scroll down → tap **"Add to Home Screen"**
4. Name it "Linda Kura" → tap Add

### Option D — Desktop PC (Chrome / Edge)
1. Open Chrome/Edge → navigate to your hosted URL
2. Look for the **install icon (⊕)** in the address bar
3. Click it → **"Install Linda Kura"**
4. App opens in its own window, appears in Start Menu / Desktop

### Option E — Desktop without HTTPS (local testing)
```bash
# Python simple server (from the folder):
python3 -m http.server 8080
# Then open: http://localhost:8080
```

---

## 🔧 Changes in v17
- ✅ **Agent candidate filter** — agents only see candidates from their assigned region & position scope (national/county/constituency/ward)
- ✅ **Correct pending status** — individual positions show "PENDING" until submitted; "Done" only after results are saved
- ✅ **Visible back buttons** — dark solid buttons with icon + text label, visible everywhere
- ✅ **Supervisor Replace** — Replace button available at ALL hierarchy levels:
  - Admin → County Supervisors → Replace
  - Admin → Sub-County Supervisors → Replace
  - Admin → Ward Supervisors → Replace
  - County Supervisor → Sub-County Sups tab → Replace
  - Sub-County Supervisor → Ward Sups tab → Replace
  - Ward Supervisor → Agents tab → Replace (existing)
- ✅ **PWA ready** — installable on PC, Android, iPhone

---

## ⚙️ Requirements
- Internet connection (for Firebase real-time sync)
- Works offline for viewing cached data (service worker)
- Modern browser: Chrome 80+, Safari 14+, Edge 80+, Firefox 75+

---

*Linda Kura v17 · Iconic Productions · Built for transparent elections*
