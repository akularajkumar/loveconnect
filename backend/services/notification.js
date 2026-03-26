const admin = require('firebase-admin');

// Initialize Firebase Admin (if credentials are configured)
let isInitialized = false;

const initializeFirebase = () => {
  if (isInitialized) return;
  
  try {
    if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_PRIVATE_KEY) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL
        })
      });
      isInitialized = true;
    }
  } catch (error) {
    console.log('Firebase not configured:', error.message);
  }
};

const sendNotification = async (fcmToken, title, body) => {
  try {
    initializeFirebase();
    
    if (!isInitialized) {
      console.log('Firebase not initialized');
      return false;
    }

    const message = {
      notification: {
        title,
        body
      },
      token: fcmToken
    };

    await admin.messaging().send(message);
    return true;
  } catch (error) {
    console.error('Notification error:', error);
    return false;
  }
};

module.exports = { sendNotification };
