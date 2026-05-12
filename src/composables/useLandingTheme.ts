import { computed } from 'vue'
import { useThemeStore } from '@/stores/themeStore'

export function useLandingTheme() {
  const themeStore = useThemeStore()

  // landing_page colors object จาก API
  const landingColors = computed(() => themeStore.current_theme?.theme_colors?.landing_page)
  const theme         = computed(() => themeStore.current_theme)

  // ─── Text ──────────────────────────────────────────────────────
  // text_primary: #2F66E6 — ใช้กับ section tag (Vision/Mission), highlight, mission number bg
  const textPrimaryColor = computed(() => landingColors.value?.text_primary ?? '#2F66E6')

  // text_black: #111827 — headings, card titles
  const textBlackColor = computed(() => landingColors.value?.text_black ?? '#111827')

  // text_detail: #6B7280 — body text, subtitles
  const textDetailColor = computed(() => landingColors.value?.text_detail ?? '#6B7280')

  // ─── Heading / Title ───────────────────────────────────────────
  // primary_v2: #1F4FD6 — หัวข้อใหญ่ "เกี่ยวกับเรา", "ทำไมเราถึงแตกต่าง"
  const headingColor = computed(() => landingColors.value?.primary_v2 ?? '#1F4FD6')

  // ─── Background ────────────────────────────────────────────────
  // bg_primary: #F3F8FF — vision section bg, stepper bg
  const sectionBgColor = computed(() => landingColors.value?.bg_primary ?? '#F3F8FF')

  // theme_bg_primary: #fafafa — page background
  const pageBgColor = computed(() => theme.value?.theme_bg_primary ?? '#fafafa')

  // ─── Gradient (buttons, active elements) ──────────────────────
  // primary_v2_dark: #1F4FD6  → gradient start (ซ้าย)
  // primary_v2_light: #69B7FF → gradient end (ขวา)
  const gradientStartColor = computed(() => landingColors.value?.primary_v2_dark  ?? '#1F4FD6')
  const gradientEndColor   = computed(() => landingColors.value?.primary_v2_light ?? '#69B7FF')

  // ─── Line title ────────────────────────────────────────────────
  // เส้นใต้หัวข้อ — ใช้ primary_v2_light: #69B7FF (ฟ้าอ่อน ตรงกับรูป)
  const lineTitleColor = computed(() => landingColors.value?.primary_v2_light ?? '#69B709')

  // ─── Button ────────────────────────────────────────────────────
  // Hero btn "ลงประกาศงานฟรี" — รูปเป็นสีน้ำเงิน ใช้ default_button_primary: #2F66E6
  // (ไม่ใช้ secondary_color: #A73B24 ซึ่งเป็นสีแดง)
  const primaryButtonColor = computed(
    () => landingColors.value?.default_button_primary ?? '#2F66E6'
  )

  // ─── Active tab / chip ─────────────────────────────────────────
  // defualt_active_tab: #DDEBFF — stepper active bg, tab active bg
  const activeTabColor = computed(() => landingColors.value?.defualt_active_tab ?? '#DDEBFF')

  // default_chip_primary: #7AC943 — chip สีเขียว
  const chipPrimaryColor = computed(() => landingColors.value?.default_chip_primary ?? '#7AC943')

  // ─── Banner ────────────────────────────────────────────────────
  // ดึง banner.file_url จาก API ก่อน fallback ไป local asset
  const bannerUrl = computed(() => {
    const apiUrl = theme.value?.banner?.file_url
    if (apiUrl) return apiUrl
    return new URL('../assets/Landing/landigpage-bg 1_0.png', import.meta.url).href
  })

  // ─── Page CSS vars ─────────────────────────────────────────────
  const pageStyle = computed(() => ({
    backgroundColor: pageBgColor.value,
    // inject ทุก color เป็น CSS variable ให้ child components ใช้ได้
    '--landing-title-color':    headingColor.value,
    '--landing-text-black':     textBlackColor.value,
    '--landing-text-detail':    textDetailColor.value,
    '--landing-text-primary':   textPrimaryColor.value,
    '--landing-section-bg':     sectionBgColor.value,
    '--landing-line-color':     lineTitleColor.value,
    '--landing-gradient-start': gradientStartColor.value,
    '--landing-gradient-end':   gradientEndColor.value,
    '--landing-active-tab':     activeTabColor.value,
    '--landing-chip-primary':   chipPrimaryColor.value,
    '--landing-step-inactive':  `${textPrimaryColor.value}66`,
  }))

  return {
    textPrimaryColor,
    textBlackColor,
    textDetailColor,
    headingColor,
    sectionBgColor,
    pageBgColor,
    gradientStartColor,
    gradientEndColor,
    lineTitleColor,
    primaryButtonColor,
    activeTabColor,
    chipPrimaryColor,
    bannerUrl,
    pageStyle,
  }
}