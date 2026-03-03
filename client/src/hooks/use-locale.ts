import { create } from 'zustand';

type Locale = 'en' | 'zh';

interface LocaleState {
  locale: Locale;
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
}

export const useLocale = create<LocaleState>((set) => ({
  locale: 'en',
  toggleLocale: () => set((state) => ({ locale: state.locale === 'en' ? 'zh' : 'en' })),
  setLocale: (locale) => set({ locale }),
}));

// Helper for convenient text selection
export function useTranslation() {
  const { locale } = useLocale();
  
  return function t(en: string, zh: string) {
    return locale === 'en' ? en : zh;
  };
}
