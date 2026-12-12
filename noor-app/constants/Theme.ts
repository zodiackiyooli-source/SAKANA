export type ThemeMode = 'cosmic' | 'emerald' | 'serenity' | 'amoled';

export interface ThemeColors {
  mode: ThemeMode;
  name: string;
  nameAr: string;
  nameSo: string;

  // Backgrounds
  background: string;
  backgroundSecondary: string;
  cardBackground: string;
  cardBorder: string;
  surfaceLight: string;

  // Accents & Highlights
  primary: string;
  primaryLight: string;
  primaryDark: string;
  accent: string;
  accentGlow: string;
  gold: string;

  // Text Colors
  text: string;
  textSecondary: string;
  textMuted: string;
  textArabic: string;

  // Beads & Visuals
  beadColor: string;
  beadActiveColor: string;
  beadBorder: string;
  beadGlow: string;
  counterTrack: string;
  counterProgress: string;

  // Status & Utility
  success: string;
  danger: string;
  overlay: string;
}

export const themes: Record<ThemeMode, ThemeColors> = {
  emerald: {
    mode: 'emerald',
    name: 'Emerald Sanctuary',
    nameAr: 'زمردي فاخر',
    nameSo: 'Emerald',
    background: '#041812',
    backgroundSecondary: '#072219',
    cardBackground: '#0A2B20',
    cardBorder: 'rgba(212, 175, 55, 0.22)',
    surfaceLight: 'rgba(250, 246, 238, 0.05)',
    primary: '#D4AF37',
    primaryLight: '#E8CC6E',
    primaryDark: '#A88620',
    accent: '#2DD4BF',
    accentGlow: 'rgba(212, 175, 55, 0.25)',
    gold: '#D4AF37',
    text: '#FAF6EE',
    textSecondary: '#B8C9C2',
    textMuted: '#738C82',
    textArabic: '#FFFDF7',
    beadColor: '#0D3528',
    beadActiveColor: '#D4AF37',
    beadBorder: '#164A39',
    beadGlow: 'rgba(212, 175, 55, 0.45)',
    counterTrack: 'rgba(212, 175, 55, 0.14)',
    counterProgress: '#D4AF37',
    success: '#34D399',
    danger: '#F87171',
    overlay: 'rgba(4, 24, 18, 0.90)',
  },
  cosmic: {
    mode: 'cosmic',
    name: 'Midnight',
    nameAr: 'ليلي هادئ',
    nameSo: 'Midnight',
    background: '#060913',
    backgroundSecondary: '#0B1021',
    cardBackground: '#10182E',
    cardBorder: 'rgba(226, 185, 82, 0.20)',
    surfaceLight: 'rgba(247, 244, 235, 0.05)',
    primary: '#E2B952',
    primaryLight: '#F2D485',
    primaryDark: '#B89130',
    accent: '#94A3B8',
    accentGlow: 'rgba(226, 185, 82, 0.25)',
    gold: '#E2B952',
    text: '#F7F4EB',
    textSecondary: '#A8B3C7',
    textMuted: '#64748B',
    textArabic: '#FFFFFF',
    beadColor: '#16203B',
    beadActiveColor: '#E2B952',
    beadBorder: '#243258',
    beadGlow: 'rgba(226, 185, 82, 0.4)',
    counterTrack: 'rgba(226, 185, 82, 0.14)',
    counterProgress: '#E2B952',
    success: '#34D399',
    danger: '#F87171',
    overlay: 'rgba(6, 9, 19, 0.90)',
  },
  serenity: {
    mode: 'serenity',
    name: 'Warm Ivory',
    nameAr: 'عاجي دافئ',
    nameSo: 'Ivory',
    background: '#F7F3EB',
    backgroundSecondary: '#EFE9DC',
    cardBackground: '#FFFFFF',
    cardBorder: 'rgba(184, 134, 11, 0.20)',
    surfaceLight: 'rgba(17, 42, 34, 0.05)',
    primary: '#144535',
    primaryLight: '#236952',
    primaryDark: '#0C2B21',
    accent: '#B8860B',
    accentGlow: 'rgba(20, 69, 53, 0.18)',
    gold: '#B8860B',
    text: '#112A22',
    textSecondary: '#4A635B',
    textMuted: '#7B9189',
    textArabic: '#0B1F19',
    beadColor: '#E5DEC9',
    beadActiveColor: '#144535',
    beadBorder: '#D4CCB4',
    beadGlow: 'rgba(20, 69, 53, 0.30)',
    counterTrack: 'rgba(20, 69, 53, 0.12)',
    counterProgress: '#144535',
    success: '#15803D',
    danger: '#DC2626',
    overlay: 'rgba(17, 42, 34, 0.65)',
  },
  amoled: {
    mode: 'amoled',
    name: 'AMOLED Black',
    nameAr: 'أسود نقي',
    nameSo: 'AMOLED',
    background: '#000000',
    backgroundSecondary: '#080808',
    cardBackground: '#101010',
    cardBorder: 'rgba(212, 175, 55, 0.18)',
    surfaceLight: 'rgba(255, 255, 255, 0.05)',
    primary: '#D4AF37',
    primaryLight: '#E8CC6E',
    primaryDark: '#A88620',
    accent: '#FBBF24',
    accentGlow: 'rgba(212, 175, 55, 0.22)',
    gold: '#D4AF37',
    text: '#FAF6EE',
    textSecondary: '#A1A1AA',
    textMuted: '#52525B',
    textArabic: '#FFFFFF',
    beadColor: '#181818',
    beadActiveColor: '#D4AF37',
    beadBorder: '#262626',
    beadGlow: 'rgba(212, 175, 55, 0.35)',
    counterTrack: 'rgba(212, 175, 55, 0.12)',
    counterProgress: '#D4AF37',
    success: '#34D399',
    danger: '#F87171',
    overlay: 'rgba(0, 0, 0, 0.92)',
  },
};
