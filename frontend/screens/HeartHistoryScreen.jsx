import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { heartService } from '../services/api';

export default function HeartHistoryScreen() {
  const [hearts, setHearts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadHearts();
  }, []);

  const loadHearts = async () => {
    try {
      const response = await heartService.getReceivedHearts();
      setHearts(response.data.hearts);
    } catch (error) {
      console.error('Failed to load hearts:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHearts();
    setRefreshing(false);
  };

  const handleHeartPress = async (heart) => {
    if (!heart.read) {
      try {
        await heartService.markHeartAsRead(heart._id);
        loadHearts();
      } catch (error) {
        console.error('Failed to mark as read:', error);
      }
    }
  };

  const renderHeart = ({ item }) => (
    <TouchableOpacity
      style={[styles.heartItem, !item.read && styles.unread]}
      onPress={() => handleHeartPress(item)}
    >
      <Text style={styles.emoji}>❤️</Text>
      <View style={styles.content}>
        <Text style={styles.sender}>From {item.senderId.username}</Text>
        <Text style={styles.message}>{item.message}</Text>
        <Text style={styles.time}>
          {new Date(item.createdAt).toLocaleString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>💕 Received Love</Text>
      <FlatList
        data={hearts}
        renderItem={renderHeart}
        keyExtractor={(item) => item._id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No hearts received yet</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  heartItem: {
    flexDirection: 'row',
    padding: 15,
    marginHorizontal: 10,
    marginVertical: 5,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    alignItems: 'center',
  },
  unread: {
    backgroundColor: '#ffe6f0',
  },
  emoji: {
    fontSize: 40,
    marginRight: 15,
  },
  content: {
    flex: 1,
  },
  sender: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  message: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
  },
});
