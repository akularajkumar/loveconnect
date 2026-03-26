import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
  Dimensions,
  useWindowDimensions,
} from 'react-native';
import * as Notifications from 'expo-notifications';
import { userService, heartService } from '../services/api';
import { AuthContext } from '../context/AuthContext';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { dispatch } = useContext(AuthContext);
  const [heartScale] = useState(new Animated.Value(1));
  const [partner, setPartner] = useState(null);
  const [loading, setLoading] = useState(false);
  const [heartPop, setHeartPop] = useState(false);

  useEffect(() => {
    loadPartner();
    updateFCMToken();
    scheduleHeartReminders();
  }, []);

  const loadPartner = async () => {
    try {
      const response = await userService.getPartner();
      setPartner(response.data.partner);
    } catch (error) {
      console.log('No partner connected yet');
    }
  };

  const updateFCMToken = async () => {
    try {
      const token = await Notifications.getExpoPushTokenAsync({
        projectId: 'loveconnect', // Your Expo project ID
      });
      await userService.updateFCMToken(token.data);
      console.log('FCM Token updated:', token.data);
    } catch (error) {
      console.error('Failed to get FCM token:', error);
    }
  };

  const scheduleHeartReminders = () => {
    // Cancel previous notifications
    Notifications.cancelAllScheduledNotificationsAsync();

    // Schedule first notification immediately
    scheduleNextNotification();

    // Schedule recurring notifications every 10 minutes
    const interval = setInterval(() => {
      scheduleNextNotification();
    }, 10 * 60 * 1000); // 10 minutes

    return () => {
      clearInterval(interval);
      Notifications.cancelAllScheduledNotificationsAsync();
    };
  };

  const scheduleNextNotification = async () => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '💕 Say I Love You',
          body: 'Tap to send love to your partner!',
          sound: 'default',
          priority: 'high',
          badge: 1,
        },
        trigger: {
          seconds: 1,
        },
      });
      console.log('Notification scheduled');
    } catch (error) {
      console.error('Failed to schedule notification:', error);
    }
  };

  const sendHeart = async () => {
    if (!partner) {
      Alert.alert('No Partner', 'Connect with your partner first');
      return;
    }

    setLoading(true);
    try {
      // Heart animation
      Animated.sequence([
        Animated.timing(heartScale, {
          toValue: 1.2,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(heartScale, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      await heartService.sendHeart('Sending you love ❤️');
      setHeartPop(true);

      // Show pop animation
      setTimeout(() => setHeartPop(false), 1000);

      Alert.alert('Success', '❤️ Sent to your love!');
    } catch (error) {
      Alert.alert('Error', 'Failed to send heart');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💕 LoveConnect</Text>
      <Text style={styles.subtitle}>
        {partner ? `Connected to ${partner.username}` : 'No partner connected'}
      </Text>

      <View style={styles.heartContainer}>
        <Animated.View
          style={[
            styles.heart,
            { transform: [{ scale: heartScale }] },
            heartPop && styles.heartPop,
          ]}
        >
          <TouchableOpacity
            onPress={sendHeart}
            disabled={loading || !partner}
            style={styles.heartButton}
          >
            <Text style={styles.heartText}>❤️</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      <Text style={styles.instruction}>
        Tap the heart to send love to your partner!
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => dispatch({ type: 'SIGN_OUT' })}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  heartContainer: {
    marginBottom: 50,
  },
  heart: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartPop: {
    transform: [{ scale: 1.3 }],
  },
  heartButton: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heartText: {
    fontSize: 120,
  },
  instruction: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#FF69B4',
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
