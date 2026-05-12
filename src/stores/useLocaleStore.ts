import { defineStore } from "pinia";
import api from "@/utils/api";
import { computed, ref } from "vue";
import i18n, { DEFAULT_LOCALE, SUPPORTED_LOCALES, type SupportedLocale } from "@/plugins/i18n";

type TranslationValue = Record<SupportedLocale, string>;
type NamespaceTranslations = Record<string, TranslationValue>;
type TranslationApiData = Record<string, NamespaceTranslations>;

interface TranslationApiResponse {
  success: boolean;
  code: number;
  data: TranslationApiData;
  cached?: boolean;
}

const TRANSLATION_CACHE_KEY = "translation_payload_cache_v1";
const LOCALE_CACHE_KEY = "translation_locale";
const TRANSLATION_CACHE_TTL = 1000 * 60 * 60 * 2;

function isSupportedLocale(locale: string | null): locale is SupportedLocale {
  return !!locale && SUPPORTED_LOCALES.includes(locale as SupportedLocale);
}

function transformMessagesByLocale(data: TranslationApiData): Record<SupportedLocale, Record<string, Record<string, string>>> {
  const result: Record<SupportedLocale, Record<string, Record<string, string>>> = {
    th: {},
    en: {},
    zh: {},
  };

  Object.entries(data || {}).forEach(([namespace, translations]) => {
    result.th[namespace] = {};
    result.en[namespace] = {};
    result.zh[namespace] = {};

    Object.entries(translations || {}).forEach(([key, value]) => {
      result.th[namespace][key] = value?.th ?? key;
      result.en[namespace][key] = value?.en ?? value?.th ?? key;
      result.zh[namespace][key] = value?.zh ?? value?.en ?? value?.th ?? key;
    });
  });

  return result;
}

function readCachedPayload(): TranslationApiData | null {
  const raw = localStorage.getItem(TRANSLATION_CACHE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as { expiresAt: number; data: TranslationApiData };
    if (parsed.expiresAt < Date.now()) {
      localStorage.removeItem(TRANSLATION_CACHE_KEY);
      return null;
    }
    return parsed.data;
  } catch {
    localStorage.removeItem(TRANSLATION_CACHE_KEY);
    return null;
  }
}

function writeCachedPayload(data: TranslationApiData): void {
  localStorage.setItem(
    TRANSLATION_CACHE_KEY,
    JSON.stringify({
      expiresAt: Date.now() + TRANSLATION_CACHE_TTL,
      data,
    })
  );
}

export const useLocaleStore = defineStore("locale", () => {
  const currentLocale = ref<SupportedLocale>(DEFAULT_LOCALE);
  const loading = ref(false);
  const loaded = ref(false);

  const availableLocales = computed(() => [
    { code: "th" as SupportedLocale, label: "ไทย" },
    { code: "en" as SupportedLocale, label: "EN" },
    { code: "zh" as SupportedLocale, label: "中文" },
  ]);

  function applyTranslations(data: TranslationApiData): void {
    const transformed = transformMessagesByLocale(data);
    SUPPORTED_LOCALES.forEach((locale) => {
      i18n.global.setLocaleMessage(locale, transformed[locale]);
    });
  }

  async function fetchTranslations(force = false): Promise<void> {
    if (loading.value) return;

    const cached = !force ? readCachedPayload() : null;
    if (cached) {
      applyTranslations(cached);
      loaded.value = true;
      return;
    }

    try {
      loading.value = true;
      const response = await api.get<TranslationApiResponse>("/api/v1/translation", {
        headers: {
          "X-Skip-Auth": true,
        },
      });

      const payload = response.data?.data ?? {};
      writeCachedPayload(payload);
      applyTranslations(payload);
      loaded.value = true;
    } catch (error) {
      console.error("โหลด translation ไม่สำเร็จ", error);
    } finally {
      loading.value = false;
    }
  }

  async function initLocale(): Promise<void> {
    const savedLocale = localStorage.getItem(LOCALE_CACHE_KEY);
    currentLocale.value = isSupportedLocale(savedLocale) ? savedLocale : DEFAULT_LOCALE;
    i18n.global.locale.value = currentLocale.value;
    await fetchTranslations();
  }

  async function setLocale(locale: SupportedLocale): Promise<void> {
    if (!SUPPORTED_LOCALES.includes(locale)) return;
    currentLocale.value = locale;
    i18n.global.locale.value = locale;
    localStorage.setItem(LOCALE_CACHE_KEY, locale);

    if (!loaded.value) {
      await fetchTranslations();
    }
  }

  async function refreshTranslations(): Promise<void> {
    await fetchTranslations(true);
  }

  return {
    availableLocales,
    currentLocale,
    fetchTranslations,
    initLocale,
    loaded,
    refreshTranslations,
    setLocale,
  };
});
