import { defineStore } from "pinia";
import { ref } from "vue";
import type { ThemeItem } from "@/types/types";
import api from "@/utils/api";


export interface ThemesPublicQuery {
  site_name?: string;
  pri?: string | number;
  domain?: string;
}


export interface BannerFile {
  file_name: string;
  file_path: string;
  file_url: string;
}

export interface BannerAdItem {
  biz_id: string | null;
  site_name: string;
  description: string;
  url: string;
  has_sso: number;
  sso_params: string | null;
  banner_pc: BannerFile;
  banner_mobile: BannerFile;
}

export const useThemeStore = defineStore("theme", () => {
  const themes_list = ref<ThemeItem[]>([]);
  const current_theme = ref<ThemeItem | null>(null);
  const alert = ref<{ message_status: string; color: string } | null>(null);
  const banner_ads = ref<BannerAdItem[]>([]); 
  const selected_site_name = ref<string>(""); 

  async function getThemesList(query?: ThemesPublicQuery): Promise<void> {
    const params: Record<string, string | number> = {};

    if (query?.site_name) params.site_name = query.site_name;
    if (query?.pri !== undefined && query.pri !== "") params.pri = query.pri;
    if (query?.domain) params.domain = query.domain;

    const res = await api.get("/api/v2/themes/public", { params });
    themes_list.value = res.data?.data ?? [];
  }


  // เพิ่ม function สำหรับดึงข้อมูล banner ads
  async function getBannerAds(siteName?: string): Promise<void> {
    const params = siteName ? { site_name: siteName } : {};
    const res = await api.get("/api/v1/banner_ads/", { params });
    banner_ads.value = res.data?.data ?? [];
  }

  function setCurrentTheme(theme: ThemeItem): void {
    current_theme.value = theme;
  }

  function onAlerting(payload: {
    message_status: string;
    color: string;
  }): void {
    alert.value = payload;
  }

  return {
    themes_list,
    current_theme,
    alert,
    banner_ads,
    selected_site_name,
    getThemesList,
    getBannerAds, 
    setCurrentTheme,
    onAlerting,
  };
});
