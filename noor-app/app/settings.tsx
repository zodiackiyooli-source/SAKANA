import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
  Linking,
  Share,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import { SupportedLanguage } from '../constants/Translations';
import { ThemeMode } from '../constants/Theme';
import { clearAllLocalData } from '../services/DatabaseService';
import { triggerHaptic } from '../services/FeedbackService';
import {
  FIXED_REMINDERS,
  getNotificationPermissionStatus,
} from '../services/NotificationService';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const {
    theme,
    themeMode,
    setThemeMode,
    language,
    setLanguage,
    t,
    vibrationEnabled,
    setVibrationEnabled,
    soundEnabled,
    setSoundEnabled,
    completionSoundEnabled,
    setCompletionSoundEnabled,
    showTranslation,
    setShowTranslation,
    showTransliteration,
    setShowTransliteration,
    arabicFontSize,
    setArabicFontSize,
    keepScreenAwake,
    setKeepScreenAwake,
  } = useApp();

  const [notifStatus, setNotifStatus] = React.useState<'granted' | 'denied' | 'undetermined'>('undetermined');

  React.useEffect(() => {
    getNotificationPermissionStatus().then(setNotifStatus);
  }, []);

  const languages: { id: SupportedLanguage; label: string }[] = [
    { id: 'en', label: 'English' },
    { id: 'ar', label: 'العربية' },
    { id: 'so', label: 'Soomaali' },
  ];

  const themeList: { id: ThemeMode; label: string; color: string; desc: string }[] = [
    { id: 'cosmic', label: 'Cosmic', color: '#38BDF8', desc: 'Deep space blue' },
    { id: 'emerald', label: 'Emerald', color: '#10B981', desc: 'Lush green' },
    { id: 'serenity', label: 'Serenity', color: '#C084FC', desc: 'Calm purple' },
    { id: 'amoled', label: 'AMOLED', color: '#38BDF8', desc: 'Pure black · Battery saving' },
  ];

  const handleOpenSupportEmail = async (subject: string) => {
    if (vibrationEnabled) triggerHaptic('light', true);
    const email = 'somnexora@gmail.com';
    const url = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
    try {
      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Support Email', email, [
          { text: t.cancel, style: 'cancel' },
          {
            text: 'Copy / Share Email',
            onPress: () => Share.share({ message: email }),
          },
        ]);
      }
    } catch {
      Alert.alert('Support Email', email, [
        { text: t.cancel, style: 'cancel' },
        {
          text: 'Copy / Share Email',
          onPress: () => Share.share({ message: email }),
        },
      ]);
    }
  };

  const handleOpenLegalPage = async (page: 'privacy-policy.html' | 'terms-of-use.html') => {
    const url = 'https://zodiackiyooli-source.github.io/SAKANA/' + page;
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Unable to open page', url);
    }
  };

  const handleClearData = () => {
    if (vibrationEnabled) triggerHaptic('medium', true);
    Alert.alert(t.clearData, t.clearDataConfirm, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.clearData,
        style: 'destructive',
        onPress: async () => {
          await clearAllLocalData();
          if (vibrationEnabled) triggerHaptic('success', true);
          Alert.alert(t.dataCleared);
        },
      },
    ]);
  };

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

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={[styles.backBtnText, { color: theme.text }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>{t.settings}</Text>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Language Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.selectLanguage}</Text>
          <View style={styles.choiceRow}>
            {languages.map((l) => (
              <TouchableOpacity
                key={l.id}
                style={[
                  styles.choiceBtn,
                  {
                    backgroundColor: language === l.id ? theme.primary : theme.surfaceLight,
                    borderColor: theme.cardBorder,
                  },
                ]}
                onPress={() => {
                  if (vibrationEnabled) triggerHaptic('light', true);
                  setLanguage(l.id);
                }}
              >
                <Text
                  style={[
                    styles.choiceBtnText,
                    { color: language === l.id ? theme.background : theme.text },
                  ]}
                >
                  {l.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Theme Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.selectTheme}</Text>
          <View style={styles.themeGrid}>
            {themeList.map((tm) => (
              <TouchableOpacity
                key={tm.id}
                style={[
                  styles.themeBtn,
                  {
                    backgroundColor: themeMode === tm.id ? theme.cardBackground : theme.surfaceLight,
                    borderColor: themeMode === tm.id ? tm.color : theme.cardBorder,
                    borderWidth: themeMode === tm.id ? 2 : 1,
                  },
                ]}
                onPress={() => {
                  if (vibrationEnabled) triggerHaptic('light', true);
                  setThemeMode(tm.id);
                }}
              >
                <View style={[styles.themeDot, { backgroundColor: tm.color }]} />
                <Text style={[styles.themeBtnLabel, { color: themeMode === tm.id ? theme.text : theme.textSecondary }]}>
                  {tm.label}
                </Text>
                <Text style={[styles.themeBtnDesc, { color: theme.textMuted }]} numberOfLines={1}>
                  {tm.desc}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Audio & Haptics Feedback Controls */}
        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}>
          <View style={styles.switchRow}>
            <Text style={[styles.switchLabel, { color: theme.text }]}>{t.vibration}</Text>
            <Switch
              value={vibrationEnabled}
              onValueChange={(val) => {
                triggerHaptic('light', val);
                setVibrationEnabled(val);
              }}
              trackColor={{ false: '#334155', true: theme.primary }}
              thumbColor={vibrationEnabled ? theme.gold : '#94A3B8'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          <View style={styles.switchRow}>
            <Text style={[styles.switchLabel, { color: theme.text }]}>{t.sound}</Text>
            <Switch
              value={soundEnabled}
              onValueChange={setSoundEnabled}
              trackColor={{ false: '#334155', true: theme.primary }}
              thumbColor={soundEnabled ? theme.gold : '#94A3B8'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          <View style={styles.switchRow}>
            <Text style={[styles.switchLabel, { color: theme.text }]}>{t.completionSound}</Text>
            <Switch
              value={completionSoundEnabled}
              onValueChange={setCompletionSoundEnabled}
              trackColor={{ false: '#334155', true: theme.primary }}
              thumbColor={completionSoundEnabled ? theme.gold : '#94A3B8'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          {/* Keep Screen Awake */}
          <View style={styles.switchRow}>
            <View style={styles.switchLabelGroup}>
              <Text style={[styles.switchLabel, { color: theme.text }]}>{t.keepScreenAwake}</Text>
              <Text style={[styles.switchDesc, { color: theme.textMuted }]}>{t.keepScreenAwakeDesc}</Text>
            </View>
            <Switch
              value={keepScreenAwake}
              onValueChange={(val) => {
                if (vibrationEnabled) triggerHaptic('light', true);
                setKeepScreenAwake(val);
              }}
              trackColor={{ false: '#334155', true: theme.primary }}
              thumbColor={keepScreenAwake ? theme.gold : '#94A3B8'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          <View style={styles.switchRow}>
            <Text style={[styles.switchLabel, { color: theme.text }]}>{t.showTransliteration}</Text>
            <Switch
              value={showTransliteration}
              onValueChange={setShowTransliteration}
              trackColor={{ false: '#334155', true: theme.primary }}
              thumbColor={showTransliteration ? theme.gold : '#94A3B8'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder }]} />

          <View style={styles.switchRow}>
            <Text style={[styles.switchLabel, { color: theme.text }]}>{t.showTranslation}</Text>
            <Switch
              value={showTranslation}
              onValueChange={setShowTranslation}
              trackColor={{ false: '#334155', true: theme.primary }}
              thumbColor={showTranslation ? theme.gold : '#94A3B8'}
            />
          </View>
        </View>

        {/* Fixed Offline Daily Reminders (Permanent & Non-Editable) */}
        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}>
          <Text style={[styles.switchLabel, { color: theme.text, marginBottom: 4 }]}>{t.dailyReminder}</Text>
          <Text style={[styles.switchDesc, { color: theme.textMuted, marginBottom: 10 }]}>
            {notifStatus === 'granted'
              ? 'Active (Offline Local Schedule)'
              : 'Enable notifications in your device system settings to receive daily reminders.'}
          </Text>
          {FIXED_REMINDERS.map((rem) => (
            <View key={rem.id} style={[styles.switchRow, { paddingVertical: 4 }]}>
              <Text style={[styles.switchDesc, { color: theme.textSecondary }]}>{rem.titleAr}</Text>
              <Text style={[styles.switchDesc, { color: theme.gold, fontWeight: '700' }]}>{rem.timeLabel}</Text>
            </View>
          ))}
        </View>

        {/* Arabic Font Size Control */}
        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}>
          <Text style={[styles.switchLabel, { color: theme.text, marginBottom: 12 }]}>{t.arabicFontSize}</Text>
          <View style={styles.choiceRow}>
            {[26, 32, 38, 44].map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.choiceBtn,
                  {
                    backgroundColor: arabicFontSize === size ? theme.primary : theme.surfaceLight,
                    borderColor: theme.cardBorder,
                  },
                ]}
                onPress={() => {
                  if (vibrationEnabled) triggerHaptic('light', true);
                  setArabicFontSize(size);
                }}
              >
                <Text
                  style={[
                    styles.choiceBtnText,
                    { color: arabicFontSize === size ? theme.background : theme.text },
                  ]}
                >
                  {size}px
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* About App */}
        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}>
          <Text style={[styles.aboutTitle, { color: theme.text }]}>{t.aboutNoor}</Text>
          <Text style={[styles.aboutBody, { color: theme.textSecondary }]}>{t.aboutText}</Text>
          <Text style={[styles.aboutVersion, { color: theme.textMuted }]}>{t.version}</Text>
          <Text style={[styles.aboutNotice, { color: theme.primaryLight }]}>{t.offlineNotice}</Text>

          <View style={[styles.divider, { backgroundColor: theme.cardBorder, marginTop: 14 }]} />

          <TouchableOpacity
            style={styles.supportRow}
            onPress={() => handleOpenLegalPage('privacy-policy.html')}
            activeOpacity={0.7}
          >
            <Text style={[styles.supportLabel, { color: theme.text }]}>Privacy Policy</Text>
            <Text style={[styles.supportEmail, { color: theme.gold }]}>Read online</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.supportRow}
            onPress={() => handleOpenLegalPage('terms-of-use.html')}
            activeOpacity={0.7}
          >
            <Text style={[styles.supportLabel, { color: theme.text }]}>Terms of Use</Text>
            <Text style={[styles.supportEmail, { color: theme.gold }]}>Read online</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.supportRow}
            onPress={() => handleOpenSupportEmail('SAKAN – General Support')}
            activeOpacity={0.7}
          >
            <Text style={[styles.supportLabel, { color: theme.text }]}>Contact Us</Text>
            <Text style={[styles.supportEmail, { color: theme.gold }]}>somnexora@gmail.com</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.supportRow}
            onPress={() => handleOpenSupportEmail('SAKAN – User Feedback')}
            activeOpacity={0.7}
          >
            <Text style={[styles.supportLabel, { color: theme.text }]}>Send Feedback</Text>
            <Text style={[styles.supportEmail, { color: theme.primaryLight }]}>somnexora@gmail.com</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.supportRow}
            onPress={() => handleOpenSupportEmail('SAKAN – Bug Report')}
            activeOpacity={0.7}
          >
            <Text style={[styles.supportLabel, { color: theme.text }]}>Report a Problem</Text>
            <Text style={[styles.supportEmail, { color: theme.primaryLight }]}>somnexora@gmail.com</Text>
          </TouchableOpacity>
        </View>

        {/* Danger Zone: Clear Data */}
        <TouchableOpacity
          style={[styles.clearBtn, { borderColor: theme.danger }]}
          onPress={handleClearData}
          activeOpacity={0.8}
        >
          <Text style={[styles.clearBtnText, { color: theme.danger }]}>{t.clearData}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  backBtnText: {
    fontSize: 18,
    fontWeight: '700',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  choiceRow: {
    flexDirection: 'row',
    gap: 8,
  },
  choiceBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  choiceBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  themeBtn: {
    width: '48%',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 14,
    gap: 4,
  },
  themeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 4,
  },
  themeBtnLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  themeBtnDesc: {
    fontSize: 11,
  },
  card: {
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  switchLabelGroup: {
    flex: 1,
    marginRight: 12,
  },
  switchLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  switchDesc: {
    fontSize: 11,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginVertical: 8,
  },
  aboutTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  aboutBody: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 10,
  },
  aboutVersion: {
    fontSize: 12,
    marginBottom: 4,
  },
  aboutNotice: {
    fontSize: 12,
    fontWeight: '600',
  },
  supportRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 7,
  },
  supportLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  supportEmail: {
    fontSize: 12,
    fontWeight: '600',
  },
  clearBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    marginTop: 8,
  },
  clearBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
