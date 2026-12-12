import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  BackHandler,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import { CircularTasbihBeads } from '../components/CircularTasbihBeads';
import { DHIKR_DATA } from '../constants/DhikrData';
import { recordDhikrTap, saveDhikrProgress } from '../services/DatabaseService';
import { triggerHaptic, playClickSound, playCompletionSound } from '../services/FeedbackService';

export default function RoutineScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const {
    theme,
    t,
    language,
    vibrationEnabled,
    soundEnabled,
    completionSoundEnabled,
    arabicFontSize,
    showTranslation,
  } = useApp();

  const category = params.category || 'morning';

  // Filter dhikr for this routine's category
  const routineDhikr = DHIKR_DATA.filter((d) => d.category === category);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [routineComplete, setRoutineComplete] = useState(false);
  const [dhikrCompleteFlash, setDhikrCompleteFlash] = useState(false);

  const lastTapTime = useRef<number>(0);

  const currentDhikr = routineDhikr[currentIndex];
  const totalDhikr = routineDhikr.length;

  // Android back handler
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      router.back();
      return true;
    });
    return () => sub.remove();
  }, []);

  // Reset count when switching dhikr
  useEffect(() => {
    setCount(0);
  }, [currentIndex]);

  const handleTap = async () => {
    if (!currentDhikr || routineComplete) return;

    const now = Date.now();
    if (now - lastTapTime.current < 60) return;
    lastTapTime.current = now;

    if (soundEnabled) playClickSound(true);
    if (vibrationEnabled) triggerHaptic('light', true);

    const nextCount = count + 1;
    setCount(nextCount);

    // Record this tap
    await recordDhikrTap(currentDhikr.id, 1);

    // Check if we've reached target
    const target = currentDhikr.defaultTarget;
    if (nextCount >= target) {
      await saveDhikrProgress(currentDhikr.id, nextCount, target, 1);
      if (vibrationEnabled) triggerHaptic('success', true);
      if (completionSoundEnabled) playCompletionSound(true);

      // Flash completion
      setDhikrCompleteFlash(true);
      setTimeout(() => {
        setDhikrCompleteFlash(false);
        advanceToNext();
      }, 800);
    }
  };

  const advanceToNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= totalDhikr) {
      // Routine complete!
      setRoutineComplete(true);
    } else {
      setCurrentIndex(nextIndex);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      if (vibrationEnabled) triggerHaptic('light', true);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSkip = () => {
    if (vibrationEnabled) triggerHaptic('light', true);
    advanceToNext();
  };

  const getTranslationText = () => {
    if (!currentDhikr) return '';
    if (language === 'so') return currentDhikr.translationSo;
    return currentDhikr.translationEn;
  };

  if (!routineDhikr || routineDhikr.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background, paddingTop: Math.max(insets.top, 16) }]}>
        <AmbientAtmosphere />
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
            No adhkar found for this routine.
          </Text>
          <TouchableOpacity
            style={[styles.exitBtn, { backgroundColor: theme.primary }]}
            onPress={() => router.back()}
          >
            <Text style={[styles.exitBtnText, { color: theme.background }]}>{t.back}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (routineComplete) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.background,
            paddingTop: Math.max(insets.top, 16),
            paddingBottom: Math.max(insets.bottom, 16),
          },
        ]}
      >
        <AmbientAtmosphere />
        <View style={styles.completeContainer}>
          <Text style={styles.completeTrophy}>🌙</Text>
          <Text style={[styles.completeTitle, { color: theme.gold }]}>{t.routineComplete}</Text>
          <Text style={[styles.completeMsg, { color: theme.textSecondary }]}>{t.routineCompleteMsg}</Text>
          <Text style={[styles.completeArabic, { color: theme.textArabic }]}>
            تقبل الله منا ومنكم
          </Text>
          <TouchableOpacity
            style={[styles.exitBtn, { backgroundColor: theme.primary, marginTop: 32 }]}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Text style={[styles.exitBtnText, { color: theme.background }]}>{t.back}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const progressPercentage = Math.min(
    Math.round((count / (currentDhikr.defaultTarget || 1)) * 100),
    100
  );

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: dhikrCompleteFlash ? theme.accentGlow : theme.background,
          paddingTop: Math.max(insets.top, 16),
          paddingBottom: Math.max(insets.bottom, 16),
        },
      ]}
    >
      <AmbientAtmosphere />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={[styles.backBtnSmall, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={[styles.backBtnText, { color: theme.text }]}>✕</Text>
        </TouchableOpacity>

        <View style={styles.progressInfo}>
          <Text style={[styles.progressLabel, { color: theme.textSecondary }]}>
            {t.routineProgress} {currentIndex + 1} {t.dhikrOf} {totalDhikr}
          </Text>
          <View style={[styles.progressTrack, { backgroundColor: theme.surfaceLight }]}>
            <View
              style={[
                styles.progressFill,
                {
                  backgroundColor: theme.primary,
                  width: `${((currentIndex) / totalDhikr) * 100}%`,
                },
              ]}
            />
          </View>
        </View>

        {currentIndex > 0 && (
          <TouchableOpacity
            style={[styles.skipBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
            onPress={handlePrev}
            activeOpacity={0.7}
          >
            <Text style={[styles.skipBtnText, { color: theme.textSecondary }]}>←</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.skipBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
          onPress={handleSkip}
          activeOpacity={0.7}
        >
          <Text style={[styles.skipBtnText, { color: theme.textSecondary }]}>{t.skipDhikr} →</Text>
        </TouchableOpacity>
      </View>

      {/* Main Tap Area */}
      <Pressable style={styles.tapArea} onPress={handleTap}>
        <CircularTasbihBeads currentCount={count} target={currentDhikr.defaultTarget} />

        <View style={styles.centerDisplay}>
          <Text style={[styles.counterNumber, { color: theme.text }]}>{count}</Text>
          <View style={[styles.targetBadge, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}>
            <Text style={[styles.targetText, { color: theme.textSecondary }]}>
              {t.target}:{' '}
              <Text style={{ color: theme.gold, fontWeight: '700' }}>{currentDhikr.defaultTarget}</Text>{' '}
              • {progressPercentage}%
            </Text>
          </View>
        </View>
      </Pressable>

      {/* Dhikr Card */}
      <View style={[styles.dhikrCard, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}>
        <Text style={[styles.arabicText, { color: theme.textArabic, fontSize: arabicFontSize }]}>
          {currentDhikr.arabic}
        </Text>

        <Text style={[styles.transliterationText, { color: theme.primaryLight }]}>
          {currentDhikr.transliteration}
        </Text>

        {showTranslation && (
          <Text style={[styles.translationText, { color: theme.textSecondary }]}>
            {getTranslationText()}
          </Text>
        )}

        <Text style={[styles.sourceText, { color: theme.textMuted }]}>
          {t.source}: {currentDhikr.source}
        </Text>
      </View>

      {/* Bottom: Dot indicators for all dhikr in routine */}
      <View style={styles.dotRow}>
        {routineDhikr.map((_, idx) => (
          <View
            key={idx}
            style={[
              styles.dot,
              {
                backgroundColor:
                  idx < currentIndex
                    ? theme.success
                    : idx === currentIndex
                    ? theme.primary
                    : theme.surfaceLight,
                width: idx === currentIndex ? 20 : 8,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 4,
    height: 52,
  },
  backBtnSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  backBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  progressInfo: {
    flex: 1,
    gap: 4,
  },
  progressLabel: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: 4,
    borderRadius: 2,
  },
  skipBtn: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 14,
    borderWidth: 1,
  },
  skipBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tapArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 4,
  },
  centerDisplay: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterNumber: {
    fontSize: 68,
    fontWeight: '800',
    letterSpacing: -1,
  },
  targetBadge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 6,
  },
  targetText: {
    fontSize: 12,
  },
  dhikrCard: {
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 10,
  },
  arabicText: {
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: 4,
  },
  transliterationText: {
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 3,
  },
  translationText: {
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 17,
    marginBottom: 4,
  },
  sourceText: {
    fontSize: 10,
    textAlign: 'center',
  },
  dotRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    paddingBottom: 10,
    paddingTop: 4,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    padding: 40,
  },
  emptyText: {
    fontSize: 15,
    textAlign: 'center',
  },
  completeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    gap: 10,
  },
  completeTrophy: {
    fontSize: 72,
    marginBottom: 10,
  },
  completeTitle: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  completeMsg: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  completeArabic: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 10,
  },
  exitBtn: {
    paddingHorizontal: 36,
    paddingVertical: 14,
    borderRadius: 16,
  },
  exitBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
