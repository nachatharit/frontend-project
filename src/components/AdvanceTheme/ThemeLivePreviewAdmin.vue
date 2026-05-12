<template>
  <div class="preview-sticky">
    <div class="preview-label">
      <v-icon size="x-small" color="grey" class="mr-1">mdi-eye-outline</v-icon>
      <span>{{ t("common.preview") }}</span>
      <v-chip
        size="x-small"
        color="blue-lighten-4"
        style="color: #1565c0"
        class="ml-2"
      >
        ADMIN
      </v-chip>
    </div>

    <div class="mock-browser" :style="{ background: preview.bgColor || '#f5f5f5' }">
      <div class="browser-chrome">
        <div class="browser-dots"><span /><span /><span /></div>
        <div class="browser-url">
          <v-icon size="x-small" color="grey">mdi-lock</v-icon>
          <span>{{ preview.domain || "example.com" }}</span>
        </div>
      </div>

      <div class="phone-preview-shell">
        <div class="phone-device" :style="{ background: preview.bgColor || '#ffffff' }">
        <div class="phone-statusbar">
          <span>9:41</span>
          <div class="phone-status-icons">
            <v-icon size="10">mdi-signal</v-icon>
            <v-icon size="10">mdi-wifi</v-icon>
            <v-icon size="10">mdi-battery</v-icon>
          </div>
        </div>

        <div class="mobile-navbar">
          <div class="mobile-brand">
            <div class="mobile-logo-box">
              <v-img
                v-if="getImg('logo')"
                :src="getImg('logo')!"
                contain
                height="22"
                width="34"
              />
              <v-icon v-else size="16" :color="preview.primaryColor">mdi-image</v-icon>
            </div>
            <span class="mobile-brand-name">{{ preview.siteName || "WORK LIFE CYCLE" }}</span>
          </div>
          <button class="menu-trigger" type="button" aria-label="Open menu">
            <v-icon size="18" color="#7c8798">mdi-menu</v-icon>
          </button>
        </div>

        <div class="mobile-hero" :style="{ background: heroBackground }">
          <div class="hero-overlay"></div>
          <div class="hero-inner">
            <div class="hero-copy">
              <h3 class="hero-title">
                {{ t("landingHero.titleLead") }}<span :style="{ color: preview.primaryDarkColor }">{{ t("landingHero.titleAccent") }}</span>
              </h3>
              <p class="hero-subtitle">
                {{ t("landingHero.subtitle") }}
              </p>
              <div class="hero-cta" :style="{ background: preview.primaryDarkColor }">
                {{ t("landingHero.ctaPostFree") }}
                <v-icon size="12" color="white">mdi-arrow-right-circle</v-icon>
              </div>
            </div>
            <div class="hero-art">
              <v-img
                v-if="heroBannerUrl"
                :src="heroBannerUrl"
                cover
                class="hero-banner"
              />
              <div v-else class="hero-illustration">
                <v-icon size="38" :color="preview.primaryDarkColor">mdi-account-search</v-icon>
              </div>
            </div>
          </div>
        </div>

        <section class="promo-section section-card">
          <h2 class="promo-title">
            <span :style="{ color: preview.primaryColor }">WORK LIFE</span>
            <span :style="{ color: preview.primaryDarkColor }"> CYCLE</span>
          </h2>
          <p class="promo-subtitle">
            {{ t("footer.descriptionFallback") }}
          </p>
          <div class="promo-visual">
            <v-img
              v-if="getImg('banner')"
              :src="getImg('banner')!"
              height="110"
              contain
            />
            <div v-else class="promo-placeholder">
              <v-icon size="46" :color="preview.primaryDarkColor">mdi-briefcase-search</v-icon>
            </div>
          </div>
          <div class="promo-benefit-title" :style="{ color: preview.primaryColor }">
            {{ t("footer.forCompany") }}
          </div>
          <div class="promo-benefits">
            <div v-for="benefit in promoBenefits" :key="benefit" class="promo-benefit">
              <v-icon size="14" :color="preview.primaryColor">mdi-check-circle</v-icon>
              <span>{{ benefit }}</span>
            </div>
          </div>
        </section>

        <section class="section-block">
          <div class="section-heading">{{ t("landingAbout.sectionTitle") }}</div>
          <div class="heading-underline" :style="{ background: preview.primaryColor }"></div>

          <article v-for="item in aboutSections" :key="item.title" class="about-card">
            <div class="about-illustration">
              <v-icon size="56" :color="item.color">mdi-account-group-outline</v-icon>
            </div>
            <div class="about-title">{{ item.title }}</div>
            <p class="about-text">{{ item.text }}</p>
          </article>
        </section>

        <section class="section-block">
          <div class="section-heading">{{ t("landingWhyDifferent.sectionTitle") }}</div>
          <div class="heading-underline" :style="{ background: preview.primaryColor }"></div>

          <div class="feature-stack">
            <article v-for="feature in features" :key="feature.label" class="feature-card">
              <div class="feature-visual">
                <v-icon size="42" :color="preview.primaryDarkColor">{{ feature.icon }}</v-icon>
              </div>
              <div class="feature-label">{{ feature.label }}</div>
              <p class="feature-text">{{ feature.desc }}</p>
            </article>
          </div>
        </section>

        <section class="steps-section">
          <div class="steps-grid">
            <div class="steps-list">
              <div
                v-for="(step, index) in mobileSteps"
                :key="step.title"
                class="step-item"
              >
                <div
                  class="step-number"
                  :class="{ 'step-number--active': index === 1 }"
                  :style="index === 1 ? { background: preview.primaryDarkColor } : {}"
                >
                  {{ index + 1 }}
                </div>
                <div class="step-copy">
                  <div class="step-title">{{ step.title }}</div>
                  <div class="step-text">{{ step.text }}</div>
                </div>
              </div>
            </div>
            <div class="steps-visual-ring">
              <div class="steps-visual-ring-inner">
                <v-img
                  v-if="mobileBannerUrl"
                  :src="mobileBannerUrl"
                  cover
                  class="steps-photo"
                />
                <div v-else class="steps-photo-placeholder">
                  <v-icon size="54" :color="preview.primaryDarkColor">mdi-laptop-account</v-icon>
                </div>
              </div>
            </div>
          </div>
          <div class="steps-dots">
            <span
              v-for="dot in 4"
              :key="dot"
              class="steps-dot"
              :style="dot === 2 ? { background: preview.primaryDarkColor } : {}"
            />
          </div>
        </section>

        <section class="clients-section">
          <div class="clients-title">{{ t("landingClients.sectionTitle") }}</div>
          <div class="heading-underline heading-underline--center" :style="{ background: preview.primaryColor }"></div>
          <div class="clients-row">
            <div
              v-for="client in clients"
              :key="client"
              class="client-logo"
              :style="{ color: preview.primaryDarkColor }"
            >
              {{ client }}
            </div>
          </div>
        </section>

        <section v-if="showBannerAds" class="ads-section">
          <v-img
            :src="mobileBannerUrl!"
            height="86"
            cover
            class="ads-banner"
          />
        </section>

        <footer class="mobile-footer">
          <div class="mobile-footer-top">
            <div class="mobile-footer-brand">
              <div class="mobile-footer-logo">
                <v-img
                  v-if="getImg('footer_logo')"
                  :src="getImg('footer_logo')!"
                  contain
                  height="28"
                  width="60"
                />
                <v-icon v-else size="16" color="white">mdi-image</v-icon>
              </div>
              <div class="mobile-footer-contact">
                <div class="mobile-footer-contact-row">{{ t("dialogLogin.mobileLabel") }} : {{ preview.footerPhone || "02 257 7000" }}</div>
                <div class="mobile-footer-contact-row">{{ preview.footerEmail || "oneinnovative@inet.co.th" }}</div>
              </div>
            </div>
            <div class="mobile-footer-org">
              {{ preview.footerOrg || "One Innovative Company Limited.," }}
            </div>
            <div class="mobile-footer-address">
              {{ preview.footerAddress || "1768 อาคารไทยซัมมิท ทาวเวอร์ ชั้น 16 ถนนเพชรบุรีตัดใหม่ แขวงบางกะปิ เขตห้วยขวาง กรุงเทพมหานคร 10310" }}
            </div>
          </div>
          <div class="mobile-footer-note">
            {{
              preview.footerDescription ||
              "WORK LIFE CYCLE มีเพียงเว็บเดียวเท่านั้น ไม่มีเว็บเครือข่าย โปรดระวังผู้แอบอ้าง"
            }}
          </div>
          <div class="mobile-footer-copy">
            {{ preview.footerCopyright || "© Copyright 2023 One Innovative by Internet Thailand Public Company Limited." }}
          </div>
        </footer>
      </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useThemeStore } from "@/stores/themeStore";
