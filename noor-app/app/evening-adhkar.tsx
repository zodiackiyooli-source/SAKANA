import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  AppState,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import { EVENING_ADHKAR_DATA, EveningDhikrItem } from '../constants/EveningAdhkarData';
import {
  getDhikrProgress,
  saveDhikrProgress,
  recordDhikrTap,
  getFavorites,
  toggleFavorite,
} from '../services/DatabaseService';
import { triggerHaptic } from '../services/FeedbackService';

const eveningAdhkarAudio = require('../assets/sounds/evening_adhkar.mp3');
let sharedEveningPlayer: any = null;

function formatTime(sec: number): string {
  if (!sec || isNaN(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function EveningAdhkarScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme, vibrationEnabled } = useApp();

  // Auto-reset all Evening Adhkar counters when leaving / pressing Back
  useEffect(() => {
    return () => {
      for (const item of EVENING_ADHKAR_DATA) {
        if (item.repetitionCount !== null) {
          saveDhikrProgress(item.id, 0, item.repetitionCount, 0);
        }
      }
    };
  }, []);

  const [counts, setCounts] = useState<Record<string, number>>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const flatListRef = useRef<FlatList<EveningDhikrItem>>(null);
  const backgroundAtRef = useRef<number | null>(null);

  // Listen to All audio player state (persists in background / lock screen)
  const playerRef = useRef<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    try {
      const { createAudioPlayer, setAudioModeAsync } = require('expo-audio');
      if (setAudioModeAsync) {
        setAudioModeAsync({
          shouldPlayInBackground: true,
          playsInSilentMode: true,
        }).catch(() => {});
      }
      if (createAudioPlayer) {
        if (!sharedEveningPlayer) {
          sharedEveningPlayer = createAudioPlayer(eveningAdhkarAudio);
        }
        playerRef.current = sharedEveningPlayer;
      }
    } catch {}

    const interval = setInterval(() => {
      const p = playerRef.current;
      if (p) {
        setIsPlaying(!!p.playing);
        setCurrentTime(p.currentTime || 0);
        setDuration(p.duration || 0);
      }
    }, 500);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleTogglePlayAll = () => {
    const p = playerRef.current;
    if (!p) return;
    if (vibrationEnabled) triggerHaptic('light', true);
    if (p.playing) {
      p.pause();
      setIsPlaying(false);
    } else {
      p.play();
      setIsPlaying(true);
    }
  };

  const handleStopAll = () => {
    const p = playerRef.current;
    if (!p) return;
    if (vibrationEnabled) triggerHaptic('light', true);
    p.pause();
    p.seekTo(0);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState !== 'active') {
        backgroundAtRef.current = Date.now();
      } else if (backgroundAtRef.current !== null) {
        const elapsed = Date.now() - backgroundAtRef.current;
        backgroundAtRef.current = null;
        if (elapsed > 5000) {
          flatListRef.current?.scrollToOffset({ offset: 0, animated: false });
        }
      }
    });
    return () => sub.remove();
  }, []);

  const fixedCountItems = EVENING_ADHKAR_DATA.filter((d) => !d.isOptional && d.repetitionCount !== null);

  useEffect(() => {
    async function loadAll() {
      const favs = await getFavorites();
      setFavorites(favs);

      const loaded: Record<string, number> = {};
      for (const item of EVENING_ADHKAR_DATA) {
        if (item.repetitionCount !== null) {
          const prog = await getDhikrProgress(item.id, item.repetitionCount);
          loaded[item.id] = Math.min(prog.count, item.repetitionCount);
        }
      }
      setCounts(loaded);
    }
    loadAll();
  }, []);

  const completedCount = fixedCountItems.filter(
    (d) => (counts[d.id] || 0) >= (d.repetitionCount || 1)
  ).length;
  const allFixedCompleted = completedCount === fixedCountItems.length;

  const handleTap = async (item: EveningDhikrItem) => {
    if (item.repetitionCount === null) return;
    const current = counts[item.id] || 0;
    if (current >= item.repetitionCount) return;

    const next = current + 1;
    setCounts((prev) => ({ ...prev, [item.id]: next }));

    if (vibrationEnabled) {
      triggerHaptic(next === item.repetitionCount ? 'success' : 'light', true);
    }

    await recordDhikrTap(item.id, 1);
    await saveDhikrProgress(
      item.id,
      next,
      item.repetitionCount,
      next === item.repetitionCount ? 1 : 0
    );
  };

  const handleReset = async (item: EveningDhikrItem) => {
    if (item.repetitionCount === null) return;
    if (vibrationEnabled) triggerHaptic('medium', true);
    setCounts((prev) => ({ ...prev, [item.id]: 0 }));
    await saveDhikrProgress(item.id, 0, item.repetitionCount, 0);
  };

  const handleToggleFav = async (id: string) => {
    if (vibrationEnabled) triggerHaptic('light', true);
    const isNowFav = await toggleFavorite(id);
    setFavorites((prev) => (isNowFav ? [...prev, id] : prev.filter((x) => x !== id)));
  };

  const handleNext = (index: number) => {
    if (index + 1 < EVENING_ADHKAR_DATA.length) {
      flatListRef.current?.scrollToIndex({ index: index + 1, animated: true });
    }
  };

  const renderItem = ({ item, index }: { item: EveningDhikrItem; index: number }) => {
    const isOptional = item.isOptional || item.repetitionCount === null;
    const target = item.repetitionCount || 1;
    const count = counts[item.id] || 0;
    const isCompleted = !isOptional && count >= target;
    const isFav = favorites.includes(item.id);
    const progressPct = isOptional ? 0 : Math.min((count / target) * 100, 100);

    return (
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.cardBackground,
            borderColor: isCompleted ? theme.success : theme.cardBorder,
          },
        ]}
      >
        {/* Top Row: Number + Title + Bookmark */}
        <View style={styles.cardHeader}>
          <View style={styles.titleRow}>
            <View style={[styles.orderBadge, { backgroundColor: theme.surfaceLight }]}>
              <Text style={[styles.orderText, { color: theme.gold }]}>
                {String(item.order).padStart(2, '0')}
              </Text>
            </View>
            <Text style={[styles.titleArabic, { color: theme.gold }]}>{item.titleArabic}</Text>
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

        {/* Arabic Text — Displayed ONCE, RTL, Large & Readable */}
        <Text style={[styles.arabicText, { color: theme.textArabic }]}>{item.arabicText}</Text>

        {/* Reference & Repetition Badge */}
        <View style={styles.metaRow}>
          <Text style={[styles.sourceText, { color: theme.textMuted }]}>
            {item.source} • {item.sourceReference}
          </Text>
          <View style={[styles.repBadge, { backgroundColor: theme.surfaceLight }]}>
            <Text style={[styles.repText, { color: theme.primaryLight }]}>
              {isOptional
                ? 'دعاء اختياري'
                : `${target} ${target === 1 ? 'مرة' : 'مرات'}`}
            </Text>
          </View>
        </View>

        {!isOptional && (
          <>
            {/* Progress Bar */}
            <View style={[styles.progressTrack, { backgroundColor: theme.surfaceLight }]}>
              <View
                style={[
                  styles.progressFill,
                  {
                    backgroundColor: isCompleted ? theme.success : theme.primary,
                    width: `${progressPct}%`,
                  },
                ]}
              />
            </View>

            {/* Controls Row: Disabled Audio + Reset + Counter Button + Next */}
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
                  {
                    backgroundColor: isCompleted ? theme.success : theme.primary,
                  },
                ]}
                onPress={() => handleTap(item)}
                activeOpacity={0.8}
                disabled={isCompleted}
              >
                <Text style={[styles.countBtnText, { color: theme.background }]}>
                  {isCompleted ? `✓ ${count}/${target}` : `${count} / ${target}`}
                </Text>
              </TouchableOpacity>

              {isCompleted && index + 1 < EVENING_ADHKAR_DATA.length && (
                <TouchableOpacity
                  style={[
                    styles.nextBtn,
                    { backgroundColor: theme.surfaceLight, borderColor: theme.gold },
                  ]}
                  onPress={() => handleNext(index)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.nextBtnText, { color: theme.gold }]}>Next →</Text>
                </TouchableOpacity>
              )}
            </View>
          </>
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
          <Text style={[styles.headerTitle, { color: theme.text }]}>أَذْكَارُ الْمَسَاءِ</Text>
          <Text style={[styles.headerSubtitle, { color: theme.textMuted }]}>
            {completedCount} / {fixedCountItems.length} completed
          </Text>
        </View>
        <View style={{ width: 38 }} />
      </View>

      {/* Listen to All Player */}
      <View style={[styles.playerCard, { backgroundColor: theme.cardBackground, borderColor: theme.gold }]}>
        <View style={styles.playerTopRow}>
          <View>
            <Text style={[styles.playerTitle, { color: theme.text }]}>Listen to All</Text>
            <Text style={[styles.playerTime, { color: theme.textMuted }]}>
              {formatTime(currentTime)} / {formatTime(duration)}
            </Text>
          </View>
          <View style={styles.playerBtns}>
            <TouchableOpacity
              style={[styles.playerBtn, { backgroundColor: theme.primary }]}
              onPress={handleTogglePlayAll}
              activeOpacity={0.8}
            >
              <Text style={[styles.playerBtnText, { color: theme.background }]}>
                {isPlaying ? '⏸ Pause' : '▶ Play'}
              </Text>
            </TouchableOpacity>
            {(isPlaying || currentTime > 0) && (
              <TouchableOpacity
                style={[styles.playerStopBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
                onPress={handleStopAll}
                activeOpacity={0.8}
              >
                <Text style={[styles.playerStopText, { color: theme.danger }]}>⏹</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
        <View style={[styles.playerTrack, { backgroundColor: theme.surfaceLight }]}>
          <View
            style={[
              styles.playerFill,
              {
                backgroundColor: theme.gold,
                width: `${duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0}%`,
              },
            ]}
          />
        </View>
      </View>

      {allFixedCompleted && (
        <View
          style={[
            styles.completeBanner,
            { backgroundColor: theme.cardBackground, borderColor: theme.success },
          ]}
        >
          <Text style={[styles.completeBannerText, { color: theme.success }]}>
            ✓ تقبل الله أذكار المساء
          </Text>
        </View>
      )}

      <FlatList
        ref={flatListRef}
        data={EVENING_ADHKAR_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onScrollToIndexFailed={() => {}}
      />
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
  playerCard: {
    marginHorizontal: 18,
    marginBottom: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
  },
  playerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  playerTitle: { fontSize: 14, fontWeight: '700' },
  playerTime: { fontSize: 11, marginTop: 2 },
  playerBtns: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  playerBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  playerBtnText: { fontSize: 13, fontWeight: '800' },
  playerStopBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playerStopText: { fontSize: 14, fontWeight: '700' },
  playerTrack: { height: 4, borderRadius: 2, overflow: 'hidden' },
  playerFill: { height: 4, borderRadius: 2 },
  completeBanner: {
    marginHorizontal: 18,
    marginBottom: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  completeBannerText: { fontSize: 14, fontWeight: '700' },
  listContent: { paddingHorizontal: 18, paddingBottom: 32, gap: 16 },
  card: {
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  orderBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  orderText: { fontSize: 12, fontWeight: '800' },
  titleArabic: { fontSize: 16, fontWeight: '700', flexShrink: 1 },
  arabicText: {
    fontSize: 26,
    lineHeight: 50,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: 14,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sourceText: { fontSize: 11, flex: 1, marginRight: 8 },
  repBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  repText: { fontSize: 12, fontWeight: '700' },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: { height: 4, borderRadius: 2 },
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
  nextBtn: {
    paddingHorizontal: 14,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtnText: { fontSize: 13, fontWeight: '700' },
});
