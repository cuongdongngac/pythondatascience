import { ref } from 'vue';

export type FigLang = 'en' | 'vi';

const STORAGE_KEY = 'bilingual-book-fig-lang';

const figLang = ref<FigLang>('en');
let initialized = false;

export function useFigLang() {
  if (!initialized && typeof window !== 'undefined') {
    initialized = true;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'vi') {
      figLang.value = saved;
    }
  }

  function setFigLang(lang: FigLang) {
    figLang.value = lang;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang);
    }
  }

  function toggleFigLang() {
    setFigLang(figLang.value === 'en' ? 'vi' : 'en');
  }

  return {
    figLang,
    setFigLang,
    toggleFigLang,
  };
}
