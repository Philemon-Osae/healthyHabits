import React, { useState, useContext } from 'react';
import { Image, View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserContext } from '../../UserContext'; // <-- ADDED
import styles from '../styles/signupStyles'

export default function SignUp({ navigation }) {
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [week, setWeek] = useState('');
  const { saveName, saveProfile } = useContext(UserContext);

  const handleSignUp = async () => {
    if (!username.trim()) {
      Alert.alert("Enter name", "E.g. Mary, Rose, Esi");
      return;
    }
    if (week && (Number(week) < 1 || Number(week) > 42)) {
      Alert.alert("Check pregnancy week", "Enter a week from 1 to 42.");
      return;
    }

    await AsyncStorage.setItem('userName', username.trim());
    if (email) await AsyncStorage.setItem('userEmail', email.trim());
    await AsyncStorage.setItem('isLoggedIn', 'true');
    await saveName(username.trim());
    if (week) await saveProfile({ week: Number(week) });

    navigation.replace('Homepage');
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        <View style={styles.logoContainer}>
          <View style={styles.logoMark}><Text style={styles.logoMarkText}>H</Text></View>
          <Text style={styles.appName}>Healthy Habits</Text>
          <Text style={styles.welcome}>Create your pregnancy profile</Text>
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

          <Text style={styles.label}>Email (optional)</Text>
          <TextInput style={styles.input} placeholder="you@email.com" placeholderTextColor={'#9CA3AF'} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

          <Text style={styles.label}>Current pregnancy week</Text>
          <TextInput style={styles.input} placeholder="Example: 20" placeholderTextColor={'#9CA3AF'} value={week} onChangeText={setWeek} keyboardType="number-pad" />

          <TouchableOpacity style={styles.customBotton} onPress={handleSignUp} activeOpacity={0.8}>
            <Text style={styles.textt}>Create Account →</Text>
          </TouchableOpacity>

          <View style={styles.signupContainer}>
            <Text style={styles.signText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={[styles.signText, styles.signupLink]}>Log In</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>Private by default • Educational care support</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}