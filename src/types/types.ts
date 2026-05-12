export interface LandingPageColors {
  primary:                string
  primary_v2:             string
  primary_dark:           string
  primary_light:          string
  primary_v2_dark:        string
  primary_v2_light:       string
  text_primary:           string
  text_black:             string
  text_detail:            string
  bg_primary:             string
  bg_primary_v2:          string
  bg_primary_register:    string
  bg_text_register:       string
  default_button_primary: string
  default_background:     string
  default_background_v2:  string
  default_chip_primary:   string
  defualt_active_tab:     string  // typo is intentional — matches API
}

export interface ThemeColors {
  landing_page?: LandingPageColors
  [key: string]: unknown           // allows future sections
}
export interface FileObject {
  file_url?: string;
  file_name?: string;
  file_path?: string;
}

export interface FooterData {
  organization: string;
  coporation: string;
  address: string;
  email: string;
  phone: string;
  copy_right: string;
  description: string;
  meta_title?: string;
  file_path_no_image?: string;
  file_url_no_image?: string;
}
export interface LandingPageItem {
  id: number;
  component: string;
  theme_allowed: string[];
  type: "section" | "dialog" | "banner";
  enabled: boolean;
}

export interface HotCompanyItem {
  id: number;
  tab: string;
  theme_allowed: string[];
  icon: Partial<FileObject>;
  enabled: boolean;
}

export interface LoginChannel {
  id: number;
  type: string;
  enabled: boolean;
}

export interface TypeWork {
  id: number;
  name: string;
  enabled: boolean;
}

export interface UrgentWork {
  enabled: boolean;
  theme_allowed: string[];
  type_work: TypeWork[];
}

export interface FilterItem {
  id: number;
  name: string;
  enabled: boolean;
}

export interface FilterAdvSearch {
  enabled: boolean;
  filter: FilterItem[];
}

export interface ThemeForm {
  site_name: string;
  description: string;
  domain: string;
  font_family: string;
  font_color: string;
  theme_color: string;
  theme_primary: string;
  theme_primary_dark: string;
  theme_primary_light: string;
  theme_bg_primary: string;
  theme_bg_primary_dark: string;
  secondary_color: string;
  background_color: string;
  theme_colors: ThemeColors 
  footer_data: FooterData;
  landing_page_order: LandingPageItem[];
  hot_company_order: HotCompanyItem[];
  login_channels: LoginChannel[];
  login_position: string;
  bookmark_enabled: boolean;
  urgent_work: UrgentWork;
  filter_adv_search: FilterAdvSearch;
  filter_adv_search_dialog: FilterAdvSearch;
}

export interface PreviewData {
  // สีจาก theme_colors (ก่อน) → fallback top-level
  primaryColor:       string;
  primaryDarkColor:   string;
  primaryLightColor:  string;
  bgPrimaryColor:     string;
  bgPrimaryDarkColor: string;
  secondaryColor:     string;
  secondaryLightColor:string;
  bgSecondaryColor:   string;
  // top-level only
  bgColor:   string;
  fontColor: string;
  // site info
  siteName:    string;
  domain:      string;
  description: string;
  // layout
  filterChips: string[];
  enabledLP:   LandingPageItem[];
  hotTabs:     string[];
  urgentTabs:  string[];
  // footer
  footerOrg:         string;
  footerAddress:     string;
  footerEmail:       string;
  footerPhone:       string;
  footerDescription: string;
  footerCopyright:   string;
}

export interface ThemeItem extends Partial<ThemeForm> {
  id:               number | string
  site_name:        string
  is_deleted:       number
  created_date?:    string
  updated_date?:    string
  created_by?:      string
  updated_by?:      string
  deleted_date?:    string | null
  deleted_by?:      string | null
  banner?:          FileObject
  logo?:            FileObject
  footer_logo?:     FileObject
  icon?:            FileObject
  login_background?:    FileObject
  register_background?: FileObject
  background_image?:    FileObject | null  
  no_image_company?:    FileObject
  no_image_job?:        FileObject
}

