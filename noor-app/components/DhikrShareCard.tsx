import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { DhikrItem } from '../constants/DhikrData';
import { ThemeColors } from '../constants/Theme';

interface DhikrShareCardProps {
  dhikr: DhikrItem;
  theme: ThemeColors;
  language: 'en' | 'ar' | 'so';
  shareLabel: string;
  onDone?: () => void;
}

export function DhikrShareCard({ dhikr, theme, language, shareLabel, onDone }: DhikrShareCardProps) {
  const viewShotRef = useRef<any>(null);

  const translationText = language === 'so' ? dhikr.translationSo : dhikr.translationEn;

  const handleShare = async () => {
    try {
      const Sharing = await import('expo-sharing').catch(() => null);
      if (!Sharing || !(await Sharing.isAvailableAsync())) {
        Alert.alert('Sharing not available on this device.');
        return;
      }

      if (!viewShotRef.current) return;

      const uri = await (viewShotRef.current as any).capture();

      await Sharing.shareAsync(uri, {
        mimeType: 'image/png',
        dialogTitle: 'Share Dhikr',
      });

      onDone?.();
    } catch (e) {
      console.error('Share error:', e);
    }
  };

  let ViewShotComponent: any = View;
  try {
    const vs = require('react-native-view-shot');
    ViewShotComponent = vs.default || vs;
  } catch {
    ViewShotComponent = View;
  }

  return (
    <View style={styles.wrapper}>
      {/* Off-screen card to capture */}
      <ViewShotComponent
        ref={viewShotRef}
        options={{ format: 'png', quality: 1.0, width: 400, height: 400 }}
        style={[styles.card, { backgroundColor: theme.cardBackground }]}
      >
        {/* Top accent bar */}
        <View style={[styles.accentBar, { backgroundColor: theme.primary }]} />

        {/* Arabic text */}
        <Text style={[styles.cardArabic, { color: theme.textArabic }]}>
          {dhikr.arabic}
        </Text>

        {/* Transliteration */}
        <Text style={[styles.cardTranslit, { color: theme.primaryLight }]}>
          {dhikr.transliteration}
        </Text>

        {/* Translation */}
        <Text style={[styles.cardTranslation, { color: theme.textSecondary }]}>
          {translationText}
        </Text>

        {/* Source */}
        <Text style={[styles.cardSource, { color: theme.textMuted }]}>
          {dhikr.source}
        </Text>

        {/* Branding footer */}
        <View style={[styles.brandingRow, { borderTopColor: theme.cardBorder }]}>
          <Text style={[styles.brandingText, { color: theme.primary }]}>SAKAN</Text>
          <Text style={[styles.brandingAr, { color: theme.gold }]}>سكن</Text>
          <Text style={[styles.brandingTagline, { color: theme.textMuted }]}>
            Offline Dhikr Companion
          </Text>
        </View>
      </ViewShotComponent>

      {/* Share button */}
      <TouchableOpacity
        style={[styles.shareBtn, { backgroundColor: theme.primary }]}
        onPress={handleShare}
        activeOpacity={0.85}
      >
        <Text style={[styles.shareBtnText, { color: theme.background }]}>
          📤 {shareLabel}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: 14,
  },
  card: {
    width: 320,
    borderRadius: 20,
    overflow: 'hidden',
    padding: 24,
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  accentBar: {
    width: 60,
    height: 4,
    borderRadius: 2,
    marginBottom: 10,
  },
  cardArabic: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 42,
  },
  cardTranslit: {
    fontSize: 13,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  cardTranslation: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 10,
  },
  cardSource: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 4,
  },
  brandingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    paddingTop: 14,
    marginTop: 8,
    width: '100%',
    justifyContent: 'center',
  },
  brandingText: {
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
  },
  brandingAr: {
    fontSize: 18,
    fontWeight: '700',
  },
  brandingTagline: {
    fontSize: 10,
    marginLeft: 4,
  },
  shareBtn: {
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 14,
  },
  shareBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
});
