# LoveConnect Backend API

Node.js/Express backend for the LoveConnect mobile application.

## Architecture

```
backend/
├── models/           # MongoDB schemas (User, Heart)
├── routes/           # API endpoint definitions
│   ├── auth.js      # Registration & login
│   ├── users.js     # User profile & partner connection
│   └── hearts.js    # Heart send/receive logic
├── middleware/       # Authentication middleware
├── services/         # Firebase notifications
├── server.js         # Express app setup
├── package.json
└── .env.example
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`

4. Ensure MongoDB is running

5. Start server:
```bash
npm run dev      # Development with auto-reload
npm start        # Production
```

## Key Components

### Models
- **User** - User account with partner reference
- **Heart** - Heart message between users

### Routes
- `/api/auth/*` - Authentication
- `/api/users/*` - Profile and partner management  
- `/api/hearts/*` - Heart messaging

### Middleware
- JWT token validation on protected routes

### Services
- Firebase Cloud Messaging for push notifications

## API Examples

### Register
```
POST /api/auth/register
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure_password"
}
```

### Connect Partner
```
POST /api/users/connect-partner
Authorization: Bearer <token>
{
  "partnerEmail": "partner@example.com"
}
```

### Send Heart
```
POST /api/hearts/send
Authorization: Bearer <token>
{
  "message": "Thinking of you ❤️"
}
```

## Environment Variables

See `.env.example` for all required variables:
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for JWT signing
- `FIREBASE_*` - Firebase admin credentials

## Firebase Setup

1. Create Firebase project at https://firebase.google.com
2. Generate service account key
3. Add credentials to `.env`:
   - `FIREBASE_PROJECT_ID`
   - `FIREBASE_PRIVATE_KEY`
   - `FIREBASE_CLIENT_EMAIL`

## Testing

Use Postman or curl to test endpoints:

```bash
# Test health
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"pass"}'
```

## Database Schema

### User
```javascript
{
  username: String,
  email: String (unique),
  password: String (hashed),
  partnerId: ObjectId (ref to User),
  fcmToken: String,
  createdAt: Date
}
```

### Heart
```javascript
{
  senderId: ObjectId (ref to User),
  receiverId: ObjectId (ref to User),
  message: String,
  read: Boolean,
  createdAt: Date
}
```

## Troubleshooting

See main README.md for common issues and solutions.
