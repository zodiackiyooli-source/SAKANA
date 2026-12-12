import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  ScrollView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { AmbientAtmosphere } from '../components/AmbientAtmosphere';
import { DhikrShareCard } from '../components/DhikrShareCard';
import { DHIKR_DATA, DHIKR_CATEGORIES_INFO, DhikrItem, DhikrCategory } from '../constants/DhikrData';
import { getFavorites, toggleFavorite } from '../services/DatabaseService';
import { triggerHaptic } from '../services/FeedbackService';

export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ category?: string }>();
  const { theme, t, language, vibrationEnabled } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(params.category || 'all');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [detailDhikr, setDetailDhikr] = useState<DhikrItem | null>(null);
  const [showShareCard, setShowShareCard] = useState(false);

  useEffect(() => {
    async function loadFavs() {
      const favList = await getFavorites();
      setFavorites(favList);
    }
    loadFavs();
  }, []);

  const handleToggleFavorite = async (id: string) => {
    if (vibrationEnabled) triggerHaptic('light', true);
    const isNowFav = await toggleFavorite(id);
    if (isNowFav) {
      setFavorites((prev) => [...prev, id]);
    } else {
      setFavorites((prev) => prev.filter((item) => item !== id));
    }
  };

  const handleStartTasbih = (dhikr: DhikrItem) => {
    setDetailDhikr(null);
    if (vibrationEnabled) triggerHaptic('medium', true);
    router.push(`/tasbih?id=${dhikr.id}`);
  };

  const handleStartRoutine = (category: string) => {
    if (vibrationEnabled) triggerHaptic('medium', true);
    router.push(`/routine?category=${category}`);
  };

  const categories = [
    { id: 'all', label: t.allDhikr },
    { id: 'favorites', label: t.favorites },
    ...DHIKR_CATEGORIES_INFO.map((c) => ({
      id: c.id,
      label: language === 'ar' ? c.nameAr : language === 'so' ? c.nameSo : c.nameEn,
    })),
  ];

  const filteredDhikr = DHIKR_DATA.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all'
        ? true
        : selectedCategory === 'favorites'
        ? favorites.includes(item.id)
        : item.category === selectedCategory;

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      item.arabic.includes(q) ||
      item.transliteration.toLowerCase().includes(q) ||
      item.translationEn.toLowerCase().includes(q) ||
      item.translationSo.toLowerCase().includes(q) ||
      item.source.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  // Check if we're viewing a routine-eligible category
  const isMorningCategory = selectedCategory === 'morning';
  const isEveningCategory = selectedCategory === 'evening';

  const renderDhikrItem = ({ item }: { item: DhikrItem }) => {
    const isFav = favorites.includes(item.id);
    const translation = language === 'so' ? item.translationSo : item.translationEn;

    return (
      <View
        style={[styles.dhikrCard, { backgroundColor: theme.cardBackground, borderColor: theme.cardBorder }]}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.targetChip, { backgroundColor: theme.surfaceLight }]}>
            <Text style={[styles.targetChipText, { color: theme.gold }]}>
              {item.defaultTarget}x
            </Text>
          </View>

          <TouchableOpacity
            style={styles.favBtn}
            onPress={() => handleToggleFavorite(item.id)}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Text style={{ fontSize: 20, color: isFav ? theme.gold : theme.textMuted }}>
              {isFav ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.arabicText, { color: theme.textArabic }]}>{item.arabic}</Text>
        <Text style={[styles.translitText, { color: theme.primaryLight }]}>{item.transliteration}</Text>
        <Text style={[styles.transText, { color: theme.textSecondary }]}>{translation}</Text>

        <View style={styles.cardFooter}>
          <Text style={[styles.sourceText, { color: theme.textMuted }]}>{item.source}</Text>
        </View>

        {/* Action Buttons Row */}
        <View style={styles.cardActionsRow}>
          <TouchableOpacity
            style={[styles.detailActionBtn, { borderColor: theme.cardBorder, backgroundColor: theme.surfaceLight }]}
            onPress={() => setDetailDhikr(item)}
            activeOpacity={0.7}
          >
            <Text style={[styles.detailActionBtnText, { color: theme.textSecondary }]}>
              ℹ {t.viewDetails}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.startTasbihActionBtn, { backgroundColor: theme.primary }]}
            onPress={() => handleStartTasbih(item)}
            activeOpacity={0.8}
          >
            <Text style={[styles.startTasbihActionBtnText, { color: theme.background }]}>
              📿 {t.startTasbih}
            </Text>
          </TouchableOpacity>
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
          style={[styles.backBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={[styles.backBtnText, { color: theme.text }]}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: theme.text }]}>{t.allDhikr}</Text>
        <TouchableOpacity
          style={[styles.addCustomHeaderBtn, { backgroundColor: theme.primary }]}
          onPress={() => {
            if (vibrationEnabled) triggerHaptic('light', true);
            router.push('/custom-dhikr');
          }}
          activeOpacity={0.8}
        >
          <Text style={[styles.addCustomHeaderBtnText, { color: theme.background }]}>＋</Text>
        </TouchableOpacity>
      </View>

      {/* Add Your Dhikr Quick Banner */}
      <TouchableOpacity
        style={[styles.customDhikrBanner, { backgroundColor: theme.cardBackground, borderColor: theme.primary }]}
        onPress={() => {
          if (vibrationEnabled) triggerHaptic('light', true);
          router.push('/custom-dhikr');
        }}
        activeOpacity={0.85}
      >
        <Text style={[styles.customDhikrBannerTitle, { color: theme.primary }]}>
          ✨ {t.addYourDhikr}
        </Text>
        <Text style={[styles.customDhikrBannerSub, { color: theme.textSecondary }]}>
          {t.addNewOne} →
        </Text>
      </TouchableOpacity>

      {/* Search Input */}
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
          placeholder={t.searchPlaceholder}
          placeholderTextColor={theme.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Categories Horizontal Scroller */}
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

      {/* Morning / Evening Routine Banner */}
      {(isMorningCategory || isEveningCategory) && (
        <TouchableOpacity
          style={[styles.routineBanner, { backgroundColor: theme.cardBackground, borderColor: theme.gold }]}
          onPress={() => handleStartRoutine(isMorningCategory ? 'morning' : 'evening')}
          activeOpacity={0.85}
        >
          <Text style={[styles.routineBannerText, { color: theme.gold }]}>
            {isMorningCategory ? t.startMorningRoutine : t.startEveningRoutine}
          </Text>
          <Text style={[styles.routineBannerSub, { color: theme.textSecondary }]}>
            Auto-sequence · all dhikr in order
          </Text>
        </TouchableOpacity>
      )}

      {/* Adhkar List */}
      <FlatList
        data={filteredDhikr}
        keyExtractor={(item) => item.id}
        renderItem={renderDhikrItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Individual Dhikr Detail Modal */}
      {detailDhikr && (
        <Modal visible={true} transparent animationType="slide">
          <View style={[styles.modalOverlay, { backgroundColor: theme.overlay }]}>
            <View
              style={[
                styles.detailModalCard,
                {
                  backgroundColor: theme.cardBackground,
                  borderColor: theme.cardBorder,
                  paddingBottom: Math.max(insets.bottom, 24),
                },
              ]}
            >
              <View style={styles.detailModalHeader}>
                <Text style={[styles.detailModalTitle, { color: theme.text }]}>{t.dhikrDetails}</Text>
                <TouchableOpacity onPress={() => { setDetailDhikr(null); setShowShareCard(false); }}>
                  <Text style={[styles.closeModalText, { color: theme.textMuted }]}>✕</Text>
                </TouchableOpacity>
              </View>

              <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 460 }}>
                {!showShareCard ? (
                  <>
                    <Text style={[styles.modalArabicText, { color: theme.textArabic }]}>{detailDhikr.arabic}</Text>
                    
                    <Text style={[styles.modalTranslit, { color: theme.primaryLight }]}>
                      {detailDhikr.transliteration}
                    </Text>

                    <View style={[styles.modalDivider, { backgroundColor: theme.cardBorder }]} />

                    <Text style={[styles.modalSectionLabel, { color: theme.textSecondary }]}>English Translation</Text>
                    <Text style={[styles.modalTranslationText, { color: theme.text }]}>{detailDhikr.translationEn}</Text>

                    <Text style={[styles.modalSectionLabel, { color: theme.textSecondary, marginTop: 10 }]}>Somali Translation</Text>
                    <Text style={[styles.modalTranslationText, { color: theme.text }]}>{detailDhikr.translationSo}</Text>

                    {detailDhikr.rewardEn && (
                      <>
                        <Text style={[styles.modalSectionLabel, { color: theme.gold, marginTop: 10 }]}>Virtue & Reward</Text>
                        <Text style={[styles.modalRewardText, { color: theme.textSecondary }]}>{detailDhikr.rewardEn}</Text>
                      </>
                    )}

                    <View style={[styles.modalDivider, { backgroundColor: theme.cardBorder }]} />

                    <Text style={[styles.modalSourceText, { color: theme.textMuted }]}>
                      {t.source}: {detailDhikr.source}
                    </Text>
                    <Text style={[styles.modalTargetText, { color: theme.gold }]}>
                      {t.recommendedCount}: {detailDhikr.defaultTarget}x
                    </Text>
                  </>
                ) : (
                  <View style={styles.shareCardContainer}>
                    <DhikrShareCard
                      dhikr={detailDhikr}
                      theme={theme}
                      language={language}
                      shareLabel={t.shareCard}
                      onDone={() => setShowShareCard(false)}
                    />
                  </View>
                )}
              </ScrollView>

              {/* Action Buttons */}
              <View style={styles.modalActionsRow}>
                {/* Share toggle */}
                <TouchableOpacity
                  style={[styles.modalShareBtn, { backgroundColor: theme.surfaceLight, borderColor: theme.cardBorder }]}
                  onPress={() => setShowShareCard((prev) => !prev)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.modalShareBtnText, { color: theme.textSecondary }]}>
                    {showShareCard ? '← ' + t.back : '📤 ' + t.shareCard}
                  </Text>
                </TouchableOpacity>

                {!showShareCard && (
                  <TouchableOpacity
                    style={[styles.modalStartBtn, { backgroundColor: theme.primary }]}
                    onPress={() => handleStartTasbih(detailDhikr)}
                  >
                    <Text style={[styles.modalStartBtnText, { color: theme.background }]}>
                      📿 {t.startTasbih} ({detailDhikr.defaultTarget}x)
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
        </Modal>
      )}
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
  addCustomHeaderBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addCustomHeaderBtnText: {
    fontSize: 20,
    fontWeight: '800',
  },
  customDhikrBanner: {
    marginHorizontal: 20,
    marginBottom: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  customDhikrBannerTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  customDhikrBannerSub: {
    fontSize: 12,
    fontWeight: '600',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  searchInput: {
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 14,
  },
  categoriesWrapper: {
    marginBottom: 12,
  },
  categoriesList: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryPillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  routineBanner: {
    marginHorizontal: 20,
    marginBottom: 12,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  routineBannerText: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 2,
  },
  routineBannerSub: {
    fontSize: 11,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 14,
  },
  dhikrCard: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  targetChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  targetChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  favBtn: {
    padding: 4,
  },
  arabicText: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'right',
    lineHeight: 36,
    marginBottom: 6,
  },
  translitText: {
    fontSize: 13,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  transText: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  cardFooter: {
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(255,255,255,0.06)',
    paddingTop: 6,
    marginBottom: 10,
  },
  sourceText: {
    fontSize: 11,
  },
  cardActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  detailActionBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  detailActionBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  startTasbihActionBtn: {
    flex: 1.2,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  startTasbihActionBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  detailModalCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 22,
    borderWidth: 1,
  },
  detailModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  detailModalTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  closeModalText: {
    fontSize: 18,
    fontWeight: '700',
    padding: 4,
  },
  modalArabicText: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'right',
    lineHeight: 40,
    marginBottom: 8,
  },
  modalTranslit: {
    fontSize: 14,
    fontStyle: 'italic',
    marginBottom: 12,
  },
  modalDivider: {
    height: 1,
    marginVertical: 10,
  },
  modalSectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  modalTranslationText: {
    fontSize: 13,
    lineHeight: 19,
  },
  modalRewardText: {
    fontSize: 12,
    lineHeight: 18,
  },
  modalSourceText: {
    fontSize: 11,
    marginTop: 6,
  },
  modalTargetText: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  modalActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  modalShareBtn: {
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalShareBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  modalStartBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  modalStartBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
  shareCardContainer: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});