import type { PreviewData } from "@/types/types";

interface Props {
  preview: PreviewData;
  filePreviews?: Record<string, string>;
  existingFiles?: Record<string, string>;
}

const props = withDefaults(defineProps<Props>(), {
  filePreviews: () => ({}),
  existingFiles: () => ({}),
});

const themeStore = useThemeStore();
const { t } = useI18n();

function getImg(key: string): string | null {
  return props.filePreviews[key] ?? props.existingFiles[key] ?? null;
}

const mobileBannerUrl = computed(() => {
  const banner = themeStore.banner_ads[0];
  return banner?.banner_mobile?.file_url ?? banner?.banner_pc?.file_url ?? null;
});

const heroBannerUrl = computed(() => mobileBannerUrl.value ?? getImg("banner"));

const heroBackground = computed(
  () =>
    `linear-gradient(180deg, ${props.preview.bgPrimaryColor || "#eef7ff"} 0%, #ffffff 100%)`
);

const showBannerAds = computed(() =>
  props.preview.enabledLP?.some((item) => item.component === "BannerAds")
);

const aboutSections = computed(() => [
  {
    title: t("landingAbout.aboutTitle"),
    text: props.preview.description || t("landingAbout.aboutBody"),
    color: props.preview.primaryColor,
  },
  {
    title: t("landingAbout.visionTitle"),
    text: t("landingAbout.visionBody"),
    color: props.preview.primaryDarkColor,
  },
  {
    title: t("landingAbout.missionTitle"),
    text: t("landingAbout.mission1"),
    color: props.preview.secondaryColor,
  },
]);

