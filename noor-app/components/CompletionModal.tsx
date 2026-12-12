import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';

interface CompletionModalProps {
  visible: boolean;
  count: number;
  dhikrName: string;
  onContinue: () => void;
  onRestart: () => void;
}

export const CompletionModal: React.FC<CompletionModalProps> = ({
  visible,
  count,
  dhikrName,
  onContinue,
  onRestart,
}) => {
  const { theme, t } = useApp();

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={[styles.overlay, { backgroundColor: theme.overlay }]}>
        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}>
          {/* Subtle Crescent Icon symbol */}
          <View style={[styles.iconContainer, { backgroundColor: theme.surfaceLight, borderColor: theme.gold }]}>
            <Text style={[styles.iconText, { color: theme.gold }]}>نور</Text>
          </View>

          {/* MashaAllah Banner */}
          <View style={[styles.mashaAllahBadge, { backgroundColor: 'rgba(251, 191, 36, 0.12)', borderColor: theme.gold }]}>
            <Text style={[styles.mashaAllahText, { color: theme.gold }]}>{t.mashaAllah}</Text>
          </View>

          <Text style={[styles.title, { color: theme.text }]}>{t.targetReached}</Text>
          <Text style={[styles.dhikrText, { color: theme.primaryLight }]} numberOfLines={2}>
            {dhikrName}
          </Text>

          <View style={[styles.countBadge, { backgroundColor: theme.surfaceLight }]}>
            <Text style={[styles.countNumber, { color: theme.gold }]}>{count}</Text>
            <Text style={[styles.countLabel, { color: theme.textSecondary }]}>{t.completed}</Text>
          </View>

          <Text style={[styles.blessingText, { color: theme.textSecondary }]}>
            {t.peacefulCelebration}
          </Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.btnSecondary, { borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight }]}
              onPress={onRestart}
              activeOpacity={0.7}
            >
              <Text style={[styles.btnSecondaryText, { color: theme.textSecondary }]}>{t.backToCounter}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btnPrimary, { backgroundColor: theme.primary }]}
              onPress={onContinue}
              activeOpacity={0.8}
            >
              <Text style={[styles.btnPrimaryText, { color: theme.background }]}>{t.keepGoing}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 24,
    padding: 26,
    alignItems: 'center',
    borderWidth: 1,
    elevation: 12,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1.5,
  },
  iconText: {
    fontSize: 22,
    fontWeight: '700',
  },
  mashaAllahBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  mashaAllahText: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
    textAlign: 'center',
  },
  dhikrText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 14,
    textAlign: 'center',
  },
  countBadge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  countNumber: {
    fontSize: 32,
    fontWeight: '800',
  },
  countLabel: {
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 2,
  },
  blessingText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 22,
    paddingHorizontal: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  btnSecondary: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  btnSecondaryText: {
    fontSize: 13,
    fontWeight: '600',
  },
  btnPrimary: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnPrimaryText: {
    fontSize: 13,
    fontWeight: '700',
  },
});
