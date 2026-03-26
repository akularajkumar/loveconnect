import React, { useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from './context/AuthContext';
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import HeartHistoryScreen from './screens/HeartHistoryScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Configure notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    priority: Notifications.AndroidNotificationPriority.HIGH,
  }),
});

export default function App() {
  const [authState, dispatch] = React.useReducer(
    (prevState, action) => {
      switch (action.type) {
        case 'RESTORE_TOKEN':
          return { ...prevState, isLoading: false, userToken: action.payload };
        case 'SIGN_IN':
          return { ...prevState, isSignout: false, userToken: action.payload };
        case 'SIGN_OUT':
          return { ...prevState, isSignout: true, userToken: null };
        default:
          return prevState;
      }
    },
    { isLoading: true, isSignout: false, userToken: null }
  );

  useEffect(() => {
    const bootstrapAsync = async () => {
      let userToken;
      try {
        userToken = await AsyncStorage.getItem('userToken');
      } catch (e) {
        console.error('Failed to restore token');
      }
      dispatch({ type: 'RESTORE_TOKEN', payload: userToken });
    };

    bootstrapAsync();
  }, []);

  useEffect(() => {
    setupNotifications();
    setupNotificationListeners();
  }, []);

  const setupNotifications = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.log('Notification permissions denied');
      return;
    }
    console.log('Notifications enabled');
  };

  const setupNotificationListeners = () => {
    // Listen for notification when app is in foreground
    const subscription = Notifications.addNotificationReceivedListener(notification => {
      console.log('Notification received:', notification);
    });

    // Listen for notification response when user taps notification
    const responseSubscription = Notifications.addNotificationResponseReceivedListener(response => {
      console.log('User tapped notification:', response);
    });

    return () => {
      Notifications.removeNotificationSubscription(subscription);
      Notifications.removeNotificationSubscription(responseSubscription);
    };
  };

  if (authState.isLoading) {
    return null;
  }

  return (
    <>
      <StatusBar barStyle="dark-content" />
      <AuthContext.Provider value={{ authState, dispatch }}>
        <NavigationContainer>
          {!authState.userToken ? (
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen 
                name="Login" 
                component={LoginScreen}
                options={{ animationEnabled: false }}
              />
            </Stack.Navigator>
          ) : (
            <Tab.Navigator>
              <Tab.Screen name="Home" component={HomeScreen} />
              <Tab.Screen name="Hearts" component={HeartHistoryScreen} />
              <Tab.Screen name="Profile" component={ProfileScreen} />
            </Tab.Navigator>
          )}
        </NavigationContainer>
      </AuthContext.Provider>
    </>
  );
}
