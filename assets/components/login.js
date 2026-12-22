import React, { useState, useContext } from 'react';
import { Image, View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserContext } from '../../UserContext'; // <-- ADDED
import styles from '../styles/loginStyles';

export function Login({ navigation }) {
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const { saveName } = useContext(UserContext); // <-- ADDED

  const handleLogin = async () => {
    if (!username.trim()) {
      Alert.alert("Enter name", "E.g. Mary, Rose");
      return;
    }

    // SAVE LIKE PLAY STORE - Mary stays Mary
    // Save to BOTH places
    await AsyncStorage.setItem('userName', username.trim());
    await AsyncStorage.setItem('isLoggedIn', 'true');
    await saveName(username.trim()); // <-- THIS FIXES AC BUG! Updates context immediately

    navigation.replace('Homepage');
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.logoContainer}>
          <View style={styles.logoMark}><Text style={styles.logoMarkText}>H</Text></View>
          <Text style={styles.appName}>Healthy Habits</Text>
          <Text style={styles.welcome}>Welcome back</Text>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Your name</Text>
          <TextInput 
            style={styles.input} 
            placeholder="E.g. Mary, Rose, Esi" 
            placeholderTextColor={'#aaa'} 
            value={username} 
            onChangeText={setUsername}
            autoCapitalize="words"
          />
          <TouchableOpacity style={styles.customBotton} onPress={handleLogin} activeOpacity={0.8}>
            <Text style={styles.textt}>Login →</Text>
          </TouchableOpacity>

          <View style={styles.signupContainer}>
            <Text style={styles.signText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
              <Text style={[styles.signText, styles.signupLink]}>Sign Up</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>Your care details stay on this device</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}