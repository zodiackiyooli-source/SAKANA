import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Share,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import { DUCOYIN_CATEGORIES, DUCOYIN_DATA, DuaItem } from '../constants/DucoyinData';
import { getFavorites, toggleFavorite } from '../services/DatabaseService';
import { triggerHaptic } from '../services/FeedbackService';

export default function DucoyinScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme, vibrationEnabled } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    async function loadFavs() {
      const favList = await getFavorites();
      setFavorites(favList);
    }
    loadFavs();
  }, []);

  const handleToggleFav = async (id: string) => {
    if (vibrationEnabled) triggerHaptic('light', true);
    const isNowFav = await toggleFavorite(id);
    setFavorites((prev) => (isNowFav ? [...prev, id] : prev.filter((x) => x !== id)));
  };

  const handleCopyShare = async (item: DuaItem) => {
    if (vibrationEnabled) triggerHaptic('light', true);
    try {
      await Share.share({
        message: `${item.arabic}\n\n${item.somaliTranslation}\n\n(${item.source})`,
      });
    } catch {}
  };

  const categories = [
    { id: 'all', label: 'Dhammaan' },
    { id: 'favorites', label: 'Kuwa la jecel yahay' },
    ...DUCOYIN_CATEGORIES.map((c) => ({
      id: c.id,
      label: c.nameSo,
    })),
  ];

  const filteredDuas = DUCOYIN_DATA.filter((item) => {
    if (item.verificationStatus === 'needs_review') return false;

    const matchesCategory =
      selectedCategory === 'all'
        ? true
        : selectedCategory === 'favorites'
        ? favorites.includes(item.id)
        : item.categories.includes(selectedCategory as any);

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.arabic.includes(q) ||
      item.somaliTranslation.toLowerCase().includes(q) ||
      item.source.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  const renderItem = ({ item }: { item: DuaItem }) => {
    const isFav = favorites.includes(item.id);

    return (
      <View
        style={[
          styles.card,
          { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder },
        ]}
      >
        <View style={styles.cardHeader}>
          {item.repetition !== null ? (
            <View style={[styles.repBadge, { backgroundColor: theme.surfaceLight }]}>
              <Text style={[styles.repText, { color: theme.gold }]}>{item.repetition}x</Text>
            </View>
          ) : (
            <View />
          )}

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[styles.iconActionBtn, { backgroundColor: theme.surfaceLight }]}
              onPress={() => handleCopyShare(item)}
            >
              <Text style={[styles.iconActionText, { color: theme.textSecondary }]}>Copy</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleToggleFav(item.id)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Text style={{ fontSize: 20, color: isFav ? theme.gold : theme.textMuted }}>
                {isFav ? '★' : '☆'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={[styles.arabicText, { color: theme.textArabic }]}>{item.arabic}</Text>

        <Text style={[styles.somaliText, { color: theme.textSecondary }]}>
          {item.somaliTranslation}
        </Text>

        <View style={styles.footerRow}>
          <Text style={[styles.sourceText, { color: theme.textMuted }]}>{item.source}</Text>
          <View
            style={[
              styles.audioDisabledBtn,
              { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder },
            ]}
          >
            <Text style={{ fontSize: 13, color: theme.textMuted }}>🔇</Text>
          </View>
        </View>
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
        <Text style={[styles.title, { color: theme.text }]}>DUCOYIN – الأدعية</Text>
        <View style={{ width: 38 }} />
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: theme.surfaceLight,
              borderColor: theme.cardBorder,
              color: theme.text,
            },
          ]}
          placeholder="Raadi duco (Carabi, Soomaali, xigasho)..."
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Categories */}
      <View style={styles.categoriesWrapper}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          keyExtractor={(c) => c.id}
          contentContainerStyle={styles.categoriesList}
          renderItem={({ item }) => {
            const isSelected = selectedCategory === item.id;
            return (
              <TouchableOpacity
                style={[
                  styles.categoryPill,
                  {
                    backgroundColor: isSelected ? theme.primary : theme.surfaceLight,
                    borderColor: theme.cardBorder,
                  },
                ]}
                onPress={() => setSelectedCategory(item.id)}
              >
                <Text
                  style={[
                    styles.categoryPillText,
                    { color: isSelected ? theme.background : theme.textSecondary },
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Duas List */}
      <FlatList
        data={filteredDuas}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
  backBtnText: { fontSize: 18, fontWeight: '700' },
  title: { fontSize: 18, fontWeight: '700' },
  searchContainer: { paddingHorizontal: 20, marginBottom: 12 },
  searchInput: {
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 14,
  },
  categoriesWrapper: { marginBottom: 12 },
  categoriesList: { paddingHorizontal: 20, gap: 8 },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryPillText: { fontSize: 12, fontWeight: '600' },
  listContent: { paddingHorizontal: 18, paddingBottom: 30, gap: 14 },
  card: { padding: 18, borderRadius: 18, borderWidth: 1 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  repBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  repText: { fontSize: 12, fontWeight: '700' },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconActionBtn: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  iconActionText: { fontSize: 11, fontWeight: '600' },
  arabicText: {
    fontSize: 25,
    lineHeight: 48,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: 10,
  },
  somaliText: { fontSize: 13, lineHeight: 20, marginBottom: 12 },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sourceText: { fontSize: 11, flex: 1, marginRight: 8 },
  audioDisabledBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.45,
  },
});
