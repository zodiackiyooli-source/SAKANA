import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import { recordAndGetAppStreak } from '../services/DatabaseService';
import { triggerHaptic } from '../services/FeedbackService';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme, t, language, vibrationEnabled } = useApp();

  const [currentStreak, setCurrentStreak] = useState(1);

  useFocusEffect(
    useCallback(() => {
      async function load() {
        const streak = await recordAndGetAppStreak();
        setCurrentStreak(streak);
      }
      load();
    }, [])
  );

  const nav = (path: string) => {
    if (vibrationEnabled) triggerHaptic('light', true);
    router.push(path as any);
  };

  const todayFormatted = new Date().toLocaleDateString(
    language === 'ar' ? 'ar-SA' : language === 'so' ? 'so-SO' : 'en-US',
    { weekday: 'long', month: 'long', day: 'numeric' }
  );

  const greeting =
    language === 'ar'
      ? 'السلام عليكم'
      : language === 'so'
      ? 'As-salaamu Calaykum'
      : 'As-salamu Alaykum';

  return (
    <View
      style={[
        styles.safeArea,
        {
          backgroundColor: theme.background,
          paddingTop: Math.max(insets.top, 16),
          paddingBottom: Math.max(insets.bottom, 16),
        },
      ]}
    >
      <AmbientAtmosphere />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <View>
          <Text style={[styles.brandText, { color: theme.gold }]}>SAKAN  سكن</Text>
          <Text style={[styles.dateText, { color: theme.textMuted }]}>{todayFormatted}</Text>
        </View>
        <View style={styles.topActions}>
          <TouchableOpacity
            style={[styles.settingsIconBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
            onPress={() => nav('/settings')}
            activeOpacity={0.7}
          >
            <Text style={[styles.settingsIconText, { color: theme.text }]}>⚙</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Greeting & Daily Progress */}
        <View style={[styles.heroCard, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}>
          <Text style={[styles.greetingText, { color: theme.text }]}>{greeting}</Text>
          <Text style={[styles.taglineText, { color: theme.textSecondary }]}>{t.tagline}</Text>

          <View style={[styles.statsRow, { borderTopColor: theme.cardBorder }]}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: theme.gold }]}>
                {currentStreak} {t.currentStreak}
              </Text>
              <Text style={[styles.statLabel, { color: theme.textMuted }]}>
                {t.streakMotivation}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Tasbih Action -> Opens DOORO DIKRIGAAGA */}
        <TouchableOpacity
          style={[styles.primaryCta, { backgroundColor: theme.primary }]}
          onPress={() => nav('/dhikr-select')}
          activeOpacity={0.85}
        >
          <View>
            <Text style={[styles.primaryCtaTitle, { color: theme.background }]}>{t.startTasbih}</Text>
            <Text style={[styles.primaryCtaSub, { color: theme.background }]}>{t.tapToCount}</Text>
          </View>
          <Text style={[styles.primaryCtaArrow, { color: theme.background }]}>→</Text>
        </TouchableOpacity>

        {/* Daily Adhkar Section */}
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.allDhikr}</Text>
        <View style={styles.grid}>
          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}
            onPress={() => nav('/morning-adhkar')}
            activeOpacity={0.8}
          >
            <Text style={[styles.gridArabic, { color: theme.gold }]}>أذكار الصباح</Text>
            <Text style={[styles.gridTitle, { color: theme.text }]}>{t.morningAdhkar}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}
            onPress={() => nav('/evening-adhkar')}
            activeOpacity={0.8}
          >
            <Text style={[styles.gridArabic, { color: theme.gold }]}>أذكار المساء</Text>
            <Text style={[styles.gridTitle, { color: theme.text }]}>{t.eveningAdhkar}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}
            onPress={() => nav('/library?category=prayer')}
            activeOpacity={0.8}
          >
            <Text style={[styles.gridArabic, { color: theme.primaryLight }]}>بعد الصلاة</Text>
            <Text style={[styles.gridTitle, { color: theme.text }]}>{t.afterPrayer}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.gridCard, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}
            onPress={() => nav('/sleep-adhkar')}
            activeOpacity={0.8}
          >
            <Text style={[styles.gridArabic, { color: theme.primaryLight }]}>أذكار النوم</Text>
            <Text style={[styles.gridTitle, { color: theme.text }]}>{t.beforeSleep}</Text>
          </TouchableOpacity>
        </View>

        {/* DUCOYIN – الأدعية Box */}
        <TouchableOpacity
          style={[styles.ducoyinBox, { backgroundColor: theme.cardBackground, borderColor: theme.gold }]}
          onPress={() => nav('/ducoyin')}
          activeOpacity={0.85}
        >
          <View>
            <Text style={[styles.ducoyinTitle, { color: theme.text }]}>
              {language === 'en' ? 'Supplications' : language === 'ar' ? 'الأدعية' : 'DUCOYIN'}
            </Text>
            <Text style={[styles.ducoyinArabic, { color: theme.gold }]}>الأدعية</Text>
          </View>
          <Text style={[styles.ducoyinArrow, { color: theme.gold }]}>→</Text>
        </TouchableOpacity>

        {/* Secondary Actions: Full Library & Add Your Dhikr */}
        <View style={styles.secondaryRow}>
          <TouchableOpacity
            style={[styles.secondaryBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
            onPress={() => nav('/library')}
            activeOpacity={0.8}
          >
            <Text style={[styles.secondaryBtnText, { color: theme.text }]}>{t.allDhikr}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.secondaryBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.primary }]}
            onPress={() => nav('/custom-dhikr')}
            activeOpacity={0.8}
          >
            <Text style={[styles.secondaryBtnText, { color: theme.primary }]}>+ {t.addYourDhikr}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  brandText: { fontSize: 18, fontWeight: '800', letterSpacing: 2 },
  dateText: { fontSize: 11, marginTop: 2 },
  topActions: { flexDirection: 'row', gap: 8 },
  settingsIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingsIconText: { fontSize: 18 },
  content: { paddingHorizontal: 20, paddingBottom: 32, gap: 16 },
  heroCard: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
  },
  greetingText: { fontSize: 22, fontWeight: '800', marginBottom: 4 },
  taglineText: { fontSize: 13, lineHeight: 19, marginBottom: 16 },
  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: 14,
    justifyContent: 'space-between',
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '800' },
  statLabel: { fontSize: 11, marginTop: 2 },
  statDivider: { width: 1, height: '100%' },
  primaryCta: {
    padding: 18,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  primaryCtaTitle: { fontSize: 17, fontWeight: '800' },
  primaryCtaSub: { fontSize: 12, opacity: 0.85, marginTop: 2 },
  primaryCtaArrow: { fontSize: 22, fontWeight: '800' },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  gridCard: {
    width: '48%',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    gap: 6,
  },
  gridArabic: { fontSize: 16, fontWeight: '700', textAlign: 'right' },
  gridTitle: { fontSize: 13, fontWeight: '700' },
  ducoyinBox: {
    padding: 18,
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  ducoyinTitle: { fontSize: 16, fontWeight: '800', letterSpacing: 1 },
  ducoyinArabic: { fontSize: 18, fontWeight: '700', marginTop: 2 },
  ducoyinArrow: { fontSize: 20, fontWeight: '700' },
  secondaryRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  secondaryBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  secondaryBtnText: { fontSize: 13, fontWeight: '700' },
});
