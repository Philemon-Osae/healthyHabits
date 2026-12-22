import { Image, TouchableOpacity, View, ScrollView, Text, StatusBar, Platform } from "react-native";
import { useState, useContext, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserContext } from "../../UserContext";
import styles from "../styles/homepage";

export const Homepage = ({ navigation }) => {
  const { userName, profile } = useContext(UserContext);
  const displayName = userName || 'Mama';
  const [bloodTaken, setBloodTaken] = useState(false);
  const [streak, setStreak] = useState(0);
  const currentWeek = profile?.week || 20;

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('tonicTakenDate');
      const today = new Date().toISOString().slice(0, 10);
      setBloodTaken(saved === today);
      const savedStreak = await AsyncStorage.getItem('tonicStreak');
      setStreak(Number(savedStreak || 0));
    })();
  }, []);

  const toggleTonic = async () => {
    const today = new Date().toISOString().slice(0, 10);
    if (bloodTaken) {
      await AsyncStorage.removeItem('tonicTakenDate');
      setBloodTaken(false);
      return;
    }
    const nextStreak = streak + 1;
    await AsyncStorage.setItem('tonicTakenDate', today);
    await AsyncStorage.setItem('tonicStreak', String(nextStreak));
    setStreak(nextStreak);
    setBloodTaken(true);
  };

  const baby = currentWeek >= 28
    ? { name: 'Eggplant', size: 'About 37 cm', weight: 'About 1 kg' }
    : currentWeek >= 22
      ? { name: 'Papaya', size: 'About 29 cm', weight: 'About 430 g' }
      : { name: 'Avocado', size: 'About 25 cm', weight: 'About 300 g' };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <View style={styles.headerInner}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{greeting}, {displayName}</Text>
            <Text style={styles.greetingSub}>Week {currentWeek} of pregnancy</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('PartnerLink')} style={styles.avatarWrap} accessibilityLabel="Open partner support">
            <View style={styles.avatar}><Text style={styles.avatarText}>{displayName.charAt(0).toUpperCase()}</Text></View>
            <View style={styles.onlineDot} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.optionContainer}>
          <View style={styles.heroRow}>
            <TouchableOpacity style={styles.weekCard} onPress={() => navigation.navigate('Tips')} activeOpacity={0.9}>
              <View style={styles.weekCardTop}>
                <Text style={styles.heroEyebrow}>YOUR PREGNANCY</Text>
                <View style={styles.weekBadge}><Text style={styles.weekBadgeText}>WEEK {currentWeek}</Text></View>
              </View>
              <Text style={styles.heroTitle}>Baby is about the size of a {baby.name.toLowerCase()}</Text>
              <Text style={styles.heroSub}>{baby.size} • {baby.weight}</Text>
              <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${Math.min((currentWeek / 40) * 100, 100)}%` }]} /></View>
              <Text style={styles.progressLabel}>{40 - currentWeek} weeks to estimated due date</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.tonicCard} onPress={toggleTonic} activeOpacity={0.85}>
            <View style={[styles.iconCircle, bloodTaken ? styles.iconCircleDone : null]}>
              <Text style={styles.iconEmoji}>{bloodTaken ? '✓' : '💊'}</Text>
            </View>
            <View style={styles.textWrap}>
              <Text style={styles.cardLabel}>DAILY CARE</Text>
              <Text style={styles.cardTitle}>{bloodTaken ? 'Iron & folic acid taken' : 'Take iron & folic acid'}</Text>
              <Text style={styles.cardSub}>{streak > 0 ? `${streak} day care streak` : 'Mark it once you have taken it'}</Text>
            </View>
            <View style={[styles.checkBtn, bloodTaken && styles.checkBtnDone]}>
              <Text style={styles.checkBtnText}>{bloodTaken ? 'Done' : 'Mark'}</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>Your care plan</Text>
            <Text style={styles.sectionCount}>Today</Text>
          </View>

          <View style={styles.quickGrid}>
            <TouchableOpacity style={styles.quickCard} onPress={() => navigation.navigate('AncTracker')} activeOpacity={0.85}>
              <View style={[styles.quickIcon, { backgroundColor: '#FDE7EC' }]}><Text style={styles.quickIconText}>A</Text></View>
              <Text style={styles.quickTitle}>ANC visits</Text>
              <Text style={styles.quickSub}>View check-ups</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickCard} onPress={() => navigation.navigate('ContractionTimer')} activeOpacity={0.85}>
              <View style={[styles.quickIcon, { backgroundColor: '#FFF0E6' }]}><Text style={styles.quickIconText}>T</Text></View>
              <Text style={styles.quickTitle}>Contractions</Text>
              <Text style={styles.quickSub}>Track timing</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.toolList}>
            <TouchableOpacity style={styles.toolRow} onPress={() => navigation.navigate('Nutrition')} activeOpacity={0.85}>
              <View style={[styles.toolIcon, { backgroundColor: '#E9F6F3' }]}><Text style={styles.toolIconText}>N</Text></View>
              <View style={styles.textWrap}><Text style={styles.toolTitle}>Nutrition</Text><Text style={styles.toolSub}>Balanced meals and local food swaps</Text></View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolRow} onPress={() => navigation.navigate('Exercise')} activeOpacity={0.85}>
              <View style={[styles.toolIcon, { backgroundColor: '#FFF3E8' }]}><Text style={styles.toolIconText}>E</Text></View>
              <View style={styles.textWrap}><Text style={styles.toolTitle}>Gentle exercise</Text><Text style={styles.toolSub}>Safe movement for this stage</Text></View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolRow} onPress={() => navigation.navigate('Tips')} activeOpacity={0.85}>
              <View style={[styles.toolIcon, { backgroundColor: '#EEF3FF' }]}><Text style={styles.toolIconText}>I</Text></View>
              <View style={styles.textWrap}><Text style={styles.toolTitle}>Pregnancy guide</Text><Text style={styles.toolSub}>Myths, symptoms and self-care</Text></View>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.supportCard} onPress={() => navigation.navigate('PartnerLink')} activeOpacity={0.85}>
            <View><Text style={styles.supportTitle}>Support circle</Text><Text style={styles.supportSub}>Keep your partner informed and ready</Text></View>
            <Text style={styles.supportAction}>Manage  ›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <View style={styles.navItem}><Text style={styles.navIconActive}>●</Text><Text style={styles.navLabelActive}>Home</Text></View>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('AncTracker')}><Text style={styles.navIcon}>📖</Text><Text style={styles.navLabel}>Pink Book</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('ContractionTimer')}><Text style={styles.navIcon}>⏱️</Text><Text style={styles.navLabel}>Labour</Text></TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('PartnerLink')}><Text style={styles.navIcon}>👨</Text><Text style={styles.navLabel}>Partner</Text></TouchableOpacity>
      </View>
    </View>
  )
}