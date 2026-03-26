import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userService } from '../services/api';
import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen() {
  const { dispatch } = useContext(AuthContext);
  const [user, setUser] = useState(null);
  const [partner, setPartner] = useState(null);
  const [partnerEmail, setPartnerEmail] = useState('');
  const [pairingCode, setPairingCode] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('email'); // 'email' or 'code'

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const response = await userService.getProfile();
      setUser(response.data.user);
      if (response.data.user.partnerId) {
        setPartner(response.data.user.partnerId);
      }
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const connectPartner = async () => {
    if (!partnerEmail) {
      Alert.alert('Error', 'Please enter partner email');
      return;
    }

    setLoading(true);
    try {
      await userService.connectPartner(partnerEmail);
      Alert.alert('Success', 'Connected to partner!');
      setPartnerEmail('');
      loadUserData();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.error || 'Failed to connect');
    } finally {
      setLoading(false);
    }
  };

  const generateNewCode = async () => {
    setLoading(true);
    try {
      const response = await userService.generatePairingCode();
      setGeneratedCode(response.data.pairingCode);
      Alert.alert('Code Generated', `Share this code: ${response.data.pairingCode}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to generate code');
    } finally {
      setLoading(false);
    }
  };

  const connectWithCode = async () => {
    if (!pairingCode) {
      Alert.alert('Error', 'Please enter pairing code');
      return;
    }

    setLoading(true);
    try {
      const response = await userService.connectPairingCode(pairingCode);
      Alert.alert('Success', 'Connected to partner!');
      setPairingCode('');
      setGeneratedCode('');
      loadUserData();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.error || 'Failed to connect');
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem('userToken');
    dispatch({ type: 'SIGN_OUT' });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>👤 Profile</Text>

      {user && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Account</Text>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Username:</Text>
            <Text style={styles.value}>{user.username}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{user.email}</Text>
          </View>
        </View>
      )}

      {partner ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💕 Connected to Partner</Text>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Partner Name:</Text>
            <Text style={styles.value}>{partner.username}</Text>
          </View>
          <View style={styles.infoBox}>
            <Text style={styles.label}>Partner Email:</Text>
            <Text style={styles.value}>{partner.email}</Text>
          </View>
        </View>
      ) : (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connect with Your Partner</Text>

          {/* Tabs */}
          <View style={styles.tabs}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'code' && styles.activeTab]}
              onPress={() => setActiveTab('code')}
            >
              <Text style={[styles.tabText, activeTab === 'code' && styles.activeTabText]}>
                Pairing Code
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'email' && styles.activeTab]}
              onPress={() => setActiveTab('email')}
            >
              <Text style={[styles.tabText, activeTab === 'email' && styles.activeTabText]}>
                Email
              </Text>
            </TouchableOpacity>
          </View>

          {/* Pairing Code Tab */}
          {activeTab === 'code' && (
            <View style={styles.tabContent}>
              {generatedCode ? (
                <View style={styles.codeBox}>
                  <Text style={styles.codeLabel}>Your Pairing Code:</Text>
                  <Text style={styles.code}>{generatedCode}</Text>
                  <Text style={styles.codeSubtext}>Share this with your partner</Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={[styles.button, loading && styles.buttonDisabled]}
                  onPress={generateNewCode}
                  disabled={loading}
                >
                  <Text style={styles.buttonText}>
                    {loading ? 'Generating...' : 'Generate Pairing Code'}
                  </Text>
                </TouchableOpacity>
              )}

              <Text style={styles.divider}>OR</Text>

              <TextInput
                style={styles.input}
                placeholder="Enter partner's pairing code"
                value={pairingCode}
                onChangeText={setPairingCode}
                editable={!loading}
                maxLength={6}
              />
              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={connectWithCode}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  {loading ? 'Connecting...' : 'Connect with Code'}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Email Tab */}
          {activeTab === 'email' && (
            <View style={styles.tabContent}>
              <TextInput
                style={styles.input}
                placeholder="Partner's email"
                value={partnerEmail}
                onChangeText={setPartnerEmail}
                keyboardType="email-address"
                editable={!loading}
              />
              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={connectPartner}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  {loading ? 'Connecting...' : 'Connect Partner'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#FF69B4',
  },
  infoBox: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#FF69B4',
  },
  tabText: {
    fontSize: 14,
    color: '#999',
  },
  activeTabText: {
    color: '#FF69B4',
    fontWeight: 'bold',
  },
  tabContent: {
    marginTop: 15,
  },
  codeBox: {
    backgroundColor: '#ffe6f0',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  codeLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  code: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF69B4',
    letterSpacing: 4,
    marginBottom: 8,
  },
  codeSubtext: {
    fontSize: 12,
    color: '#999',
  },
  divider: {
    textAlign: 'center',
    color: '#999',
    marginVertical: 15,
    fontSize: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    textTransform: 'uppercase',
  },
  button: {
    backgroundColor: '#FF69B4',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
