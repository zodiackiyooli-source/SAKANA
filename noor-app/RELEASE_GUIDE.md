# GOOGLE PLAY STORE RELEASE GUIDE & CHECKLIST — NOOR (نور)

This guide provides the exact production instructions to build the signed Android App Bundle (.aab) and submit NOOR to the Google Play Console.

---

## 1. APPLICATION DETAILS

- **App Name**: NOOR (نور)
- **Tagline**: A moment of remembrance. A world of peace.
- **Android Package Identifier**: `com.noor.dhikr`
- **Current Version Code**: `1`
- **Current Version Name**: `1.0.0`
- **Category**: Books & Reference / Lifestyle
- **Content Rating**: Everyone (PEGI 3)
- **Primary Language**: English (United States), Arabic, Somali

---

## 2. PRODUCTION ARCHITECTURE & OFFLINE VERIFICATION

- **100% Offline**: All 18 categories of Adhkar, translations, transliterations, audio click files, and completion sound chimes are bundled directly inside the APK/AAB (`assets/sounds/click.wav`, `assets/sounds/completion.wav`).
- **Database**: Local SQLite engine (`expo-sqlite`) persists:
  - User progress & targets (`dhikr_progress`)
  - Date-stamped history records (`dhikr_history`)
  - Favorites list (`favorites`)
  - User preferences (`user_settings`)
- **No Remote Dependencies**: Works immediately after install in Airplane Mode without displaying connectivity warnings.

---

## 3. HOW TO GENERATE THE PRODUCTION SIGNED AAB (EAS BUILD)

### Step 1: Install EAS CLI (if not already installed)
```powershell
npm install -g eas-cli
```

### Step 2: Log into your Expo Developer Account
```powershell
eas login
```

### Step 3: Configure EAS Build Project
In the project directory `noor-app`:
```powershell
cd "c:\Users\hayad\OneDrive\Desktop\dayly projects\dikri nest nuur\noor-app"
eas build:configure
```

### Step 4: Run Android Production Build
```powershell
eas build --platform android --profile production
```
*EAS Build will compile the native Android bundle and output a production-signed `.aab` file ready to be uploaded to Google Play.*

---

## 4. GOOGLE PLAY CONSOLE SUBMISSION CHECKLIST

### A. Store Listing & Metadata
- [x] App Title: `NOOR - Digital Dhikr & Tasbih` (Under 30 characters)
- [x] Short Description: `A moment of remembrance. A world of peace. 100% offline Tasbih companion.` (Under 80 characters)
- [x] Full Description: Prepared in [STORE_LISTING.md](file:///c:/Users/hayad/OneDrive/Desktop/dayly%20projects/dikri%20nest%20nuur/noor-app/STORE_LISTING.md)
- [x] Privacy Policy: Prepared in [PRIVACY_POLICY.md](file:///c:/Users/hayad/OneDrive/Desktop/dayly%20projects/dikri%20nest%20nuur/noor-app/PRIVACY_POLICY.md)

### B. App Content & Data Safety Declarations
- **Data Safety Questionnaire**:
  - *Does your app collect or share any user data?* -> **NO** (All data is stored locally on the device using SQLite).
  - *Is data encrypted in transit?* -> **N/A** (No network transmission).
  - *Can users request data deletion?* -> **YES** (The app provides a direct "Reset All Data" button in Settings).
- **Target Audience & Content**:
  - Target age group: 13 and older / All ages.
  - Ads: **NO** (The app contains no advertisements).
  - Financial features: **NO**.
  - Sensitive permissions: **NO** (Only standard `VIBRATE` and local `RECEIVE_BOOT_COMPLETED` for alarms/reminders).

### C. Release Tracks
1. Go to Google Play Console > **Production** (or **Closed Testing** for new accounts requiring 14-day tester verification).
2. Create a new release.
3. Upload the generated `.aab` file from EAS Build.
4. Set Release Name: `1.0.0 (Initial Production Release)`.
5. Enter Release Notes:
   ```text
   Initial production release of NOOR:
   - 100% Offline-first Islamic Dhikr and Digital Tasbih
   - Complete Morning & Evening Adhkar with authentic references
   - 16 Dhikr categories with English, Somali, and Arabic translations
   - Interactive animated beads with haptic and audio feedback
   - Smart target completion experience with peaceful chime
   - Local SQLite statistics and personal journey history
   ```
6. Review release and submit for Google review.
