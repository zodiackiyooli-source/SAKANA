import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import {
  CustomDhikrItem,
  getCustomDhikrList,
  createCustomDhikr,
  updateCustomDhikr,
  deleteCustomDhikr,
} from '../services/DatabaseService';
import { triggerHaptic } from '../services/FeedbackService';

export default function CustomDhikrScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme, t, language, vibrationEnabled } = useApp();

  const [dhikrList, setDhikrList] = useState<CustomDhikrItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<CustomDhikrItem | null>(null);

  // Form states
  const [arabic, setArabic] = useState('');
  const [translationSo, setTranslationSo] = useState('');
  const [translationEn, setTranslationEn] = useState('');
  const [transliteration, setTransliteration] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(33);
  const [customTargetInput, setCustomTargetInput] = useState('33');
  const [source, setSource] = useState('');

  const loadList = useCallback(async () => {
    const items = await getCustomDhikrList();
    setDhikrList(items);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadList();
    }, [loadList])
  );

  const openCreateForm = () => {
    if (vibrationEnabled) triggerHaptic('light', true);
    setEditingItem(null);
    setArabic('');
    setTranslationSo('');
    setTranslationEn('');
    setTransliteration('');
    setSelectedPreset(33);
    setCustomTargetInput('33');
    setSource('');
    setShowForm(true);
  };

  const openEditForm = (item: CustomDhikrItem) => {
    if (vibrationEnabled) triggerHaptic('light', true);
    setEditingItem(item);
    setArabic(item.arabic);
    setTranslationSo(item.translationSo);
    setTranslationEn(item.translationEn);
    setTransliteration(item.transliteration);
    if ([33, 100, 500].includes(item.defaultTarget)) {
      setSelectedPreset(item.defaultTarget);
      setCustomTargetInput(item.defaultTarget.toString());
    } else {
      setSelectedPreset('custom');
      setCustomTargetInput(item.defaultTarget.toString());
    }
    setSource(item.source);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!arabic.trim()) {
      Alert.alert(t.required, t.arabicRequired);
      return;
    }

    let finalTarget = 33;
    if (selectedPreset === 'custom') {
      const parsed = parseInt(customTargetInput, 10);
      finalTarget = parsed > 0 ? parsed : 33;
    } else {
      finalTarget = selectedPreset;
    }

    if (editingItem) {
      await updateCustomDhikr(editingItem.id, {
        arabic,
        translationSo,
        translationEn,
        transliteration,
        defaultTarget: finalTarget,
        source,
      });
    } else {
      await createCustomDhikr({
        arabic,
        translationSo,
        translationEn,
        transliteration,
        defaultTarget: finalTarget,
        source,
      });
    }

    if (vibrationEnabled) triggerHaptic('success', true);
    setShowForm(false);
    await loadList();
  };

  const handleDelete = (item: CustomDhikrItem) => {
    if (vibrationEnabled) triggerHaptic('medium', true);
    Alert.alert(t.deleteConfirmTitle, t.deleteConfirmMsg, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.deleteDhikr,
        style: 'destructive',
        onPress: async () => {
          await deleteCustomDhikr(item.id);
          await loadList();
        },
      },
    ]);
  };

  const handleStartTasbih = (item: CustomDhikrItem) => {
    if (vibrationEnabled) triggerHaptic('medium', true);
    router.push(`/tasbih?id=${item.id}&custom=1`);
  };

  const renderItem = ({ item }: { item: CustomDhikrItem }) => {
    const translation =
      language === 'so'
        ? item.translationSo || item.translationEn
        : item.translationEn || item.translationSo;

    return (
      <TouchableOpacity
        style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}
        onPress={() => handleStartTasbih(item)}
        activeOpacity={0.85}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.targetChip, { backgroundColor: theme.surfaceLight }]}>
            <Text style={[styles.targetChipText, { color: theme.gold }]}>{item.defaultTarget}x</Text>
          </View>

          <View style={styles.cardHeaderActions}>
            <TouchableOpacity
              style={[styles.smallActionBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
              onPress={() => openEditForm(item)}
            >
              <Text style={[styles.smallActionText, { color: theme.textSecondary }]}>✎ {t.editDhikr}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.smallActionBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
              onPress={() => handleDelete(item)}
            >
              <Text style={[styles.smallActionText, { color: theme.danger }]}>🗑</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={[styles.arabicText, { color: theme.textArabic }]}>{item.arabic}</Text>

        {!!item.transliteration && (
          <Text style={[styles.translitText, { color: theme.primaryLight }]}>{item.transliteration}</Text>
        )}

        {!!translation && (
          <Text style={[styles.transText, { color: theme.textSecondary }]}>{translation}</Text>
        )}

        {!!item.source && (
          <Text style={[styles.sourceText, { color: theme.textMuted }]}>
            {t.source}: {item.source}
          </Text>
        )}

        <TouchableOpacity
          style={[styles.startBtn, { backgroundColor: theme.primary }]}
          onPress={() => handleStartTasbih(item)}
          activeOpacity={0.8}
        >
          <Text style={[styles.startBtnText, { color: theme.background }]}>📿 {t.startTasbih}</Text>
        </TouchableOpacity>
      </TouchableOpacity>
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
          style={[styles.backBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={[styles.backBtnText, { color: theme.text }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>{t.addYourDhikr}</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* Description & Add New One Button */}
      <View style={styles.topSection}>
        <Text style={[styles.description, { color: theme.textSecondary }]}>{t.addYourDhikrDesc}</Text>
        <TouchableOpacity
          style={[styles.addNewBtn, { backgroundColor: theme.primary }]}
          onPress={openCreateForm}
          activeOpacity={0.85}
        >
          <Text style={[styles.addNewBtnText, { color: theme.background }]}>＋ {t.addNewOne}</Text>
        </TouchableOpacity>
      </View>

      {/* Saved List or Empty State */}
      {dhikrList.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📿</Text>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>{t.noPersonalDhikrYet}</Text>
          <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>{t.createOwnCollection}</Text>
          <TouchableOpacity
            style={[styles.addNewBtn, { backgroundColor: theme.primary, marginTop: 16, paddingHorizontal: 28 }]}
            onPress={openCreateForm}
            activeOpacity={0.85}
          >
            <Text style={[styles.addNewBtnText, { color: theme.background }]}>＋ {t.addNewOne}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={dhikrList}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Create / Edit Form Modal */}
      <Modal visible={showForm} transparent animationType="slide">
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}
        >
          <View
            style={[
              styles.modalCard,
              {
                backgroundColor: theme.cardBackground,
                borderColor: theme.cardBorder,
                paddingBottom: Math.max(insets.bottom, 20),
              },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: theme.text }]}>
                {editingItem ? t.editDhikr : t.addNewOne}
              </Text>
              <TouchableOpacity onPress={() => setShowForm(false)}>
                <Text style={[styles.closeText, { color: theme.textMuted }]}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              {/* 1. Arabic Dhikr Text (Required) */}
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                {t.arabicDhikrText} *
              </Text>
              <TextInput
                style={[
                  styles.input,
                  styles.arabicInput,
                  { color: theme.textArabic, borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight },
                ]}
                placeholder="سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"
                placeholderTextColor={theme.textMuted}
                value={arabic}
                onChangeText={setArabic}
                multiline
                textAlign="right"
              />

              {/* 2. Somali Translation (Optional) */}
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                {t.somaliTranslation} ({t.optional})
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { color: theme.text, borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight },
                ]}
                placeholder="Subxaanallaahi wa bixamdihi..."
                placeholderTextColor={theme.textMuted}
                value={translationSo}
                onChangeText={setTranslationSo}
                multiline
              />

              {/* 3. English Translation (Optional) */}
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                {t.englishTranslation} ({t.optional})
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { color: theme.text, borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight },
                ]}
                placeholder="Glory be to Allah and praise Him..."
                placeholderTextColor={theme.textMuted}
                value={translationEn}
                onChangeText={setTranslationEn}
                multiline
              />

              {/* 4. Transliteration (Optional) */}
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                {t.transliterationLabel} ({t.optional})
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { color: theme.text, borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight },
                ]}
                placeholder="SubhanAllahi wa bihamdihi"
                placeholderTextColor={theme.textMuted}
                value={transliteration}
                onChangeText={setTransliteration}
              />

              {/* 5. Target Count */}
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>{t.targetCount}</Text>
              <View style={styles.presetRow}>
                {[33, 100, 500, 'custom' as const].map((preset) => {
                  const isSelected = selectedPreset === preset;
                  return (
                    <TouchableOpacity
                      key={String(preset)}
                      style={[
                        styles.presetBtn,
                        {
                          backgroundColor: isSelected ? theme.primary : theme.surfaceLight,
                          borderColor: theme.cardBorder,
                        },
                      ]}
                      onPress={() => setSelectedPreset(preset)}
                    >
                      <Text
                        style={[
                          styles.presetBtnText,
                          { color: isSelected ? theme.background : theme.text },
                        ]}
                      >
                        {preset === 'custom' ? t.customTarget : preset}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {selectedPreset === 'custom' && (
                <TextInput
                  style={[
                    styles.input,
                    { color: theme.text, borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight },
                  ]}
                  keyboardType="numeric"
                  placeholder="Enter custom target (e.g. 99)"
                  placeholderTextColor={theme.textMuted}
                  value={customTargetInput}
                  onChangeText={setCustomTargetInput}
                />
              )}

              {/* 6. Source / Reference (Optional) */}
              <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
                {t.sourceReference} ({t.optional})
              </Text>
              <TextInput
                style={[
                  styles.input,
                  { color: theme.text, borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight },
                ]}
                placeholder="Sahih Al-Bukhari / Personal"
                placeholderTextColor={theme.textMuted}
                value={source}
                onChangeText={setSource}
              />

              {/* Save / Create Button */}
              <TouchableOpacity
                style={[styles.createBtn, { backgroundColor: theme.primary }]}
                onPress={handleSave}
                activeOpacity={0.85}
              >
                <Text style={[styles.createBtnText, { color: theme.background }]}>
                  {editingItem ? t.saveChanges : t.createBtn}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
    marginBottom: 10,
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
  title: { fontSize: 18, fontWeight: '700' },
  topSection: { paddingHorizontal: 20, marginBottom: 14, gap: 10 },
  description: { fontSize: 13, lineHeight: 18 },
  addNewBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  addNewBtnText: { fontSize: 15, fontWeight: '800' },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: { fontSize: 54, marginBottom: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '700', marginBottom: 6, textAlign: 'center' },
  emptySubtitle: { fontSize: 13, textAlign: 'center' },
  listContent: { paddingHorizontal: 20, paddingBottom: 30, gap: 14 },
  card: { padding: 16, borderRadius: 18, borderWidth: 1 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  targetChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  targetChipText: { fontSize: 12, fontWeight: '700' },
  cardHeaderActions: { flexDirection: 'row', gap: 8 },
  smallActionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
  },
  smallActionText: { fontSize: 12, fontWeight: '600' },
  arabicText: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'right',
    lineHeight: 36,
    marginBottom: 6,
  },
  translitText: { fontSize: 13, fontStyle: 'italic', marginBottom: 4 },
  transText: { fontSize: 13, lineHeight: 18, marginBottom: 6 },
  sourceText: { fontSize: 11, marginBottom: 10 },
  startBtn: { paddingVertical: 11, borderRadius: 12, alignItems: 'center', marginTop: 4 },
  startBtnText: { fontSize: 13, fontWeight: '700' },
  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  modalCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 22,
    borderWidth: 1,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: { fontSize: 18, fontWeight: '700' },
  closeText: { fontSize: 18, fontWeight: '700', padding: 4 },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    marginTop: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
  },
  arabicInput: {
    fontSize: 20,
    minHeight: 70,
  },
  presetRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  presetBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  presetBtnText: { fontSize: 12, fontWeight: '700' },
  createBtn: {
    marginTop: 20,
    marginBottom: 10,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  createBtnText: { fontSize: 15, fontWeight: '800', letterSpacing: 1 },
});
