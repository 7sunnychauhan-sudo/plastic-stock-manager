# Plastic Stock Manager (स्टॉक और दैनिक कटिंग रिकॉर्ड)

An offline-first, bilingual (English + Hindi) Android mobile app for plastic scrap & warehouse inventory management built with HTML, Tailwind CSS, Vanilla JavaScript, and Capacitor v6.

## Features
- **Stock Tab (Home):** Expandable material cards with optional sub-categories, direct + sub-category auto-summing, amber Bori pill badges, and quick Edit/Delete actions. No top summary clutter cards.
- **Groups Tab:** Custom groups combining whole materials and/or specific sub-categories with live deduplicated totals.
- **Cutting (+ IN) Tab:** Rapid daily bag-by-bag weighing with **Weight (kg)** first and **Bori** second, optional notes, editable session list, sticky session total bar, and one-tap **Save & Update Stock**.
- **Sell (- OUT) Tab:** Required party/buyer name, stock-available validation (prevents overselling weight), **Weight (kg)** first and **Bori** second, automatic deduction, and History logging.
- **History Tab:** Chronological permanent ledger with `All`, `Cutting (+ IN)`, and `Sales (- OUT)` filters, search, and **Export Excel (.xlsx)**.
- **Native Capacitor v6 Backup & Share:**
  - `.json` Backup & Restore (reads/validates/restores full state to `localStorage`)
  - 4-sheet `.xlsx` Export (`Current Stock`, `Groups Summary`, `Cutting History`, `Sales History`)
  - Uses `@capacitor/filesystem` (`Directory.Cache`) + `@capacitor/share` so Android opens the native Save/Share sheet (File Manager, WhatsApp, Drive), with browser download fallbacks.
- **100% Offline-First:** Tailwind CSS and SheetJS (`xlsx.full.min.js`) are bundled locally under `www/vendor/`. Data persists in `localStorage` under versioned key `psm_state_v1`.

## Local Development
```bash
npm install
npm run build:web
# Preview www/index.html in any local static server
npx serve www
```

## Build Android APK Automatically (GitHub Actions)
Push this repository to GitHub (`main` or `master` branch) or run the **Build Debug APK** workflow manually under the **Actions** tab. Download the installable `app-debug.apk` from the `plastic-stock-manager-debug-apk` workflow artifact.
