# 💕 LoveConnect - Long Distance Couple App

A mobile application that helps long-distance couples stay connected by sending heart reminders every 10 minutes. When a notification pops up on the lock/home screen, users can tap the heart to send a message of love to their partner.

## Features

✨ **Heart Reminders** - Automatic notifications every 10 minutes
💬 **Instant Notifications** - Real-time heart messages to partner
❤️ **Heart History** - View all received hearts
👥 **Partner Connection** - Connect with your significant other via email
🔐 **Secure Authentication** - JWT-based authentication
📱 **Mobile First** - Built with React Native for iOS & Android

## Project Structure

```
loveconnect/
├── frontend/              # React Native mobile app (Expo)
│   ├── screens/          # UI screens
│   ├── services/         # API services
│   ├── context/          # React context for state management
│   ├── App.jsx           # Main app component
│   ├── app.json          # Expo configuration
│   └── package.json
│
├── backend/              # Node.js/Express API
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── middleware/       # Auth & utilities
│   ├── services/         # Business logic
│   ├── server.js         # Express server
│   └── package.json
│
└── README.md            # This file
```

## Tech Stack

**Frontend:**
- React Native (Expo)
- React Navigation
- Axios for HTTP
- Async Storage

**Backend:**
- Node.js & Express
- MongoDB with Mongoose
- JWT Authentication
- Firebase Cloud Messaging (FCM)

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB
- Expo CLI: `npm install -g expo-cli`
- Emulator or physical device for testing

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/loveconnect
JWT_SECRET=your_jwt_secret_key_here
```

5. Start MongoDB (ensure it's running)

6. Start the server:
```bash
npm run dev    # Development mode with hot reload
# or
npm start      # Production mode
```

Server runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start Expo:
```bash
npm start
```

4. Choose platform:
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo app on physical device

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `POST /api/users/fcm-token` - Update device notification token
- `POST /api/users/connect-partner` - Connect with partner by email
- `GET /api/users/partner` - Get partner info
- `GET /api/users/profile` - Get user profile

### Hearts
- `POST /api/hearts/send` - Send heart to partner
- `GET /api/hearts/received` - Get received hearts
- `GET /api/hearts/sent` - Get sent hearts
- `PATCH /api/hearts/:heartId/read` - Mark heart as read

## Usage

1. **Register/Login** - Create account and log in
2. **Connect Partner** - Share your email with partner, they add you via Profile tab
3. **Send Hearts** - Tap the big heart on Home screen to send love
4. **Receive Notifications** - Every 10 minutes, get a reminder to send hearts
5. **View History** - Check Hearts tab to see all received messages

## Notification Setup (Firebase)

For push notifications to work:

1. Create a Firebase project
2. Download service account credentials
3. Update `.env` in backend with Firebase details:
   ```env
   FIREBASE_PROJECT_ID=your_project_id
   FIREBASE_PRIVATE_KEY=your_private_key
   FIREBASE_CLIENT_EMAIL=your_email
   ```

## Development Tips

### Testing with Multiple Devices
- Start backend on one terminal
- Start frontend on another
- Run on 2 different emulators or devices
- Test by connecting partner accounts via email

### Database
- View MongoDB with MongoDB Compass or shell
- Connect to `mongodb://localhost:27017/loveconnect`

### Common Issues

**Port already in use:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**MongoDB not connecting:**
- Ensure MongoDB service is running
- Check connection string in `.env`

**Frontend not connecting to backend:**
- Update API_BASE_URL in `frontend/services/api.js`
- Ensure backend is running on correct port

## Future Enhancements

- 📸 Shared photo gallery
- 📅 Couple's calendar
- 💰 Shared expense tracking
- 🎵 Voice messages
- 🎮 Mini games for couples
- 🌍 Video chat integration

## License

ISC

## Support

For issues or questions, open a GitHub issue or contact the development team.

---

**Made with ❤️ for long-distance couples**
