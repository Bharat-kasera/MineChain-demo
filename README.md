# MineChain - Mining Logistics Workflow Platform

A polished web app demonstrating a mining logistics workflow across three roles (Truck Owner, Transporter, Mine Owner) with live multi-device syncing for requests, DO actions, and chat.

## Features Implemented

### ✅ Authentication
- **Signup/Login**: Dummy authentication with comprehensive fields
  - Full Name, Email, Phone, DOB, Address
  - Role selection (Truck Owner, Transporter, Mine Owner)
  - KYC verification toggle
  - DigiLocker integration (demo)
  - ID type/number fields
  - File upload placeholders

### ✅ Real-Time Request System
- **Create Requests**: Transporter and Mine Owner can create delivery requests
- **Accept/Reject**: Truck Owner can accept or reject pending requests
- **Live Sync**: All changes sync in real-time across devices using Firebase

### ✅ Delivery Order (DO) Lifecycle
- **Auto-Generation**: DO is automatically created when Truck Owner accepts a request
- **Status Tracking**: Created → Loaded → In Transit → Delivered
- **Live Updates**: All status changes broadcast to all devices in real-time

### ✅ QR Code System
- **QR Generation**: Automatic QR code generation for each DO
- **Download QR**: Download QR code as PNG image
- **QR Scanning**: Scan QR to fetch DO details and update status
- **Status Transitions**: Drive delivery status through QR scans

### ✅ Real-Time Chat/Messaging
- **Auto-Thread Creation**: Chat thread created automatically on request acceptance
- **Live Messaging**: Messages stream in real-time across all devices
- **Toast Notifications**: "Go to chat" notification after accepting request

### ✅ GPS Tracking
- **Static Map View**: Visual representation with 4 truck markers
- **Fixed Coordinates**:
  - Truck 1: 21.909614, 85.254341
  - Truck 2: 21.909647, 85.254328
  - Truck 3: 21.909685, 85.254342
  - Truck 4: 21.909727, 85.254336
- **Status Display**: "Ignition OFF — Speed 0 km/h" for each truck

### ✅ Dashboard & Analytics
- **Role-Specific Dashboards**: Separate dashboards for each role
- **Analytics Cards**: Seeded counts and statistics
- **Rating Widget**: Read-only 1-5 star rating display
- **Recent Activity**: Live activity feed

### ✅ Payments/Invoices (Dummy)
- **Download Invoice**: Button to download invoice (demo)
- **Payment Badge**: "Payment Request Generated" visual indicator
- Shows on DO detail view

### ✅ Associations (Dummy)
- **KMATOA**: Mining association details
- **GEM (Global Earth Minerals)**: Transporter company profile
- **Prasanta Kumar Pani**: Truck owner with 4 trucks (OD02AB6666, OD02AB7777, OD02AB8888, OD02AB9999)
- **Fleet Details**: Complete truck information with specifications

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand with persistence
- **Real-Time Database**: Firebase Realtime Database
- **QR Codes**: qrcode library
- **Animations**: GSAP with ScrollTrigger
- **Notifications**: React Hot Toast

## Setup Instructions

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Configure Firebase

Update \`lib/firebase.ts\` with your Firebase credentials:

\`\`\`typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
\`\`\`

### 3. Set up Firebase Realtime Database

Enable Firebase Realtime Database in your Firebase console with the following structure:

\`\`\`json
{
  "requests": {},
  "delivery_orders": {},
  "messages": {},
  "chat_threads": {}
}
\`\`\`

Set rules to allow read/write (for demo purposes):

\`\`\`json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
\`\`\`

### 4. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage Guide

### For Exhibition Demo

1. **Prepare Multiple Devices**: Open the app on 3 different devices/browsers
2. **Assign Roles**: 
   - Device 1: Login as Truck Owner
   - Device 2: Login as Transporter
   - Device 3: Login as Mine Owner

3. **Demo Flow**:
   - **Transporter/Mine Owner** (Device 2/3): Create a delivery request
   - **Truck Owner** (Device 1): View and accept the request
   - **Auto DO Creation**: DO is automatically generated and visible on all devices
   - **QR Code**: View and download QR code from DO page
   - **QR Scan**: Use another device to scan QR and update status
   - **Chat**: Start messaging after accepting request
   - **Tracking**: View live truck locations on map

### Role-Specific Features

#### Truck Owner
- Accept/Reject delivery requests
- View assigned delivery orders
- Scan QR codes to update delivery status
- Chat with transporters/mine owners
- Track fleet on GPS map

#### Transporter
- Create delivery requests
- View all delivery orders
- Monitor request status
- Chat with truck owners
- Access analytics dashboard

#### Mine Owner
- Create shipment requests
- Monitor all shipments
- View delivery order details
- Track logistics operations
- Access performance metrics

## Project Structure

\`\`\`
minechain/
├── app/
│   ├── dashboard/
│   │   ├── truck_owner/     # Truck Owner dashboard & features
│   │   ├── transporter/     # Transporter dashboard & features
│   │   └── mine_owner/      # Mine Owner dashboard & features
│   ├── login/               # Login page
│   ├── signup/              # Signup page
│   └── page.tsx             # Landing page
├── components/
│   ├── DashboardLayout.tsx  # Shared dashboard layout
│   ├── DeliveryOrdersPage.tsx # DO management component
│   ├── ChatPage.tsx         # Real-time chat component
│   ├── TrackingPage.tsx     # GPS tracking component
│   └── AssociationsPage.tsx # Associations display
├── lib/
│   ├── firebase.ts          # Firebase configuration
│   ├── store.ts             # Zustand state management
│   └── utils.ts             # Utility functions
└── public/
    ├── icons/               # App icons
    └── video/               # Background videos
\`\`\`

## Real-Time Synchronization

All data is synchronized in real-time using Firebase Realtime Database:
- **Requests**: Create, update, delete sync instantly
- **Delivery Orders**: Status changes broadcast immediately
- **Messages**: Chat messages appear in real-time
- **No Manual Refresh**: Everything updates automatically

## Exhibition Tips

1. **Keep Devices Connected**: Ensure all devices have stable internet
2. **Test Before Demo**: Run through the full workflow once
3. **Show Live Updates**: Demonstrate how changes appear on all devices simultaneously
4. **Highlight QR Feature**: Show QR generation and scanning functionality
5. **Demo Chat**: Send messages and show real-time delivery
6. **Show Tracking**: Display the GPS tracking with 4 truck markers

## Notes

- This is a demo application for exhibition purposes
- Authentication is dummy (no real user validation)
- Some features like payment processing are UI-only
- Firebase credentials need to be configured for real-time features to work

## Support

For issues or questions, refer to the Next.js and Firebase documentation:
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs)

---

Built with ❤️ for Mining Logistics Innovation
