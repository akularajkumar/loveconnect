# LoveConnect Mobile App

React Native mobile application built with Expo for long-distance couples to send heart reminders.

## Project Structure

```
frontend/
├── screens/              # App screens
│   ├── LoginScreen.jsx      # Auth UI
│   ├── HomeScreen.jsx       # Heart sender main screen
│   ├── HeartHistoryScreen.jsx  # View received hearts
│   └── ProfileScreen.jsx    # User profile & partner connection
├── services/             # API integration
│   └── api.js            # HTTP requests & service methods
├── context/              # State management
│   └── AuthContext.js    # Auth context
├── App.jsx               # Main app component & navigation
├── app.json              # Expo configuration
└── package.json
```

## Features

✨ **Authentication** - Register and login
❤️ **Heart Sender** - Tap big heart to send to partner
💬 **Notifications** - 10-minute reminders to send hearts
📱 **Real-time Updates** - Partner receives instant notifications
📊 **Heart History** - View all received messages

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start Expo:
```bash
npm start
```

3. Choose platform in terminal:
   - `i` - iOS Simulator
   - `a` - Android Emulator  
   - Scan QR code with Expo app (physical device)

## Configuration

Update API endpoint in `services/api.js` if needed:
```javascript
const API_BASE_URL = 'http://your-backend-url/api';
```

For local development with emulator:
- iOS: `http://localhost:5000/api`
- Android: `http://10.0.2.2:5000/api` (emulator host machine)

## Screens

### LoginScreen
- Register new user
- Login with email/password

### HomeScreen
- View connected partner
- Large heart button to send love
- Auto-pop notifications every 10 minutes

### HeartHistoryScreen
- List of received hearts
- Swipe to refresh
- Mark as read when tapped

### ProfileScreen
- View account details
- Connect with partner by email
- Logout

## Navigation

```
App
└── Bottom Tab Navigator
    ├── Home (HomeScreen)
    ├── Hearts (HeartHistoryScreen)
    └── Profile (ProfileScreen)
```

## Key Technologies

- **React Native** - Cross-platform mobile framework
- **Expo** - React Native tooling
- **React Navigation** - Navigation library
- **Axios** - HTTP client
- **Async Storage** - Local data persistence
- **Expo Notifications** - Push notifications

## Notification System

Notifications are scheduled every 10 minutes:

1. Local notification reminds user to send heart
2. When tapped, user can send heart to partner
3. Backend sends push notification to partner via FCM

## Development Tips

### Testing Auth Flow
1. Register 2 accounts (use different emails)
2. Connect them via email in Profile tab
3. Both should see each other as partner

### Testing Hearts
1. Both devices logged in
2. Tap heart on one device
3. Other device receives notification + sees in History

### Debugging
- Check console in Expo CLI for errors
- Use React Native Debugger browser extension
- Check network requests in Services API

### Hot Reload
- Changes to code auto-reload in app
- Press `r` to reload
- Press `d` for developer menu

## Troubleshooting

**Backend not connecting:**
- Verify backend is running
- Check API_BASE_URL matches backend address
- On Android emulator, use `10.0.2.2` instead of `localhost`

**Notifications not working:**
- Check permissions are granted
- Ensure FCM token is sent to backend
- Firebase must be configured

**Auth not working:**
- Clear app data: `npm start`, quit, clear on device
- Check `.env` on backend has JWT_SECRET
- Verify backend is running

## Building for Production

```bash
# Build APK (Android)
eas build --platform android

# Build IPA (iOS)
eas build --platform ios

# Before building, configure eas.json with Expo account
```

## Further Reading

- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [React Navigation](https://reactnavigation.org)

---

**Made with ❤️ for long-distance couples**