const promoBenefits = computed(() => [
  t("landingWhyDifferent.decheckBody"),
  t("landingWhyDifferent.aiBody"),
  t("landingWhyDifferent.digitalInfoBody"),
]);

const features = computed(() => [
  {
    icon: "mdi-shield-check-outline",
    label: t("landingWhyDifferent.decheckTitle"),
    desc: t("landingWhyDifferent.decheckBody"),
  },
  {
    icon: "mdi-robot-outline",
    label: t("landingWhyDifferent.aiTitle"),
    desc: t("landingWhyDifferent.aiBody"),
  },
  {
    icon: "mdi-chart-donut",
    label: t("landingWhyDifferent.digitalInfoTitle"),
    desc: t("landingWhyDifferent.digitalInfoBody"),
  },
]);

const mobileSteps = computed(() => [
  {
    title: t("landingHowToUse.step1Title"),
    text: t("landingHowToUse.step1Body"),
  },
  {
    title: t("landingHowToUse.step2Title"),
    text: t("landingHowToUse.step2Body"),
  },
]);

const clients = ["krungsri", "AIS", "INET"];

let loadTimer: ReturnType<typeof setTimeout> | null = null;

async function loadBannerAds(siteName?: string): Promise<void> {
  await themeStore.getBannerAds(siteName || undefined);
}

onMounted(() => {
  loadBannerAds(props.preview.siteName);
});

