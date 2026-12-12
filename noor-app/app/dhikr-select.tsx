import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import {
  FORTY_DHIKR_DATA,
  FORTY_DHIKR_CATEGORIES,
  FortyDhikrItem,
} from '../constants/FortyDhikrData';
import { getFavorites, toggleFavorite } from '../services/DatabaseService';
import { triggerHaptic } from '../services/FeedbackService';

export default function DhikrSelectScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme, vibrationEnabled } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    async function loadFavs() {
      const favs = await getFavorites();
      setFavorites(favs);
    }
    loadFavs();
  }, []);

  const handleToggleFav = async (id: string) => {
    if (vibrationEnabled) triggerHaptic('light', true);
    const isNowFav = await toggleFavorite(id);
    setFavorites((prev) => (isNowFav ? [...prev, id] : prev.filter((x) => x !== id)));
  };

  const handleSelectDhikr = (item: FortyDhikrItem) => {
    if (vibrationEnabled) triggerHaptic('medium', true);
    router.push(`/tasbih?id=${item.id}`);
  };

  const categories = [
    { id: 'all', label: 'Dhammaan (40)' },
    { id: 'favorites', label: 'Kuwa la jecel yahay' },
    ...FORTY_DHIKR_CATEGORIES.map((c) => ({
      id: c.id,
      label: c.labelSo,
    })),
  ];

  const filtered = FORTY_DHIKR_DATA.filter((item) => {
    const matchesCat =
      selectedCategory === 'all'
        ? true
        : selectedCategory === 'favorites'
        ? favorites.includes(item.id)
        : item.category === selectedCategory;

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.arabic.includes(q) ||
      item.somaliMeaning.toLowerCase().includes(q) ||
      item.transliteration.toLowerCase().includes(q) ||
      item.reference.toLowerCase().includes(q);

    return matchesCat && matchesSearch;
  });

  const renderItem = ({ item }: { item: FortyDhikrItem }) => {
    const isFav = favorites.includes(item.id);

    return (
      <TouchableOpacity
        style={[
          styles.card,
          { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder },
        ]}
        onPress={() => handleSelectDhikr(item)}
        activeOpacity={0.85}
      >
        <View style={styles.cardHeader}>
          <View style={styles.orderRow}>
            <View style={[styles.orderBadge, { backgroundColor: theme.surfaceLight }]}>
              <Text style={[styles.orderText, { color: theme.gold }]}>
                {String(item.order).padStart(2, '0')}
              </Text>
            </View>
            {item.recommendedRepetition !== null && (
              <View style={[styles.repBadge, { backgroundColor: theme.surfaceLight }]}>
                <Text style={[styles.repText, { color: theme.primaryLight }]}>
                  Sunnah: {item.recommendedRepetition}x
                </Text>
              </View>
            )}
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

        <Text style={[styles.somaliText, { color: theme.textSecondary }]}>
          {item.somaliMeaning}
        </Text>

        <Text style={[styles.sourceText, { color: theme.textMuted }]}>
          {item.source} • {item.reference}
        </Text>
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
          <Text style={[styles.title, { color: theme.text }]}>DOORO DIKRIGAAGA</Text>
          <Text style={[styles.subtitleAr, { color: theme.gold }]}>اختر ذكرك</Text>
        </View>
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
          placeholder="Raadi dikri (Carabi, Soomaali, xigasho)..."
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Category Filters */}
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

      {/* 40 Dhikr List */}
      <FlatList
        data={filtered}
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
  title: { fontSize: 17, fontWeight: '800', letterSpacing: 0.5 },
  subtitleAr: { fontSize: 15, fontWeight: '700', marginTop: 1 },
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
  listContent: { paddingHorizontal: 18, paddingBottom: 30, gap: 12 },
  card: { padding: 16, borderRadius: 16, borderWidth: 1 },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  orderBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  orderText: { fontSize: 12, fontWeight: '800' },
  repBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  repText: { fontSize: 11, fontWeight: '700' },
  arabicText: {
    fontSize: 26,
    lineHeight: 50,
    textAlign: 'right',
    writingDirection: 'rtl',
    marginBottom: 8,
  },
  somaliText: { fontSize: 13, lineHeight: 19, marginBottom: 6 },
  sourceText: { fontSize: 11 },
});
