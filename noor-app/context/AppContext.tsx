import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeColors, ThemeMode, themes } from '../constants/Theme';
import { SupportedLanguage, TranslationDictionary, translations } from '../constants/Translations';
import { getSetting, setSetting } from '../services/DatabaseService';

interface AppContextType {
  theme: ThemeColors;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: TranslationDictionary;
  isRtl: boolean;
  vibrationEnabled: boolean;
  setVibrationEnabled: (enabled: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  completionSoundEnabled: boolean;
  setCompletionSoundEnabled: (enabled: boolean) => void;
  arabicFontSize: number;
  setArabicFontSize: (size: number) => void;
  showTranslation: boolean;
  setShowTranslation: (show: boolean) => void;
  showTransliteration: boolean;
  setShowTransliteration: (show: boolean) => void;
  keepScreenAwake: boolean;
  setKeepScreenAwake: (enabled: boolean) => void;
  volumeCountEnabled: boolean;
  setVolumeCountEnabled: (enabled: boolean) => void;
  hasCompletedOnboarding: boolean;
  completeOnboarding: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [themeMode, setThemeModeState] = useState<ThemeMode>('emerald');
  const [language, setLanguageState] = useState<SupportedLanguage>('en');
  const [vibrationEnabled, setVibrationEnabledState] = useState(true);
  const [soundEnabled, setSoundEnabledState] = useState(true);
  const [completionSoundEnabled, setCompletionSoundEnabledState] = useState(true);
  const [arabicFontSize, setArabicFontSizeState] = useState(32);
  const [showTranslation, setShowTranslationState] = useState(true);
  const [showTransliteration, setShowTransliterationState] = useState(true);
  const [keepScreenAwake, setKeepScreenAwakeState] = useState(false);
  const [volumeCountEnabled, setVolumeCountEnabledState] = useState(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      const savedTheme = (await getSetting('theme_mode', 'emerald')) as ThemeMode;
      const savedLang = (await getSetting('language', 'en')) as SupportedLanguage;
      const savedVib = await getSetting('vibration', 'true');
      const savedSnd = await getSetting('sound', 'true');
      const savedCompSnd = await getSetting('completion_sound', 'true');
      const savedFont = await getSetting('arabic_font_size', '32');
      const savedTrans = await getSetting('show_translation', 'true');
      const savedTranslit = await getSetting('show_transliteration', 'true');
      const savedKeepAwake = await getSetting('keep_screen_awake', 'false');
      const savedVolCount = await getSetting('volume_count', 'true');
      const savedOnboarding = await getSetting('has_onboarded', 'false');

      setThemeModeState(savedTheme);
      setLanguageState(savedLang);
      setVibrationEnabledState(savedVib === 'true');
      setSoundEnabledState(savedSnd === 'true');
      setCompletionSoundEnabledState(savedCompSnd === 'true');
      setArabicFontSizeState(parseInt(savedFont, 10) || 32);
      setShowTranslationState(savedTrans === 'true');
      setShowTransliterationState(savedTranslit === 'true');
      setKeepScreenAwakeState(savedKeepAwake === 'true');
      setVolumeCountEnabledState(savedVolCount === 'true');
      setHasCompletedOnboarding(savedOnboarding === 'true');
    }
    loadSettings();
  }, []);

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
    setSetting('theme_mode', mode);
  };

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
    setSetting('language', lang);
  };

  const setVibrationEnabled = (enabled: boolean) => {
    setVibrationEnabledState(enabled);
    setSetting('vibration', enabled.toString());
  };

  const setSoundEnabled = (enabled: boolean) => {
    setSoundEnabledState(enabled);
    setSetting('sound', enabled.toString());
  };

  const setCompletionSoundEnabled = (enabled: boolean) => {
    setCompletionSoundEnabledState(enabled);
    setSetting('completion_sound', enabled.toString());
  };

  const setArabicFontSize = (size: number) => {
    setArabicFontSizeState(size);
    setSetting('arabic_font_size', size.toString());
  };

  const setShowTranslation = (show: boolean) => {
    setShowTranslationState(show);
    setSetting('show_translation', show.toString());
  };

  const setShowTransliteration = (show: boolean) => {
    setShowTransliterationState(show);
    setSetting('show_transliteration', show.toString());
  };

  const setKeepScreenAwake = (enabled: boolean) => {
    setKeepScreenAwakeState(enabled);
    setSetting('keep_screen_awake', enabled.toString());
  };

  const setVolumeCountEnabled = (enabled: boolean) => {
    setVolumeCountEnabledState(enabled);
    setSetting('volume_count', enabled.toString());
  };

  const completeOnboarding = () => {
    setHasCompletedOnboarding(true);
    setSetting('has_onboarded', 'true');
  };

  const theme = themes[themeMode] || themes.cosmic;
  const t = translations[language] || translations.en;
  const isRtl = language === 'ar';

  return (
    <AppContext.Provider
      value={{
        theme,
        themeMode,
        setThemeMode,
        language,
        setLanguage,
        t,
        isRtl,
        vibrationEnabled,
        setVibrationEnabled,
        soundEnabled,
        setSoundEnabled,
        completionSoundEnabled,
        setCompletionSoundEnabled,
        arabicFontSize,
        setArabicFontSize,
        showTranslation,
        setShowTranslation,
        showTransliteration,
        setShowTransliteration,
        keepScreenAwake,
        setKeepScreenAwake,
        volumeCountEnabled,
        setVolumeCountEnabled,
        hasCompletedOnboarding,
        completeOnboarding,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