watch(
  () => props.preview.siteName,
  (siteName) => {
    if (loadTimer) clearTimeout(loadTimer);
    loadTimer = setTimeout(() => {
      loadBannerAds(siteName);
    }, 250);
  }
);

onBeforeUnmount(() => {
  if (loadTimer) clearTimeout(loadTimer);
});
</script>

<style scoped>
.preview-sticky {
  position: sticky;
  top: 14px;
}

.preview-label {
  font-size: 11px;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.6px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
}

.mock-browser {
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.13);
  border: 1px solid #ddd;
}

.browser-chrome {
  background: #e8e8e8;
  padding: 5px 10px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.browser-dots {
  display: flex;
  gap: 4px;
}

.browser-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: block;
}

.browser-dots span:nth-child(1) {
  background: #ff6058;
}

.browser-dots span:nth-child(2) {
  background: #ffbd2e;
}

.browser-dots span:nth-child(3) {
  background: #27c840;
}

.browser-url {
  flex: 1;
  background: #fff;
  border-radius: 4px;
  padding: 2px 8px;
  font-size: 10px;
  color: #666;
  display: flex;
  align-items: center;
  gap: 4px;
}

.phone-preview-shell {
  display: flex;
  justify-content: center;
  padding: 18px 16px 22px;
  min-height: 760px;
}

.phone-device {
  width: min(100%, 372px);
  border: 1px solid #dce4ee;
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 20px 55px rgba(30, 60, 90, 0.14);
  flex-shrink: 0;
}

.phone-statusbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px 8px;
  background: #ffffff;
  font-size: 11px;
  font-weight: 700;
  color: #202020;
}

.phone-status-icons {
  display: flex;
  align-items: center;
  gap: 3px;
}

.mobile-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 14px 12px;
  background: #ffffff;
}

.mobile-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.mobile-logo-box {
  width: 34px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.mobile-brand-name {
  font-size: 8px;
  font-weight: 700;
  color: #1f2a37;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.menu-trigger {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: 999px;
}

.mobile-hero {
  position: relative;
  min-height: 164px;
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 20% 100%, rgba(255, 255, 255, 0.74), transparent 44%),
    linear-gradient(180deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.94));
}

.hero-inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  gap: 10px;
  padding: 16px 14px 14px;
}

.hero-copy {
  flex: 1;
}

.hero-title {
  margin: 0 0 6px;
  font-size: 18px;
  line-height: 1.18;
  font-weight: 900;
  color: #202020;
}

.hero-subtitle {
  margin: 0 0 10px;
  font-size: 10px;
  line-height: 1.55;
  color: #4a5565;
}

.hero-cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 0 14px;
  border-radius: 999px;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
}

.hero-art {
  width: 104px;
  flex-shrink: 0;
}

.hero-banner,
.hero-illustration {
  width: 104px;
  height: 118px;
  border-radius: 18px;
}

.hero-illustration {
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.7);
  border: 1px dashed rgba(53, 129, 194, 0.25);
}

.section-card,
.section-block,
.steps-section,
.clients-section,
.ads-section {
  margin: 14px 12px 0;
}

.section-card {
  padding: 18px 16px;
  background: #eefbff;
  border-radius: 18px;
  text-align: center;
}

.promo-title {
  margin: 0;
  font-size: 18px;
  line-height: 1.2;
  font-weight: 900;
}

.promo-subtitle {
  margin: 8px 0 0;
  font-size: 10px;
  line-height: 1.55;
  color: #2f3540;
  font-weight: 700;
}

.promo-visual {
  margin: 12px 0 10px;
}

.promo-placeholder {
  height: 110px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.78);
}

.promo-benefit-title {
  font-size: 13px;
  line-height: 1.35;
  font-weight: 800;
}

.promo-benefits {
  margin-top: 10px;
  display: grid;
  gap: 7px;
  text-align: left;
}

.promo-benefit {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 9px;
  line-height: 1.45;
  color: #2f3540;
  font-weight: 600;
}

.section-block {
  padding: 6px 4px 0;
}

