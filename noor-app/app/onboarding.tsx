import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import { SupportedLanguage } from '../constants/Translations';
import { ThemeMode } from '../constants/Theme';
import { triggerHaptic } from '../services/FeedbackService';

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme, themeMode, setThemeMode, language, setLanguage, t, completeOnboarding, vibrationEnabled } = useApp();

  const languages: { id: SupportedLanguage; label: string; sub: string }[] = [
    { id: 'en', label: 'English', sub: 'English' },
    { id: 'ar', label: 'العربية', sub: 'Arabic (RTL)' },
    { id: 'so', label: 'Soomaali', sub: 'Somali' },
  ];

  const themeOptions: { id: ThemeMode; label: string; desc: string; color: string }[] = [
    { id: 'cosmic', label: 'Cosmic', desc: 'Star fields & deep navy', color: '#38BDF8' },
    { id: 'emerald', label: 'Emerald', desc: 'Warm gold & emerald serenity', color: '#10B981' },
    { id: 'serenity', label: 'Serenity', desc: 'Lavender glow & peaceful sunset', color: '#C084FC' },
    { id: 'amoled', label: 'AMOLED Black', desc: 'Pure black · Battery saving', color: '#FFFFFF' },
  ];

  const handleStart = () => {
    if (vibrationEnabled) triggerHaptic('success', true);
    completeOnboarding();
    router.replace('/home');
  };

  return (
    <View
      style={[
        styles.safeArea,
        {
          backgroundColor: theme.background,
          paddingTop: Math.max(insets.top, 20),
          paddingBottom: Math.max(insets.bottom, 20),
        },
      ]}
    >
      <AmbientAtmosphere />
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header Logo */}
        <View style={styles.header}>
          <View style={[styles.logoCircle, { borderColor: theme.gold, backgroundColor: theme.surfaceLight }]}>
            <Text style={[styles.arabicLogo, { color: theme.gold }]}>سكن</Text>
          </View>
          <Text style={[styles.brandTitle, { color: theme.text }]}>SAKAN</Text>
          <Text style={[styles.tagline, { color: theme.textSecondary }]}>{t.tagline}</Text>
          <Text style={[styles.intro, { color: theme.textMuted }]}>{t.welcomeIntro}</Text>
        </View>

        {/* Language Selection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.selectLanguage}</Text>
          <View style={styles.optionsRow}>
            {languages.map((item) => {
              const isSelected = language === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.langCard,
                    {
                      backgroundColor: isSelected ? theme.cardBackground : theme.surfaceLight,
                      borderColor: isSelected ? theme.primary : theme.cardBorder,
                    },
                  ]}
                  onPress={() => {
                    if (vibrationEnabled) triggerHaptic('light', true);
                    setLanguage(item.id);
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.langLabel, { color: isSelected ? theme.primary : theme.text }]}>
                    {item.label}
                  </Text>
                  <Text style={[styles.langSub, { color: theme.textMuted }]}>{item.sub}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Theme Selection */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.selectTheme}</Text>
          <View style={styles.themesList}>
            {themeOptions.map((item) => {
              const isSelected = themeMode === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.themeCard,
                    {
                      backgroundColor: isSelected ? theme.cardBackground : theme.surfaceLight,
                      borderColor: isSelected ? theme.primary : theme.cardBorder,
                    },
                  ]}
                  onPress={() => {
                    if (vibrationEnabled) triggerHaptic('light', true);
                    setThemeMode(item.id);
                  }}
                  activeOpacity={0.8}
                >
                  <View style={[styles.colorDot, { backgroundColor: item.color }]} />
                  <View style={styles.themeInfo}>
                    <Text style={[styles.themeLabel, { color: theme.text }]}>{item.label}</Text>
                    <Text style={[styles.themeDesc, { color: theme.textMuted }]}>{item.desc}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Notice of 100% offline */}
        <Text style={[styles.offlineText, { color: theme.textMuted }]}>{t.offlineNotice}</Text>

        {/* Start Button */}
        <TouchableOpacity
          style={[styles.startButton, { backgroundColor: theme.primary }]}
          onPress={handleStart}
          activeOpacity={0.85}
        >
          <Text style={[styles.startBtnText, { color: theme.background }]}>{t.startTasbih}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 24,
    alignItems: 'center',
    paddingBottom: 30,
  },
  header: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 24,
  },
  logoCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    marginBottom: 10,
  },
  arabicLogo: {
    fontSize: 32,
    fontWeight: '700',
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 4,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '500',
    marginBottom: 6,
  },
  intro: {
    fontSize: 12,
    textAlign: 'center',
    maxWidth: 290,
    lineHeight: 18,
  },
  section: {
    width: '100%',
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  langCard: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  langLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  langSub: {
    fontSize: 10,
    textAlign: 'center',
  },
  themesList: {
    gap: 8,
    width: '100%',
  },
  themeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  colorDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginRight: 12,
  },
  themeInfo: {
    flex: 1,
  },
  themeLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  themeDesc: {
    fontSize: 11,
  },
  offlineText: {
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 18,
  },
  startButton: {
    width: '100%',
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 4,
  },
  startBtnText: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
