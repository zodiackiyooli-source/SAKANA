import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Alert,
  Modal,
  TextInput,
  BackHandler,
  AppState,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import { CircularTasbihBeads } from '../components/CircularTasbihBeads';
import { CompletionModal } from '../components/CompletionModal';
import { DHIKR_DATA, DhikrItem } from '../constants/DhikrData';
import { FORTY_DHIKR_DATA } from '../constants/FortyDhikrData';
import {
  getDhikrProgress,
  saveDhikrProgress,
  recordDhikrTap,
  getCustomDhikrById,
} from '../services/DatabaseService';
import {
  triggerHaptic,
  playClickSound,
  playCompletionSound,
  stopCompletionSound,
} from '../services/FeedbackService';

export default function TasbihScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const {
    theme,
    t,
    language,
    vibrationEnabled,
    soundEnabled,
    completionSoundEnabled,
    arabicFontSize,
    showTranslation,
    showTransliteration,
    keepScreenAwake,
    volumeCountEnabled,
  } = useApp();

  const [currentDhikr, setCurrentDhikr] = useState<DhikrItem>(DHIKR_DATA[0]);
  const [count, setCount] = useState<number>(0);
  const [target, setTarget] = useState<number>(33);
  const [completedSessions, setCompletedSessions] = useState<number>(0);
  const [showCompletion, setShowCompletion] = useState<boolean>(false);
  const [showTargetModal, setShowTargetModal] = useState<boolean>(false);
  const [customTargetInput, setCustomTargetInput] = useState<string>('33');

  // Accidental double-tap debouncing
  const lastTapTime = useRef<number>(0);
  // Prevent duplicate completion triggers in the same cycle
  const hasTriggeredCompletionForCycle = useRef<boolean>(false);
  // Track completion audio playback & guard against initial tap interruption
  const isCompletionAudioPlayingRef = useRef<boolean>(false);
  const completionJustTriggeredRef = useRef<boolean>(false);

  const interruptCompletionAudio = () => {
    if (isCompletionAudioPlayingRef.current && !completionJustTriggeredRef.current) {
      stopCompletionSound();
      isCompletionAudioPlayingRef.current = false;
    }
  };

  // Stop completion audio & auto-reset unfinished dhikr on background / app-state change
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState !== 'active') {
        stopCompletionSound();
        isCompletionAudioPlayingRef.current = false;
        setCount(0);
        hasTriggeredCompletionForCycle.current = false;
        saveDhikrProgress(currentDhikr.id, 0, target, completedSessions);
      }
    });
    return () => {
      subscription.remove();
    };
  }, [currentDhikr.id, target, completedSessions]);

  // Android hardware back handler & unmount cleanup: auto-reset when leaving
  useEffect(() => {
    const onBackPress = () => {
      stopCompletionSound();
      isCompletionAudioPlayingRef.current = false;
      saveDhikrProgress(currentDhikr.id, 0, target, completedSessions);
      return false;
    };
    const backSubscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => {
      backSubscription.remove();
      stopCompletionSound();
      isCompletionAudioPlayingRef.current = false;
      saveDhikrProgress(currentDhikr.id, 0, target, completedSessions);
    };
  }, [currentDhikr.id, target, completedSessions]);

  // Keep Screen Awake: activate when setting is on, deactivate on unmount
  useEffect(() => {
    if (keepScreenAwake) {
      activateKeepAwakeAsync();
    } else {
      deactivateKeepAwake();
    }
    return () => {
      deactivateKeepAwake();
    };
  }, [keepScreenAwake]);

  // Load Dhikr data when screen loads or ID changes (supports both standard and custom Dhikr)
  useEffect(() => {
    const selectedId = params.id || 'morning_subhanallah_wa_bihamdihi_100';

    async function loadProgress() {
      let found: DhikrItem | undefined = DHIKR_DATA.find((d) => d.id === selectedId);

      if (!found) {
        const forty = FORTY_DHIKR_DATA.find((d) => d.id === selectedId);
        if (forty) {
          found = {
            id: forty.id,
            category: 'tasbih_tahmid',
            arabic: forty.arabic,
            transliteration: forty.transliteration,
            translationEn: forty.somaliMeaning,
            translationSo: forty.somaliMeaning,
            defaultTarget: forty.recommendedRepetition || 33,
            source: forty.reference,
          };
        }
      }

      if (!found && selectedId.startsWith('custom_')) {
        const custom = await getCustomDhikrById(selectedId);
        if (custom) {
          found = {
            id: custom.id,
            category: 'tasbih_tahmid',
            arabic: custom.arabic,
            transliteration: custom.transliteration,
            translationEn: custom.translationEn,
            translationSo: custom.translationSo,
            defaultTarget: custom.defaultTarget,
            source: custom.source,
          };
        }
      }

      const activeDhikr = found || DHIKR_DATA[0];
      setCurrentDhikr(activeDhikr);

      const prog = await getDhikrProgress(activeDhikr.id, activeDhikr.defaultTarget);
      setCount(prog.count);
      setTarget(prog.target);
      setCompletedSessions(prog.completedSessions);
      hasTriggeredCompletionForCycle.current = prog.count >= prog.target && prog.count > 0;
    }
    loadProgress();
  }, [params.id]);

  // Handle Valid Tap
  const handleTap = async () => {
    const now = Date.now();
    // Debounce: prevent taps faster than 60ms to eliminate accidental multi-touches
    if (now - lastTapTime.current < 60) {
      return;
    }
    lastTapTime.current = now;

    // 1. Individual Tap Sound & Haptic Feedback
    if (soundEnabled) {
      playClickSound(true);
    }
    if (vibrationEnabled) {
      triggerHaptic('light', true);
    }

    const nextCount = count + 1;
    setCount(nextCount);

    // Save locally to SQLite immediately
    await recordDhikrTap(currentDhikr.id, 1);

    // 2. Check if target reached (Trigger exactly once per cycle)
    if (nextCount === target && !hasTriggeredCompletionForCycle.current) {
      hasTriggeredCompletionForCycle.current = true;
      const nextSessions = completedSessions + 1;
      setCompletedSessions(nextSessions);
      await saveDhikrProgress(currentDhikr.id, nextCount, target, nextSessions);

      // Trigger strong completion vibration & peaceful completion sound
      if (vibrationEnabled) {
        triggerHaptic('success', true);
      }
      if (completionSoundEnabled) {
        completionJustTriggeredRef.current = true;
        isCompletionAudioPlayingRef.current = true;
        playCompletionSound(true);
        setTimeout(() => {
          completionJustTriggeredRef.current = false;
        }, 150);
      }

      setShowCompletion(true);
    } else {
      await saveDhikrProgress(currentDhikr.id, nextCount, target, completedSessions);
    }
  };

  const handleReset = () => {
    Alert.alert(t.resetConfirmTitle, t.resetConfirmMsg, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.confirm,
        style: 'destructive',
        onPress: async () => {
          setCount(0);
          hasTriggeredCompletionForCycle.current = false;
          await saveDhikrProgress(currentDhikr.id, 0, target, completedSessions);
          if (vibrationEnabled) triggerHaptic('medium', true);
        },
      },
    ]);
  };

  const handleApplyTarget = async (newTarget: number) => {
    setTarget(newTarget);
    setShowTargetModal(false);
    if (count < newTarget) {
      hasTriggeredCompletionForCycle.current = false;
    }
    await saveDhikrProgress(currentDhikr.id, count, newTarget, completedSessions);
  };

  const getTranslationText = () => {
    if (language === 'so') return currentDhikr.translationSo;
    return currentDhikr.translationEn;
  };

  const progressPercentage = Math.min(Math.round((count / (target || 1)) * 100), 100);

  return (
    <View
      onTouchStart={interruptCompletionAudio}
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

      {/* Top Navigation Bar with Proper Safe Insets */}
      <View style={styles.topBar}>
        <TouchableOpacity
          style={[styles.navBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
          onPress={() => router.push('/library')}
          activeOpacity={0.7}
        >
          <Text style={[styles.navBtnText, { color: theme.textSecondary }]}>☰ {t.allDhikr}</Text>
        </TouchableOpacity>

        <View style={styles.centerTag}>
          <Text style={[styles.sessionText, { color: theme.gold }]}>
            {completedSessions > 0 ? `★ ${completedSessions} ${t.sessions}` : 'SAKAN'}
          </Text>
        </View>

        <View style={styles.topRightActions}>
          {/* Keep-awake indicator dot */}
          {keepScreenAwake && (
            <View style={[styles.awakeIndicator, { backgroundColor: theme.success }]} />
          )}

          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
            onPress={() => router.push('/settings')}
            activeOpacity={0.7}
          >
            <Text style={[styles.iconText, { color: theme.text }]}>⚙</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Arabic Dhikr and Translations Card — Above Counter */}
      <View style={[styles.dhikrCard, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder, marginTop: 10 }]}>
        <Text style={[styles.arabicText, { color: theme.textArabic, fontSize: arabicFontSize }]}>
          {currentDhikr.arabic}
        </Text>

        {showTransliteration && !!currentDhikr.transliteration && (
          <Text style={[styles.transliterationText, { color: theme.primaryLight }]}>
            {currentDhikr.transliteration}
          </Text>
        )}

        {showTranslation && !!getTranslationText() && (
          <Text style={[styles.translationText, { color: theme.textSecondary }]}>
            {getTranslationText()}
          </Text>
        )}

        {!!currentDhikr.source && (
          <Text style={[styles.sourceText, { color: theme.textMuted }]}>
            {t.source}: {currentDhikr.source}
          </Text>
        )}
      </View>

      {/* Main Full-Screen Tap Area */}
      <Pressable style={styles.tapArea} onPress={handleTap}>
        {/* Animated Circular Beads */}
        <CircularTasbihBeads currentCount={count} target={target} />

        {/* Central Display */}
        <View style={styles.centerDisplay}>
          {/* Large Elegant Counter */}
          <Text style={[styles.counterNumber, { color: theme.text }]}>{count}</Text>

          {/* Target and Progress Indicator */}
          <TouchableOpacity
            style={[styles.targetBadge, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
            onPress={() => setShowTargetModal(true)}
            activeOpacity={0.7}
          >
            <Text style={[styles.targetText, { color: theme.textSecondary }]}>
              {t.target}: <Text style={{ color: theme.gold, fontWeight: '700' }}>{target}</Text> • {progressPercentage}%
            </Text>
          </TouchableOpacity>
        </View>
      </Pressable>

      {/* Bottom Controls Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.bottomControlBtn, { borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight }]}
          onPress={handleReset}
          activeOpacity={0.7}
        >
          <Text style={[styles.bottomControlText, { color: theme.danger }]}>↺ {t.reset}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.bottomControlBtn, { borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight }]}
          onPress={() => setShowTargetModal(true)}
          activeOpacity={0.7}
        >
          <Text style={[styles.bottomControlText, { color: theme.textSecondary }]}>🎯 {t.setTarget}</Text>
        </TouchableOpacity>
      </View>

      {/* Target Selection Modal */}
      <Modal visible={showTargetModal} transparent animationType="slide">
        <View style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}>
          <View
            style={[
              styles.targetModalCard,
              {
                backgroundColor: theme.cardBackground,
                borderColor: theme.cardBorder,
                paddingBottom: Math.max(insets.bottom, 24),
              },
            ]}
          >
            <Text style={[styles.modalTitle, { color: theme.text }]}>{t.setTarget}</Text>

            <View style={styles.presetTargetsRow}>
              {[10, 33, 34, 100].map((tVal) => (
                <TouchableOpacity
                  key={tVal}
                  style={[
                    styles.presetTargetBtn,
                    {
                      backgroundColor: target === tVal ? theme.primary : theme.surfaceLight,
                      borderColor: theme.cardBorder,
                    },
                  ]}
                  onPress={() => handleApplyTarget(tVal)}
                >
                  <Text style={[styles.presetTargetText, { color: target === tVal ? theme.background : theme.text }]}>
                    {tVal}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.customTargetRow}>
              <TextInput
                style={[styles.targetInput, { color: theme.text, borderColor: theme.cardBorder }]}
                keyboardType="numeric"
                placeholder={t.customTarget}
                placeholderTextColor={theme.textMuted}
                value={customTargetInput}
                onChangeText={setCustomTargetInput}
              />
              <TouchableOpacity
                style={[styles.applyTargetBtn, { backgroundColor: theme.primary }]}
                onPress={() => {
                  const val = parseInt(customTargetInput, 10);
                  if (val > 0) handleApplyTarget(val);
                }}
              >
                <Text style={[styles.applyTargetBtnText, { color: theme.background }]}>{t.confirm}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.modalCloseBtn, { borderColor: theme.cardBorder }]}
              onPress={() => setShowTargetModal(false)}
            >
              <Text style={{ color: theme.textMuted }}>{t.cancel}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Completion Modal */}
      <CompletionModal
        visible={showCompletion}
        count={count}
        dhikrName={currentDhikr.arabic}
        onContinue={() => {
          stopCompletionSound();
          isCompletionAudioPlayingRef.current = false;
          setShowCompletion(false);
        }}
        onRestart={async () => {
          stopCompletionSound();
          isCompletionAudioPlayingRef.current = false;
          setCount(0);
          hasTriggeredCompletionForCycle.current = false;
          await saveDhikrProgress(currentDhikr.id, 0, target, completedSessions);
          setShowCompletion(false);
        }}
      />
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
    height: 48,
  },
  navBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  navBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  centerTag: {
    alignItems: 'center',
  },
  sessionText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  topRightActions: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  awakeIndicator: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 2,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  iconText: {
    fontSize: 15,
  },
  tapArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 6,
  },
  centerDisplay: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterNumber: {
    fontSize: 72,
    fontWeight: '800',
    letterSpacing: -1,
  },
  targetBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 8,
  },
  targetText: {
    fontSize: 13,
  },
  dhikrCard: {
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 10,
  },
  arabicText: {
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 46,
    marginBottom: 6,
  },
  transliterationText: {
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 4,
  },
  translationText: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 6,
  },
  audioBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 6,
    alignSelf: 'center',
  },
  audioBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  sourceText: {
    fontSize: 11,
    textAlign: 'center',
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    gap: 12,
  },
  bottomControlBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  bottomControlText: {
    fontSize: 13,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  targetModalCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    borderWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  presetTargetsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 8,
  },
  presetTargetBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
  },
  presetTargetText: {
    fontSize: 15,
    fontWeight: '700',
  },
  customTargetRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  targetInput: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 16,
  },
  applyTargetBtn: {
    paddingHorizontal: 20,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyTargetBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
  modalCloseBtn: {
    paddingVertical: 12,
    alignItems: 'center',
  },
});
