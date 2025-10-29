# How to Reset MineChain for Client Handover

This guide explains how to reset the application to a clean state before handing over to the client.

## Option 1: Quick Reset (Recommended for Client)

### Step 1: Clear Firebase Data

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **minechain-de54e**
3. Click **Realtime Database** in the left sidebar
4. Click on the **Data** tab
5. Hover over the root node (the database name)
6. Click the **⋮** (three dots) menu
7. Click **"Delete"**
8. Confirm the deletion

This clears all:
- Requests
- Delivery Orders
- Messages
- Chat Threads

### Step 2: Clear Browser Storage

On each device/browser you've tested on:

1. Open the app (http://localhost:3000)
2. Press **F12** to open Developer Tools
3. Go to **Application** tab (Chrome) or **Storage** tab (Firefox)
4. Click on **Local Storage** → `http://localhost:3000`
5. Find `minechain-storage` and delete it
6. Close Developer Tools
7. Refresh the page (F5)

OR simply use **Incognito/Private browsing** for testing!

### Step 3: Ready to Demo!

The app is now reset and ready for the client to:
- Sign up fresh users
- Create new requests
- Test the full workflow

---

## Option 2: Keep Firebase Config, Remove from Code

If you want to hand over the code **without** your Firebase credentials:

### Step 1: Reset Firebase Config

Open `lib/firebase.ts` and replace with dummy config:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
  measurementId: "YOUR_MEASUREMENT_ID"
};
```

### Step 2: Create Setup Instructions for Client

Create a file `CLIENT_SETUP.md` with Firebase setup instructions.

### Step 3: Clear Git History (If Using Git)

```bash
# Remove any sensitive commits
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch lib/firebase.ts" \
  --prune-empty --tag-name-filter cat -- --all

# Add firebase.ts to .gitignore
echo "lib/firebase.ts" >> .gitignore
```

---

## Option 3: Transfer Firebase Ownership

### If Client Has Their Own Firebase Account:

1. **Export Current Rules** (for reference):
   - Go to Firebase Console → Realtime Database → Rules
   - Copy the rules to a text file

2. **Create New Project for Client**:
   - Client creates their own Firebase account
   - Client creates a new Firebase project
   - Client enables Realtime Database
   - Client sets the rules (same as yours)

3. **Update Code with Client's Config**:
   - Client gets their Firebase config
   - Update `lib/firebase.ts` with client's credentials

4. **Test Everything**:
   - Run through the demo workflow
   - Verify real-time sync works

---

## Option 4: Complete Clean Handover Package

### What to Include:

1. **Source Code** (this repository)
2. **Documentation**:
   - README.md
   - FIREBASE_SETUP.md
   - IMPLEMENTATION_SUMMARY.md
3. **Firebase Project** (if transferring ownership):
   - Transfer ownership in Firebase Console → Project Settings → Users and permissions

### Steps for Clean Handover:

1. **Clear All Data** (Option 1 above)

2. **Create a ZIP package**:
   ```bash
   # Remove node_modules and .next
   rm -rf node_modules .next
   
   # Create ZIP
   zip -r MineChain-Handover.zip . -x "*.git*" -x "*node_modules*" -x "*.next*"
   ```

3. **Provide Client Instructions**:
   ```
   1. Extract the ZIP file
   2. Run: npm install
   3. Follow FIREBASE_SETUP.md to configure Firebase
   4. Run: npm run dev
   5. Test the demo workflow
   ```

---

## Quick Reset Script

For repeated demos, create this file: `reset-demo.sh`

```bash
#!/bin/bash

echo "🔄 Resetting MineChain Demo..."

# Clear browser storage message
echo "⚠️  Please clear browser local storage manually:"
echo "   1. Press F12"
echo "   2. Go to Application → Local Storage"
echo "   3. Delete 'minechain-storage'"
echo ""

# Firebase reset instructions
echo "🔥 To reset Firebase data:"
echo "   1. Go to Firebase Console"
echo "   2. Realtime Database → Data tab"
echo "   3. Delete all data under root node"
echo ""

echo "✅ After clearing both, refresh the browser!"
echo "🚀 Ready for a fresh demo!"
```

Make it executable:
```bash
chmod +x reset-demo.sh
```

---

## Before Client Presentation

### Recommended Setup:

1. **Have 3 Devices Ready**:
   - Device 1: iPad/Tablet (Transporter)
   - Device 2: Phone (Truck Owner)
   - Device 3: Laptop (Mine Owner)

2. **Pre-open the App** on all devices:
   - Navigate to signup page
   - Have names ready to type

3. **Practice the Flow** once:
   - Signup → Create Request → Accept → Chat → QR

4. **Clear Everything** right before the demo:
   - Clear Firebase data
   - Clear browser storage on all devices
   - Have the app ready at signup page

5. **During Demo**:
   - Sign up live
   - Create request live
   - Show real-time sync
   - Accept and show DO creation
   - Demo QR and chat

---

## Important Notes

⚠️ **DO NOT** reset Firebase during a live demo!  
⚠️ **TEST** the reset process before the actual presentation  
⚠️ **BACKUP** Firebase data if you have demo data you want to keep  

✅ **USE** incognito/private windows for quick resets  
✅ **PREPARE** signup information beforehand  
✅ **HAVE** a backup plan if internet fails  

---

## Support

If the client needs help:
- All features are documented in README.md
- Firebase setup is in FIREBASE_SETUP.md
- Implementation details in IMPLEMENTATION_SUMMARY.md

Good luck with the demo! 🚀

