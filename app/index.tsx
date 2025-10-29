import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function InitialScreen() {
  const { session, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    console.log('InitialScreen - loading:', loading, 'session:', !!session);
    
    if (loading) return; // Wait for auth to initialize

    if (session) {
      // User is authenticated, go to main app
      console.log('Redirecting to tabs');
      router.replace('/(tabs)');
    } else {
      // User is not authenticated, go to login
      console.log('Redirecting to login');
      router.replace('./login');
    }
  }, [session, loading, router]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#007AFF" />
      <Text style={styles.text}>Loading...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
});
