import { StatusBar } from 'expo-status-bar';
import { Image, Text, View } from 'react-native';
import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from '../styles/splashStyles';

export function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(async () => {
      const loggedIn = await AsyncStorage.getItem('isLoggedIn');
      navigation.replace(loggedIn === 'true' ? 'Homepage' : 'Login');
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Animated.View style={[styles.logoWrapper, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
        <Image source={require('../images/daily-health-app.png')} style={styles.logo} resizeMode="contain" />
        <Text style={styles.appName}>HEALTHY HABITS</Text>
        <Text style={styles.tagline}>Healthy Mama, Healthy Baby</Text>
      </Animated.View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>🇬🇭 Ghanaian Mothers Wellness</Text>
      </View>
    </View>
  );
}