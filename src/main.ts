import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import axios from "axios";
import VueAxios from "vue-axios";
import "vuetify/styles";
import vuetify from "./plugins/vuetify";
import i18n from "./plugins/i18n";
import api from "@/utils/api";
import { getPublicThemesSiteName } from "@/utils/themeSiteName";

const pinia = createPinia();

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers["Authorization"] = `Bearer ${token}`;
  return config;
});

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      import("@/stores/useAuthStore").then(({ useAuthStore }) => {
        const authStore = useAuthStore();
        authStore.logout();
      });
      router.push("/");
    }
    return Promise.reject(error.response?.data ?? error.message);
  }
);

async function getTheme(): Promise<void> {
  try {
    const siteName = getPublicThemesSiteName();
    const { data } = await api.get("/api/v2/themes/public", {
      params: siteName ? { site_name: siteName } : {},
    });

    const themeData = data.data?.[0];
    if (themeData) {
      const { useThemeStore } = await import("@/stores/themeStore");
      const themeStore = useThemeStore();
      themeStore.setCurrentTheme(themeData);
    }
  } catch (err) {
    console.error("โหลดธีมไม่ได้:", err);
  }
}

const app = createApp(App);

app.use(pinia);      
app.use(router);
app.use(vuetify);
app.use(i18n);
app.use(VueAxios, axios);
app.provide("axios", axios);

async function initLocale(): Promise<void> {
  const { useLocaleStore } = await import("@/stores/useLocaleStore");
  const localeStore = useLocaleStore();
  await localeStore.initLocale();
}

Promise.all([getTheme(), initLocale()]).finally(() => {
  app.mount("#app");
});
