import { View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ANC_DATA = [
  { id: 1, title: "First antenatal visit", week: "Before 12 weeks", summary: "Health history, blood pressure, blood tests and care plan.", status: "done" },
  { id: 2, title: "Routine follow-up", week: "Around 20 weeks", summary: "Baby growth, urine and blood pressure review.", status: "done" },
  { id: 3, title: "Health and growth review", week: "Around 26 weeks", summary: "Baby movement, fetal growth and warning signs.", status: "next" },
  { id: 4, title: "Third trimester review", week: "Around 30 weeks", summary: "Blood pressure, growth, movement and delivery preparation.", status: "upcoming" },
  { id: 5, title: "Delivery preparation", week: "Around 34 weeks", summary: "Baby position, birth plan and hospital transport.", status: "upcoming" },
  { id: 6, title: "Final month visit", week: "Around 36 weeks", summary: "Delivery readiness and final screening where advised.", status: "upcoming" },
  { id: 7, title: "Near-term review", week: "Around 38 weeks", summary: "Baby position, contractions and emergency plan.", status: "upcoming" },
  { id: 8, title: "Due date visit", week: "Around 40 weeks", summary: "Review progress and agree next steps with your clinician.", status: "upcoming" },
];

export const AncTracker = ({ navigation }) => {
  const [contacts, setContacts] = useState(ANC_DATA);

  useEffect(() => {
    AsyncStorage.getItem('ancContacts').then(saved => {
      if (saved) setContacts(JSON.parse(saved));
    });
  }, []);

  const doneCount = contacts.filter(c => c.status === 'done').length;
  const percent = Math.round((doneCount / contacts.length) * 100);

  const markDone = async (id) => {
    const next = contacts.map(c => c.id === id ? { ...c, status: 'done' } : c);
    setContacts(next);
    await AsyncStorage.setItem('ancContacts', JSON.stringify(next));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>Antenatal care</Text>
          <Text style={styles.headerSub}>Your visit record</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.progressCard}>
          <View style={styles.progressRing}><Text style={styles.progressNumber}>{percent}%</Text></View>
          <View style={styles.progressCopy}>
            <Text style={styles.progressTitle}>{doneCount} of {contacts.length} visits completed</Text>
            <Text style={styles.progressSub}>Keep your ANC card and records with you.</Text>
            <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${percent}%` }]} /></View>
          </View>
        </View>

        <View style={styles.noticeCard}>
          <View style={styles.noticeDot} />
          <View style={{ flex: 1 }}>
            <Text style={styles.noticeTitle}>Next recommended visit</Text>
            <Text style={styles.noticeText}>Contact your clinic to confirm the date and bring your pregnancy card.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Care visits</Text>
        {contacts.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.visitCard, item.status === 'done' && styles.visitDone]}
            activeOpacity={0.85}
            onPress={() => item.status === 'next' && markDone(item.id)}
          >
            <View style={[styles.visitIcon, item.status === 'done' && styles.visitIconDone]}>
              <Text style={[styles.visitIconText, item.status === 'done' && { color: '#FFFFFF' }]}>
                {item.status === 'done' ? '✓' : item.id}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.visitHeader}>
                <Text style={styles.visitTitle}>{item.title}</Text>
                {item.status === 'next' && <Text style={styles.nextBadge}>NEXT</Text>}
              </View>
              <Text style={styles.visitWeek}>{item.week}</Text>
              <Text style={styles.visitSummary}>{item.summary}</Text>
              {item.status === 'next' && <Text style={styles.visitAction}>Tap to record completed visit</Text>}
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.dangerCard}>
          <Text style={styles.dangerTitle}>Seek urgent care now</Text>
          <Text style={styles.dangerText}>Heavy bleeding, severe headache with vision changes, severe abdominal pain, fluid leaking before term, or reduced baby movement.</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FC' },
  header: { backgroundColor: '#FFFFFF', paddingTop: 54, paddingBottom: 14, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: '#ECEEF3' },
  backBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#F2F3F7', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  backText: { fontSize: 24, color: '#18202F', marginTop: -3 },
  headerTitle: { fontSize: 17, fontWeight: '800', color: '#18202F' },
  headerSub: { fontSize: 12, color: '#70798A', marginTop: 2 },
  scrollContent: { width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40 },
  progressCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 20, borderWidth: 1, borderColor: '#ECEEF3', padding: 16 },
  progressRing: { width: 68, height: 68, borderRadius: 34, backgroundColor: '#EEF1FF', alignItems: 'center', justifyContent: 'center' },
  progressNumber: { color: '#5C4ED1', fontSize: 18, fontWeight: '800' },
  progressCopy: { flex: 1, marginLeft: 14 },
  progressTitle: { color: '#18202F', fontSize: 15, fontWeight: '800' },
  progressSub: { color: '#70798A', fontSize: 12, marginTop: 3 },
  progressTrack: { height: 6, backgroundColor: '#EEF0F4', borderRadius: 999, marginTop: 12 },
  progressFill: { height: 6, backgroundColor: '#6A5AE0', borderRadius: 999 },
  noticeCard: { flexDirection: 'row', backgroundColor: '#FFF8EE', borderRadius: 16, borderWidth: 1, borderColor: '#F4DFC3', padding: 14, marginTop: 12, alignItems: 'flex-start' },
  noticeDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#ED9A45', marginTop: 5, marginRight: 10 },
  noticeTitle: { color: '#6E4A25', fontSize: 13, fontWeight: '800' },
  noticeText: { color: '#80684E', fontSize: 12, lineHeight: 17, marginTop: 3 },
  sectionTitle: { color: '#18202F', fontSize: 17, fontWeight: '800', marginTop: 22, marginBottom: 8 },
  visitCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 16, borderWidth: 1, borderColor: '#ECEEF3', padding: 14, marginBottom: 8 },
  visitDone: { opacity: 0.72 },
  visitIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F1F2F6', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  visitIconDone: { backgroundColor: '#31B77A' },
  visitIconText: { color: '#70798A', fontSize: 12, fontWeight: '800' },
  visitHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  visitTitle: { flex: 1, color: '#18202F', fontSize: 14, fontWeight: '800' },
  nextBadge: { color: '#6A5AE0', backgroundColor: '#EEF1FF', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 4, fontSize: 9, fontWeight: '800', overflow: 'hidden' },
  visitWeek: { color: '#6A5AE0', fontSize: 11, fontWeight: '700', marginTop: 3 },
  visitSummary: { color: '#70798A', fontSize: 12, lineHeight: 17, marginTop: 5 },
  visitAction: { color: '#5C4ED1', fontSize: 11, fontWeight: '800', marginTop: 7 },
  dangerCard: { marginTop: 14, backgroundColor: '#FFF1F3', borderRadius: 16, borderWidth: 1, borderColor: '#F5CCD3', padding: 14 },
  dangerTitle: { color: '#A82D45', fontSize: 13, fontWeight: '800' },
  dangerText: { color: '#7C4651', fontSize: 12, lineHeight: 18, marginTop: 5 },
});