// ─── Default form value ───────────────────────────────────────────
export const DEFAULT_FORM: ThemeForm = {
  site_name: "",
  description: "",
  domain: "",
  font_family: "Arial, sans-serif",
  font_color: "#000000",
  theme_color: "#3498db",
  theme_primary: "#03BAA6",
  theme_primary_dark: "#23BBE6",
  theme_primary_light: "#46B88D",
  theme_bg_primary: "#f6fdfc",
  theme_bg_primary_dark: "#E0F0F6",
  secondary_color: "#A73B24",
  background_color: "#ecf0f1",
  theme_colors: {},
  footer_data: {
    organization: "",
    coporation: "",
    address: "",
    email: "",
    phone: "",
    copy_right: "",
    description: "",
  },
  landing_page_order: [
    {
      id: 1,
      component: "JobMatchingComponent",
      theme_allowed: ["KKU", "SUT"],
      type: "section",
      enabled: true,
    },
    {
      id: 2,
      component: "HotCompanyComponent",
      theme_allowed: ["ALL"],
      type: "section",
      enabled: true,
    },
    {
      id: 3,
      component: "BannerAds",
      theme_allowed: ["DEFAULT"],
      type: "section",
      enabled: true,
    },
    {
      id: 4,
      component: "DialogConsent",
      theme_allowed: ["WLC", "KKU"],
      type: "dialog",
      enabled: true,
    },
  ],
  hot_company_order: [
    {
      id: 1,
      tab: "องค์กรที่ลงงานล่าสุด",
      theme_allowed: ["ALL"],
      icon: {},
      enabled: true,
    },
    {
      id: 2,
      tab: "องค์กรที่ถูกค้นหามากที่สุด",
      theme_allowed: ["ALL"],
      icon: {},
      enabled: true,
    },
  ],
  login_channels: [
    { id: 1, type: "USERNAME", enabled: false },
    { id: 2, type: "ID_CARD", enabled: false },
    { id: 3, type: "UNIVERSITY", enabled: false },
  ],
  login_position: "center",
  bookmark_enabled: true,
  urgent_work: {
    enabled: true,
    theme_allowed: ["KKU"],
    type_work: [
      { id: 1, name: "งานพาร์ทไทม์", enabled: true },
      { id: 2, name: "งานประจำ", enabled: true },
      { id: 3, name: "นักศึกษาฝึกงาน", enabled: true },
    ],
  },
  filter_adv_search: {
    enabled: true,
    filter: [
      { id: 1, name: "ลักษณะองค์กร", enabled: true },
      { id: 2, name: "ประเภทงาน", enabled: true },
      { id: 3, name: "จังหวัด", enabled: true },
    ],
  },
  filter_adv_search_dialog: {
    enabled: true,
    filter: [
      { id: 1, name: "รูปแบบการจ้างงาน", enabled: true },
      { id: 2, name: "ระดับตำแหน่ง", enabled: true },
      { id: 3, name: "ระดับการศึกษา", enabled: true },
      { id: 4, name: "ค่าตอบแทน", enabled: true },
      { id: 5, name: "หมวดหมู่ธุรกิจ", enabled: true },
    ],
  },
};

// ─── Helper ───────────────────────────────────────────────────────
export function buildPreview(f: ThemeForm): PreviewData {
  const safeArr = <T>(v: T[] | undefined): T[] => (Array.isArray(v) ? v : []);
  const tc = (f.theme_colors ?? {}) as Record<string, string>;
  const c = (key: string, fallback: string) => tc[key] || fallback;

  return {
    primaryColor:       c("theme_primary",           f.theme_primary       || "#03BAA6"),
    primaryDarkColor:   c("theme_primary_dark",       f.theme_primary_dark  || "#23BBE6"),
    primaryLightColor:  c("theme_primary_light",      f.theme_primary_light || "#46B88D"),
    bgPrimaryColor:     c("theme_bg_primary",         f.theme_bg_primary    || "#f6fdfc"),
    bgPrimaryDarkColor: c("theme_bg_primary_dark",    f.theme_bg_primary_dark || "#E0F0F6"),
    secondaryColor:     c("theme_secondary",          f.secondary_color     || "#23BBE6"),
    secondaryLightColor:c("theme_secondary_light",    ""),
    bgSecondaryColor:   c("theme_bg_secondary",       ""),
    bgColor:            f.background_color || "#f5f5f5",
    fontColor:          f.font_color       || "#000000",
    siteName:           f.site_name        || "Site Name",
    domain:             f.domain           || "example.com",
    description:        f.description,
    filterChips: f.filter_adv_search.enabled
      ? safeArr(f.filter_adv_search.filter).filter((x) => x.enabled).map((x) => x.name)
      : [],
    enabledLP:  safeArr(f.landing_page_order).filter((i) => i.enabled),
    hotTabs:    safeArr(f.hot_company_order).filter((i) => i.enabled).map((i) => i.tab),
    urgentTabs: f.urgent_work.enabled
      ? safeArr(f.urgent_work.type_work).filter((i) => i.enabled).map((i) => i.name)
      : [],
    footerOrg:         f.footer_data?.organization || "Organization",
    footerAddress:     f.footer_data?.address      || "",
    footerEmail:       f.footer_data?.email        || "",
    footerPhone:       f.footer_data?.phone        || "",
    footerDescription: f.footer_data?.description  || "",
    footerCopyright:   f.footer_data?.copy_right   || "© Copyright 2024. All rights reserved.",
  };
}
