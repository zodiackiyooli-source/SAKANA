import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import { sleepAdhkar, SleepDhikr } from '../constants/SleepAdhkarData';
import {
  getDhikrProgress,
  saveDhikrProgress,
  recordDhikrTap,
  getFavorites,
  toggleFavorite,
} from '../services/DatabaseService';
import { triggerHaptic } from '../services/FeedbackService';

export default function SleepAdhkarScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme, vibrationEnabled } = useApp();

  // Auto-reset all Sleep Adhkar counters when leaving / pressing Back
  useEffect(() => {
    return () => {
      for (const item of allItems) {
        if (item.repetition !== null) {
          saveDhikrProgress(item.id, 0, item.repetition, 0);
        }
      }
    };
  }, []);

  const [counts, setCounts] = useState<Record<string, number>>({});
  const [favorites, setFavorites] = useState<string[]>([]);

  const allItems: SleepDhikr[] = [
    ...sleepAdhkar.preparation,
    ...sleepAdhkar.quran,
    ...sleepAdhkar.tasbihFatimah,
    ...sleepAdhkar.supplications,
    ...sleepAdhkar.optionalRecitations,
  ];

  useEffect(() => {
    async function loadAll() {
      const favs = await getFavorites();
      setFavorites(favs);

      const loaded: Record<string, number> = {};
      for (const item of allItems) {
        if (item.repetition !== null) {
          const prog = await getDhikrProgress(item.id, item.repetition);
          loaded[item.id] = Math.min(prog.count, item.repetition);
        }
      }
      setCounts(loaded);
    }
    loadAll();
  }, []);

  const handleTap = async (item: SleepDhikr) => {
    if (item.repetition === null) return;
    const current = counts[item.id] || 0;
    if (current >= item.repetition) return;

    const next = current + 1;
    setCounts((prev) => ({ ...prev, [item.id]: next }));

    if (vibrationEnabled) {
      triggerHaptic(next === item.repetition ? 'success' : 'light', true);
    }

    await recordDhikrTap(item.id, 1);
    await saveDhikrProgress(item.id, next, item.repetition, next === item.repetition ? 1 : 0);
  };

  const handleReset = (item: SleepDhikr) => {
    if (item.repetition === null) return;
    Alert.alert('Reset Counter?', `Reset ${item.title} to 0?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset',
        style: 'destructive',
        onPress: async () => {
          if (vibrationEnabled) triggerHaptic('medium', true);
          setCounts((prev) => ({ ...prev, [item.id]: 0 }));
          await saveDhikrProgress(item.id, 0, item.repetition!, 0);
        },
      },
    ]);
  };

  const handleToggleFav = async (id: string) => {
    if (vibrationEnabled) triggerHaptic('light', true);
    const isNowFav = await toggleFavorite(id);
    setFavorites((prev) => (isNowFav ? [...prev, id] : prev.filter((x) => x !== id)));
  };

  const renderCard = (item: SleepDhikr) => {
    const target = item.repetition;
    const count = counts[item.id] || 0;
    const isCompleted = target !== null && count >= target;
    const isFav = favorites.includes(item.id);
    const unitLabel = item.repetitionUnit === 'rounds' ? 'rounds' : 'times';

    return (
      <View
        key={item.id}
        style={[
          styles.card,
          {
            backgroundColor: theme.cardBackground,
            borderColor: isCompleted ? theme.success : theme.cardBorder,
          },
        ]}
      >
        <View style={styles.cardHeader}>
          <View style={styles.titleCol}>
            <Text style={[styles.titleArabic, { color: theme.gold }]}>{item.titleArabic}</Text>
            <Text style={[styles.titleEn, { color: theme.textSecondary }]}>{item.title}</Text>
          </View>
          <TouchableOpacity
            onPress={() => handleToggleFav(item.id)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={{ fontSize: 20, color: isFav ? theme.gold : theme.textMuted }}>
              {isFav ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.arabicText, { color: theme.textArabic }]}>{item.arabic}</Text>

        {!!item.transliteration && (
          <Text style={[styles.translitText, { color: theme.primaryLight }]}>
            {item.transliteration}
          </Text>
        )}

        <Text style={[styles.somaliText, { color: theme.textSecondary }]}>
          {item.somaliTranslation}
        </Text>

        {!!item.instructions && (
          <View style={[styles.instructionsBox, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}>
            <Text style={[styles.instructionsText, { color: theme.gold }]}>
              {item.instructions}
            </Text>
          </View>
        )}

        <View style={styles.metaRow}>
          <Text style={[styles.sourceText, { color: theme.textMuted }]}>{item.reference}</Text>
          {target !== null && (
            <View style={[styles.repBadge, { backgroundColor: theme.surfaceLight }]}>
              <Text style={[styles.repText, { color: theme.primaryLight }]}>
                {target} {unitLabel}
              </Text>
            </View>
          )}
        </View>

        {target !== null && (
          <View style={styles.controlsRow}>
            <View
              style={[
                styles.audioDisabledBtn,
                { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder },
              ]}
            >
              <Text style={[styles.audioDisabledText, { color: theme.textMuted }]}>🔇</Text>
            </View>

            <TouchableOpacity
              style={[
                styles.resetBtn,
                { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder },
              ]}
              onPress={() => handleReset(item)}
              activeOpacity={0.7}
            >
              <Text style={[styles.resetText, { color: theme.textSecondary }]}>↺</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.countBtn,
                { backgroundColor: isCompleted ? theme.success : theme.primary },
              ]}
              onPress={() => handleTap(item)}
              activeOpacity={0.8}
              disabled={isCompleted}
            >
              <Text style={[styles.countBtnText, { color: theme.background }]}>
                {isCompleted ? `✓ ${count}/${target}` : `${count} / ${target}`}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  };

  return (
    <View
      style={[
        styles.safeArea,
        {
          backgroundColor: theme.background,
          paddingTop: Math.max(insets.top, 16),
          paddingBottom: Math.max(insets.bottom, 12),
        },
      ]}
    >
      <AmbientAtmosphere />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={[
            styles.backBtn,
            { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder },
          ]}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={[styles.backBtnText, { color: theme.text }]}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>أَذْكَارُ النَّوْمِ</Text>
          <Text style={[styles.headerSubtitle, { color: theme.textMuted }]}>
            Remember Allah before you sleep
          </Text>
        </View>
        <View style={{ width: 38 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.sectionTitle, { color: theme.gold }]}>
          A. Before Sleeping — آدَابُ النَّوْمِ
        </Text>
        {sleepAdhkar.preparation.map(renderCard)}

        <Text style={[styles.sectionTitle, { color: theme.gold }]}>
          B. Quranic Recitations — الْقُرْآنُ قَبْلَ النَّوْمِ
        </Text>
        {sleepAdhkar.quran.map(renderCard)}

        <Text style={[styles.sectionTitle, { color: theme.gold }]}>
          Tasbih Fatimah — تَسْبِيحُ فَاطِمَةَ (33 / 33 / 34)
        </Text>
        {sleepAdhkar.tasbihFatimah.map(renderCard)}

        <Text style={[styles.sectionTitle, { color: theme.gold }]}>
          C. Sleep Supplications — أَدْعِيَةُ النَّوْمِ
        </Text>
        {sleepAdhkar.supplications.map(renderCard)}

        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          Optional Quran Recitations — قِرَاءَاتٌ اخْتِيَارِيَّةٌ
        </Text>
        {sleepAdhkar.optionalRecitations.map(renderCard)}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  backBtnText: { fontSize: 18, fontWeight: '700' },
  headerCenter: { alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: '700' },
  headerSubtitle: { fontSize: 11, marginTop: 2 },
  content: { paddingHorizontal: 18, paddingBottom: 36, gap: 14 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 2,
    letterSpacing: 0.4,
  },
  card: {
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleCol: { flex: 1, marginRight: 8 },
  titleArabic: { fontSize: 16, fontWeight: '700' },
  titleEn: { fontSize: 12, marginTop: 2 },
  arabicText: {
    fontSize: 25,
    lineHeight: 48,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: 10,
  },
  translitText: {
    fontSize: 13,
    fontStyle: 'italic',
    marginBottom: 8,
    lineHeight: 19,
  },
  somaliText: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 10,
  },
  instructionsBox: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  instructionsText: { fontSize: 12, lineHeight: 18 },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sourceText: { fontSize: 11, flex: 1, marginRight: 8 },
  repBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  repText: { fontSize: 12, fontWeight: '700' },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  audioDisabledBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.45,
  },
  audioDisabledText: { fontSize: 15 },
  resetBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetText: { fontSize: 16, fontWeight: '700' },
  countBtn: {
    flex: 1,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countBtnText: { fontSize: 15, fontWeight: '800' },
});
