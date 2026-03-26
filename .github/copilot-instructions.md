# LoveConnect - Copilot Instructions

## Project Overview

LoveConnect is a React Native mobile app for long-distance couples. Every 10 minutes, users receive a heart notification on their lock/home screen. They can tap the heart to send a message of love to their partner in real-time.

**Tech Stack:**
- Frontend: React Native (Expo)
- Backend: Node.js/Express
- Database: MongoDB
- Notifications: Firebase Cloud Messaging (FCM)

## Project Structure

```
loveconnect/
├── frontend/              # React Native app (Expo)
│   ├── screens/
│   │   ├── LoginScreen.jsx
│   │   ├── HomeScreen.jsx (main heart sender)
│   │   ├── HeartHistoryScreen.jsx
│   │   └── ProfileScreen.jsx (partner connection)
│   ├── services/api.js    # API calls
│   ├── context/AuthContext.js
│   └── App.jsx
│
├── backend/               # Express API
│   ├── models/ (User, Heart)
│   ├── routes/ (auth, users, hearts)
│   ├── middleware/ (auth JWT)
│   ├── services/ (Firebase notifications)
│   └── server.js
│
└── README.md
```

## Key Features

1. **Authentication** - JWT-based registration/login
2. **Partner Connection** - Connect via email
3. **Heart Sending** - Send instant messages
4. **Auto Notifications** - Every 10 minutes reminder
5. **Real-time Sync** - Push notifications via FCM
6. **Heart History** - View all received hearts

## Setup Instructions

### Backend

```bash
cd backend
npm install

# Create .env file and add:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/loveconnect
# JWT_SECRET=your_secret_key

# Start MongoDB, then run:
npm run dev
```

### Frontend

```bash
cd frontend
npm install

# Update API_BASE_URL in services/api.js if needed
npm start

# Choose platform (i for iOS, a for Android)
```

## Core Files & Responsibilities

### Backend Routes

- **`routes/auth.js`** - Register/login endpoints
- **`routes/users.js`** - Profile, FCM token, partner connection
- **`routes/hearts.js`** - Send heart, retrieve hearts, mark as read

### Frontend Screens

- **`LoginScreen.jsx`** - Auth UI (register/login)
- **`HomeScreen.jsx`** - Main screen with big heart button
- **`HeartHistoryScreen.jsx`** - View received hearts
- **`ProfileScreen.jsx`** - Profile & partner connection

## Development Guidelines

### API Calls
All API calls go through `frontend/services/api.js`:
- `authService` - Auth endpoints
- `userService` - User/partner endpoints  
- `heartService` - Heart endpoints

### Authentication
- Token stored in AsyncStorage as 'userToken'
- All API requests auto-include Authorization header
- JWT validated in backend middleware

### Notifications
- FCM token sent to backend on app start
- Backend sends notifications via Firebase Admin SDK
- LocalNotifications scheduled every 10 minutes as reminder

### Database
- User schema: username, email, password (hashed), partnerId, fcmToken
- Heart schema: senderId, receiverId, message, read, createdAt

## Common Tasks

### Add New API Endpoint

**Backend:**
1. Create route handler in `routes/`
2. Add to `server.js` with `app.use()`
3. Export service function in `services/`

**Frontend:**
1. Add method to appropriate service object in `api.js`
2. Use in component with try/catch

### Styling
- React Native StyleSheet used throughout
- Color scheme: Pink (#FF69B4), white backgrounds
- Consistent padding/spacing: 15, 20

### State Management
- AuthContext for non-local state
- useState for component-local state
- AsyncStorage for persistence

## Testing Checklist

- [ ] Backend server runs without errors
- [ ] MongoDB connection established
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can connect via partner email
- [ ] Heart sends successfully
- [ ] Partner receives notification
- [ ] Hearts appear in history
- [ ] App handles offline gracefully

## Important Notes

1. **Notification Permissions** - Must ask user permission on startup
2. **Android vs iOS** - Test on both emulators/devices
3. **API URL** - Android emulator uses `10.0.2.2` for localhost
4. **Firebase Setup** - Required for production notifications
5. **Database** - Ensure MongoDB runs before backend

## Next Steps/Future Features

- [ ] Add video chat integration
- [ ] Shared photo gallery  
- [ ] Couple's calendar
- [ ] Expense splitting
- [ ] Audio messages
- [ ] Build optimizations for production
- [ ] Analytics & crash reporting

## Debugging

**Backend Issues:**
- Check `PORT` and `MONGODB_URI` in `.env`
- Verify MongoDB service is running
- Review server console for errors

**Frontend Issues:**
- Update `API_BASE_URL` in `services/api.js`
- Clear app cache: `npm start` → quit → reinstall
- Check network tab in debugger for failed requests

**Notification Issues:**
- Verify Firebase credentials in backend `.env`
- Check FCM token is being sent
- Review Firebase Cloud Messaging dashboard

## References

- Main README: See project root README.md
- Backend README: `backend/README.md`
- Frontend README: `frontend/README.md`
- Expo Docs: https://docs.expo.dev
- React Native: https://reactnative.dev
