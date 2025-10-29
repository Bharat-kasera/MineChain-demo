# Firebase Setup Guide for MineChain

This guide will help you set up Firebase Realtime Database for the MineChain application.

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: "MineChain" (or your preferred name)
4. Disable Google Analytics (optional)
5. Click "Create Project"

## Step 2: Enable Realtime Database

1. In the Firebase Console, select your project
2. Click "Realtime Database" in the left sidebar (under "Build")
3. Click "Create Database"
4. Choose location closest to you (e.g., asia-southeast1)
5. Start in **Test Mode** for development
6. Click "Enable"

## Step 3: Set Database Rules (For Demo/Development)

In the "Rules" tab, set the following rules to allow read/write:

\`\`\`json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
\`\`\`

⚠️ **Warning**: These rules allow anyone to read/write your database. Only use for development/demo purposes!

## Step 4: Get Firebase Configuration

1. Click the gear icon ⚙️ next to "Project Overview"
2. Click "Project settings"
3. Scroll down to "Your apps"
4. Click the "</>" (Web) icon
5. Register your app with a nickname (e.g., "MineChain Web")
6. Copy the `firebaseConfig` object

## Step 5: Update Your Application

Open `lib/firebase.ts` and replace the configuration:

\`\`\`typescript
const firebaseConfig = {
  apiKey: "AIza...",              // Paste your API key
  authDomain: "your-app.firebaseapp.com",
  databaseURL: "https://your-app-default-rtdb.firebaseio.com",
  projectId: "your-project-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
\`\`\`

## Step 6: Test the Setup

1. Start your development server:
   \`\`\`bash
   npm run dev
   \`\`\`

2. Open the app in your browser

3. Sign up with a test account

4. Try creating a request - it should save to Firebase

5. Check Firebase Console → Realtime Database → Data tab to see your data

## Database Structure

Your Firebase Realtime Database will have this structure:

\`\`\`
minechain-database/
├── requests/
│   └── {requestId}/
│       ├── id
│       ├── createdBy
│       ├── createdByName
│       ├── pickupLocation
│       ├── dropLocation
│       ├── material
│       ├── quantity
│       ├── status
│       └── createdAt
│
├── delivery_orders/
│   └── {doId}/
│       ├── id
│       ├── requestId
│       ├── doNumber
│       ├── status
│       ├── truckOwner
│       ├── transporter
│       └── createdAt
│
├── messages/
│   └── {doId}/
│       └── {messageId}/
│           ├── senderId
│           ├── senderName
│           ├── message
│           └── timestamp
│
└── chat_threads/
    └── {doId}/
        ├── doNumber
        ├── participants
        └── createdAt
\`\`\`

## Testing Multi-Device Sync

1. Open your app in 3 different browsers/incognito windows
2. Sign in with different roles on each
3. Create a request on one device
4. Watch it appear in real-time on other devices
5. Accept request and see DO created on all devices
6. Send chat messages and see them appear instantly

## Troubleshooting

### Issue: "Permission Denied" Error
**Solution**: Check that database rules are set to allow read/write

### Issue: Data Not Syncing
**Solution**: 
- Verify Firebase config is correct
- Check browser console for errors
- Ensure internet connection is stable

### Issue: "Firebase app not initialized"
**Solution**: Make sure you've replaced the dummy config in `lib/firebase.ts`

## Production Considerations

For a production deployment, you should:

1. **Implement Proper Authentication**:
   - Use Firebase Authentication
   - Verify users before allowing database access

2. **Secure Database Rules**:
   \`\`\`json
   {
     "rules": {
       "requests": {
         ".read": "auth != null",
         ".write": "auth != null"
       },
       "delivery_orders": {
         ".read": "auth != null",
         "$doId": {
           ".write": "auth != null"
         }
       }
     }
   }
   \`\`\`

3. **Add Validation Rules**: Validate data types and structure

4. **Enable Backup**: Turn on automatic backups in Firebase Console

5. **Monitor Usage**: Set up billing alerts

## Cost Considerations

Firebase Realtime Database free tier includes:
- 1 GB stored data
- 10 GB/month downloaded
- 100 simultaneous connections

For exhibition/demo purposes, this should be more than sufficient!

## Support

- [Firebase Documentation](https://firebase.google.com/docs/database)
- [Firebase Console](https://console.firebase.google.com/)
- [Firebase Support](https://firebase.google.com/support)

---

Happy Building! 🚀