.section-heading {
  text-align: center;
  font-size: 16px;
  line-height: 1.3;
  font-weight: 900;
  color: #273244;
}

.heading-underline {
  width: 52px;
  height: 4px;
  border-radius: 999px;
  margin: 6px auto 14px;
}

.heading-underline--center {
  margin-bottom: 16px;
}

.about-card {
  padding: 0 8px 16px;
  text-align: center;
}

.about-illustration {
  height: 130px;
  border-radius: 18px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #ffffff 0%, #f7faff 100%);
}

.about-title {
  font-size: 15px;
  font-weight: 800;
  color: #2b2b2b;
  margin-bottom: 6px;
}

.about-text {
  margin: 0;
  font-size: 10px;
  line-height: 1.55;
  color: #666f7f;
}

.feature-stack {
  display: grid;
  gap: 14px;
}

.feature-card {
  padding: 18px 16px 16px;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 12px 28px rgba(40, 60, 80, 0.08);
  text-align: center;
}

.feature-visual {
  height: 96px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-label {
  font-size: 14px;
  font-weight: 800;
  color: #30384a;
}

.feature-text {
  margin: 8px 0 0;
  font-size: 10px;
  line-height: 1.55;
  color: #707889;
}

.steps-section {
  padding: 18px 16px;
  background: linear-gradient(180deg, #eef5ff 0%, #f7fbff 100%);
  border-radius: 20px;
}

.steps-grid {
  display: grid;
  gap: 16px;
}

.steps-list {
  display: grid;
  gap: 16px;
}

.step-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.step-number {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dbe9ff;
  color: #5580d7;
  font-size: 13px;
  font-weight: 800;
}

.step-number--active {
  color: #fff;
}

.step-title {
  font-size: 13px;
  font-weight: 800;
  color: #253243;
  margin-bottom: 4px;
}

.step-text {
  font-size: 10px;
  line-height: 1.55;
  color: #768094;
}

.steps-visual-ring {
  width: 186px;
  height: 186px;
  margin: 0 auto;
  padding: 10px;
  border-radius: 50%;
  background: linear-gradient(135deg, #5f89f5 0%, #6fc5ff 100%);
}

.steps-visual-ring-inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  background: #fff;
}

.steps-photo,
.steps-photo-placeholder {
  width: 100%;
  height: 100%;
}

.steps-photo-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #f7fbff 0%, #ffffff 100%);
}

.steps-dots {
  margin-top: 14px;
  display: flex;
  justify-content: center;
  gap: 6px;
}

.steps-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #dce3a1;
}

.clients-section {
  padding: 8px 6px 0;
}

.clients-title {
  text-align: center;
  font-size: 18px;
  font-weight: 800;
  color: #273244;
}

.clients-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.client-logo {
  min-height: 44px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  box-shadow: inset 0 0 0 1px rgba(44, 83, 122, 0.08);
  font-size: 15px;
  font-weight: 800;
  text-transform: uppercase;
}

.ads-banner {
  border-radius: 16px;
}

.mobile-footer {
  margin-top: 16px;
  background: #2f3238;
  color: #ffffff;
}

.mobile-footer-top {
  padding: 16px 16px 14px;
}

.mobile-footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.mobile-footer-logo {
  width: 64px;
  display: flex;
  justify-content: center;
  flex-shrink: 0;
}

.mobile-footer-contact {
  font-size: 10px;
  line-height: 1.55;
  color: #f1f6ff;
}

.mobile-footer-org {
  font-size: 12px;
  line-height: 1.5;
  font-weight: 700;
}

.mobile-footer-address {
  margin-top: 8px;
  font-size: 10px;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.8);
}

.mobile-footer-note {
  padding: 10px 16px;
  font-size: 9px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.75);
  background: rgba(255, 255, 255, 0.06);
}

.mobile-footer-copy {
  padding: 10px 16px 14px;
  font-size: 9px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.78);
}

@media (max-width: 1260px) {
  .phone-device {
    width: min(100%, 344px);
  }
}
</style>
