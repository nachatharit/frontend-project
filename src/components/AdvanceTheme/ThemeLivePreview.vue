<template>
  <div class="preview-sticky">
    <div class="preview-label">
      <v-icon size="x-small" color="grey" class="mr-1">mdi-eye-outline</v-icon>
      <span>Preview</span>
    </div>

    <div
      class="mock-browser"
      :style="{ background: preview.bgSecondaryColor || preview.bgColor || '#f5f5f5' }"
    >
      <!-- Chrome bar -->
      <div class="browser-chrome">
        <div class="browser-dots"><span /><span /><span /></div>
        <div class="browser-url">
          <v-icon size="x-small" color="grey">mdi-lock</v-icon>
          <span>{{ preview.domain || "example.com" }}</span>
        </div>
      </div>

      <!-- Navbar -->
      <div :style="{ background: preview.primaryColor }">
        <div class="p-navbar-inner">
          <div class="p-logo-box">
            <v-img
              v-if="getImg('logo')"
              :src="getImg('logo')!"
              contain
              height="20"
            />
            <v-icon v-else size="x-small" color="white">mdi-image</v-icon>
          </div>
          <span class="p-site-name">{{ preview.siteName || "Site Name" }}</span>
          <v-spacer />
          <div class="p-nav-links">
            <span>หน้าแรก</span><span>หางาน</span><span>สำหรับบริษัท</span>
          </div>
          <div
            class="p-login-btn"
            :style="{ background: preview.primaryDarkColor }"
          >
            เข้าสู่ระบบ
          </div>
          <div
            class="p-register-btn"
            :style="{ background: preview.secondaryColor }"
          >
            ลงทะเบียน
          </div>
        </div>
      </div>

      <!-- Banner + Search -->
      <div :style="{ background: preview.bgPrimaryColor }">
        <v-img
          v-if="getImg('banner')"
          :src="getImg('banner')!"
          height="110"
          cover
        />
        <div v-else class="p-banner-content">
          <div class="p-banner-title" :style="{ color: preview.primaryColor }">
            {{ preview.description || "หางาน หาคน จบในที่เดียว" }}
          </div>
          <div class="p-banner-subtitle">· ค้นหาตำแหน่งงานทั่วประเทศไทย</div>
        </div>
        <div class="p-search-row">
          <div class="p-search-box">
            <v-icon size="x-small" :color="preview.primaryColor"
              >mdi-briefcase-search</v-icon
            >
            <span>ตำแหน่งงาน / บริษัท</span>
          </div>
          <div
            class="p-search-btn"
            :style="{ background: preview.primaryColor }"
          >
            <v-icon size="x-small" color="white">mdi-magnify</v-icon> ค้นหา
          </div>
        </div>
        <div class="p-filter-row">
          <div class="p-filter-chip">
            <v-icon size="x-small">mdi-filter</v-icon> Filter
          </div>
          <div v-for="f in preview.filterChips" :key="f" class="p-filter-chip">
            {{ f }}
          </div>
          <span class="p-advance-link" :style="{ color: preview.primaryColor }"
            >Advance Filter ↗</span
          >
        </div>
      </div>

      <!-- Landing Page Sections -->
      <div v-if="!preview.enabledLP?.length" class="p-empty-lp">
        <v-icon color="grey-lighten-2" size="18"
          >mdi-view-dashboard-outline</v-icon
        >
        <span class="text-caption text-grey ml-1"
          >เพิ่ม component ใน Landing Page Order</span
        >
      </div>

      <template v-for="(item, i) in preview.enabledLP" :key="i">
        <!-- Hot Company -->
        <div v-if="item.component === 'HotCompanyComponent'">
          <div
            class="p-section-header"
            :style="{ background: preview.primaryColor }"
          >
            🔥 HOT COMPANIES
          </div>
          <div class="p-tabs-row">
            <div
              v-for="(tab, ti) in preview.hotTabs"
              :key="ti"
              class="p-tab"
              :class="{ 'p-tab--active': ti === 0 }"
              :style="
                ti === 0
                  ? {
                      borderBottomColor: preview.primaryColor,
                      color: preview.primaryColor,
                    }
                  : {}
              "
            >
              {{ tab }}
            </div>
          </div>
          <div class="p-cards-grid">
            <div v-for="c in 4" :key="c" class="p-company-card">
              <div
                class="p-company-logo"
                :style="{ background: preview.bgPrimaryColor }"
              >
                <v-icon size="x-small" :color="preview.primaryColor"
                  >mdi-domain</v-icon
                >
              </div>
              <div class="p-company-name">บริษัท ตัวอย่าง {{ c }}</div>
            </div>
          </div>
        </div>

        <!-- Banner Ads -->
        <div
          v-else-if="item.component === 'BannerAds'"
          class="p-banner-ads-wrap"
        >
          <template v-if="bannerAds.length">
            <div class="p-banner-ads-track" :style="bannerTrackStyle">
              <div
                v-for="(ad, ai) in bannerAds"
                :key="ai"
                class="p-banner-ads-slide"
                @click="() => {}"
              >
                <v-img
                  :src="ad.banner_pc?.file_url"
                  height="60"
                  cover
                  class="rounded"
                />
              </div>
            </div>
            <!-- Dots -->
            <div class="p-banner-ads-dots">
              <span
                v-for="(_, di) in bannerAds"
                :key="di"
                class="p-banner-dot"
                :class="{ active: di === bannerActiveIdx }"
                @click="bannerActiveIdx = di"
              />
            </div>
            <!-- Arrows -->
            <button class="p-banner-arrow left" @click="prevBanner">‹</button>
            <button class="p-banner-arrow right" @click="nextBanner">›</button>
          </template>
          <div v-else class="p-ads-slot">
            <v-icon size="x-small" color="grey">mdi-image-area</v-icon>
            <span class="text-caption text-grey ml-1">Banner Ads</span>
          </div>
        </div>

        <!-- Job Matching -->
        <div v-else-if="item.component === 'JobMatchingComponent'">
          <div
            class="p-urgent-header"
            :style="{ background: preview.primaryColor }"
          >
            <span>⚡ งานด่วน</span>
            <span class="p-see-all" :style="{ color: preview.primaryLightColor || 'rgba(255,255,255,0.85)' }">ดูทั้งหมด »</span>
          </div>
          <div v-if="preview.urgentTabs?.length" class="p-tabs-row">
            <div
              v-for="(tab, ti) in preview.urgentTabs"
              :key="ti"
              class="p-tab"
              :class="{ 'p-tab--active': ti === 0 }"
              :style="
                ti === 0
                  ? {
                      borderBottomColor: preview.primaryColor,
                      color: preview.primaryColor,
                    }
                  : {}
              "
            >
              {{ tab }}
            </div>
          </div>
          <div class="p-urgent-cards">
            <div v-for="c in 4" :key="c" class="p-urgent-card">
              <div
                class="p-urgent-logo"
                :style="{ background: preview.bgPrimaryDarkColor || preview.bgPrimaryColor }"
              >
                <v-icon size="x-small" :color="preview.primaryColor"
                  >mdi-domain</v-icon
                >
              </div>
              <div class="p-urgent-job">ตำแหน่งงานด่วน {{ c }}</div>
            </div>
          </div>
        </div>

        <!-- Job Category -->
        <div
          v-else-if="item.component === 'JobCategoryComponent'"
          class="p-jobtype-wrap"
        >
          <div class="p-jobtype-title" :style="{ color: preview.primaryColor || '#333' }">ประเภทงาน</div>
          <div class="p-jobtype-grid">
            <div
              v-for="(jt, ji) in JOB_TYPES"
              :key="ji"
              class="p-jobtype-item"
              :style="{ background: preview.bgPrimaryColor, border: `1px solid ${preview.primaryLightColor || preview.primaryColor || '#eee'}` }"
            >
              <v-icon size="small" :color="preview.primaryColor">{{
                jt.icon
              }}</v-icon>
              <span>{{ jt.name }}</span>
            </div>
          </div>
        </div>

        <!-- Dialog -->
        <div v-else-if="item.type === 'dialog'" class="p-dialog-slot">
          <v-icon size="x-small" :color="preview.primaryColor"
            >mdi-message-alert-outline</v-icon
          >
          <span
            class="text-caption ml-1"
            :style="{ color: preview.primaryColor }"
          >
            {{ item.component }}
          </span>
          <v-chip size="x-small" color="orange-darken-1" class="ml-auto"
            >dialog</v-chip
          >
        </div>

        <!-- Generic -->
        <div
          v-else
          class="p-generic-section"
          :style="{ borderLeftColor: preview.primaryColor }"
        >
          <div
            class="p-generic-num"
            :style="{ background: preview.primaryColor }"
          >
            {{ i + 1 }}
          </div>
          <div>
            <div class="p-generic-name">
              {{ item.component || "(ไม่ระบุ)" }}
            </div>
            <v-chip
              size="x-small"
              :color="typeChipColor(item.type)"
              style="margin-top: 2px"
            >
              {{ item.type }}
            </v-chip>
          </div>
        </div>
      </template>

      <!-- Footer -->
      <div class="p-footer" :style="preview.secondaryColor ? { background: preview.secondaryColor } : {}"  >
        <div class="p-footer-inner">
          <div class="p-footer-left">
            <div class="p-footer-logo-box">
              <v-img
                v-if="getImg('footer_logo')"
                :src="getImg('footer_logo')!"
                contain
                height="34"
                width="74"
              />
              <v-icon v-else size="small" color="white">mdi-image</v-icon>
            </div>
            <div class="p-footer-org">
              {{ preview.footerOrg || "Organization" }}
            </div>
            <div class="p-footer-address">
              {{ preview.footerAddress }}
            </div>
            <div class="p-footer-contact-list">
              <div class="p-footer-chip">{{ preview.footerPhone }}</div>
              <div class="p-footer-chip">{{ preview.footerEmail }}</div>
            </div>
          </div>
          <div class="p-footer-cols">
            <div class="p-footer-col">
              <div class="p-footer-col-title">งานแยกตามประเภทงาน</div>
              <div
                v-for="jt in JOB_TYPES.slice(0, 5)"
                :key="jt.name"
                class="p-footer-link"
              >
                {{ jt.name }}
              </div>
            </div>
            <div class="p-footer-col">
              <div class="p-footer-col-title">งานตามสถานที่</div>
              <div
                v-for="location in LOCATIONS"
                :key="location"
                class="p-footer-link"
              >
                {{ location }}
              </div>
            </div>
            <div class="p-footer-col">
              <div class="p-footer-col-title">สำหรับผู้สมัครงาน</div>
              <div class="p-footer-link">ค้นหางานอย่างละเอียด</div>
              <div class="p-footer-link">เข้าสู่ระบบ/สมัครสมาชิก</div>
              <div class="p-footer-col-title p-footer-subtitle">
                สำหรับบริษัท
              </div>
              <div class="p-footer-link">ค้นหาประวัติ/ลงประกาศงาน</div>
              <div class="p-footer-link">แพ็กเกจ</div>
            </div>
          </div>
        </div>
        <div class="p-footer-note">
          {{
            preview.footerDescription ||
            "WorkLifeCycle มีเพียงเว็บเดียวเท่านั้น โปรดระวังผู้แอบอ้าง"
          }}
        </div>
        <div class="p-footer-copy">
          <span>{{
            preview.footerCopyright || "© Copyright 2024. All rights reserved."
          }}</span>
          <span class="p-footer-policies"
            >เงื่อนไข | นโยบายความเป็นส่วนตัว | คุกกี้</span
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PreviewData } from "@/types/types";
import { ref, computed, onMounted, onBeforeUnmount,watch } from "vue";
import { useThemeStore } from "@/stores/themeStore";
import {  } from "vue";


const themeStore = useThemeStore();
const bannerAds = computed(() => themeStore.banner_ads);
const bannerActiveIdx = ref(0);

const bannerTrackStyle = computed(() => ({
  transform: `translateX(-${bannerActiveIdx.value * 100}%)`,
  transition: "transform 0.4s ease",
}));



function prevBanner() {
  bannerActiveIdx.value =
    (bannerActiveIdx.value - 1 + bannerAds.value.length) %
    bannerAds.value.length;
}
function nextBanner() {
  bannerActiveIdx.value = (bannerActiveIdx.value + 1) % bannerAds.value.length;
}


let autoplayTimer: ReturnType<typeof setInterval> | null = null;
onMounted(async () => {
  await themeStore.getBannerAds();
  autoplayTimer = setInterval(nextBanner, 3000);
});
onBeforeUnmount(() => {
  if (autoplayTimer) clearInterval(autoplayTimer);
});

interface JobType {
  name: string;
  icon: string;
}

type ChipColor = "primary" | "orange-darken-1" | "teal" | "grey";

interface Props {
  preview: PreviewData;
  filePreviews?: Record<string, string>;
  existingFiles?: Record<string, string>;
}

const props = withDefaults(defineProps<Props>(), {
  filePreviews: () => ({}),
  existingFiles: () => ({}),
});

function typeChipColor(type: string): ChipColor {
  const map: Record<string, ChipColor> = {
    section: "primary",
    dialog: "orange-darken-1",
    banner: "teal",
  };
  return map[type] ?? "grey";
}

function getImg(key: string): string | null {
  return props.filePreviews[key] ?? props.existingFiles[key] ?? null;
}

watch(
  () => props.preview.siteName,
  async (newSiteName) => {
    if (newSiteName) {
      bannerActiveIdx.value = 0;
      await themeStore.getBannerAds(newSiteName);
    }
  }
);

const JOB_TYPES: JobType[] = [
  { name: "งานบัณฑิต", icon: "mdi-school" },
  { name: "งานวิศวกรรม", icon: "mdi-cog" },
  { name: "งานการตลาด", icon: "mdi-bullhorn" },
  { name: "งานสุขภาพ", icon: "mdi-hospital" },
  { name: "งานราชการ", icon: "mdi-bank" },
  { name: "อื่นๆ", icon: "mdi-dots-horizontal" },
];

const LOCATIONS: string[] = [
  "กรุงเทพฯ",
  "เชียงใหม่",
  "ชลบุรี",
  "นนทบุรี",
  "ระยอง",
];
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
.p-navbar-inner {
  display: flex;
  align-items: center;
  padding: 5px 10px;
  gap: 6px;
}
.p-logo-box {
  width: 26px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.p-site-name {
  font-size: 9px;
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
}
.p-nav-links {
  display: flex;
  gap: 6px;
  font-size: 8px;
  color: rgba(255, 255, 255, 0.85);
}
.p-login-btn {
  font-size: 8px;
  color: #fff;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: 600;
  white-space: nowrap;
}
.p-register-btn {
  font-size: 8px;
  color: #fff;
  padding: 2px 6px;
  border-radius: 10px;
  font-weight: 600;
  white-space: nowrap;
  border: 1px solid rgba(255, 255, 255, 0.4);
}
.p-banner-content {
  padding: 12px 12px 4px;
  display: flex;
  flex-direction: column;
}
.p-banner-title {
  font-size: 13px;
  font-weight: 800;
  line-height: 1.3;
  margin-bottom: 3px;
}
.p-banner-subtitle {
  font-size: 8px;
  color: #666;
  margin-bottom: 6px;
}
.p-search-row {
  display: flex;
  align-items: center;
  margin: 5px 10px;
  gap: 5px;
}
.p-search-box {
  flex: 1;
  background: #fff;
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 9px;
  color: #aaa;
  display: flex;
  align-items: center;
  gap: 4px;
  border: 1px solid #e0e0e0;
}
.p-search-btn {
  font-size: 9px;
  color: #fff;
  padding: 4px 10px;
  border-radius: 6px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 3px;
}
.p-filter-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  padding: 3px 10px 7px;
}
.p-filter-chip {
  font-size: 8px;
  padding: 2px 7px;
  border-radius: 12px;
  background: #f0f0f0;
  color: #555;
  border: 1px solid #ddd;
  display: flex;
  align-items: center;
  gap: 2px;
}
.p-advance-link {
  font-size: 8px;
  font-weight: 600;
  margin-left: auto;
}
.p-section-header {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px 10px;
  font-size: 10px;
  font-weight: 700;
  color: #fff;
}
.p-tabs-row {
  display: flex;
  background: #fff;
  border-bottom: 1.5px solid #eee;
  overflow-x: auto;
}
.p-tab {
  font-size: 8px;
  padding: 5px 8px;
  white-space: nowrap;
  color: #888;
  border-bottom: 2px solid transparent;
}
.p-tab--active {
  font-weight: 700;
  border-bottom-width: 2px;
}
.p-cards-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
  padding: 7px;
  background: #fff;
}
.p-company-card {
  border: 1px solid #eee;
  border-radius: 6px;
  padding: 5px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}
.p-company-logo {
  width: 34px;
  height: 34px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.p-company-name {
  font-size: 7.5px;
  color: #555;
  text-align: center;
  line-height: 1.3;
}
.p-ads-slot {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  margin: 3px 0;
  background: #f5f5f5;
  border: 1px dashed #ccc;
}
.p-urgent-header {
  display: flex;
  align-items: center;
  padding: 5px 10px;
  font-size: 10px;
  font-weight: 700;
  color: #fff;
}
.p-see-all {
  margin-left: auto;
  font-size: 8px;
  opacity: 0.85;
}
.p-urgent-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
  padding: 7px;
  background: #fff;
}
.p-urgent-card {
  border: 1px solid #eee;
  border-radius: 5px;
  padding: 5px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
}
.p-urgent-logo {
  width: 28px;
  height: 28px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.p-urgent-job {
  font-size: 7.5px;
  font-weight: 600;
  color: #333;
  line-height: 1.3;
}
.p-jobtype-wrap {
  background: #fff;
  padding: 7px;
}
.p-jobtype-title {
  font-size: 10px;
  font-weight: 700;
  color: #333;
  margin-bottom: 5px;
}
.p-jobtype-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 3px;
}
.p-jobtype-item {
  border-radius: 7px;
  padding: 5px 2px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font-size: 7px;
  color: #555;
  text-align: center;
}
.p-dialog-slot {
  display: flex;
  align-items: center;
  padding: 5px 10px;
  background: #fff8e1;
  border: 1px dashed #ffc107;
  margin: 2px 0;
  font-size: 9px;
}
.p-generic-section {
  display: flex;
  align-items: center;
  border-left: 3px solid #03baa6;
  padding: 5px 10px;
  margin: 2px 0;
  background: #fff;
}
.p-generic-num {
  width: 17px;
  height: 17px;
  border-radius: 50%;
  color: #fff;
  font-size: 8px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 6px;
}
.p-generic-name {
  font-size: 9px;
  font-weight: 600;
  color: #333;
}
.p-empty-lp {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px;
  background: #fafafa;
  border: 1px dashed #e0e0e0;
  margin: 3px 0;
}
.p-footer {
  background: radial-gradient(
      circle at top left,
      rgba(108, 114, 136, 0.28),
      transparent 26%
    ),
    linear-gradient(135deg, #3a3a45 0%, #292a31 58%, #1f2025 100%);
}
.p-footer-inner {
  display: flex;
  gap: 12px;
  padding: 10px 10px 8px;
}
.p-footer-left {
  flex: 1;
  min-width: 0;
}
.p-footer-logo-box {
  width: 76px;
  height: 34px;
  display: flex;
  align-items: center;
  margin-bottom: 5px;
}
.p-footer-org {
  font-size: 8.5px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
}
.p-footer-address {
  font-size: 7px;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.35;
  margin-bottom: 6px;
}
.p-footer-contact-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.p-footer-chip {
  width: fit-content;
  background: #fff;
  color: #377ef1;
  border-radius: 999px;
  padding: 3px 7px;
  font-size: 6.7px;
  font-weight: 600;
}
.p-footer-cols {
  display: flex;
  gap: 10px;
}
.p-footer-col {
  min-width: 60px;
}
.p-footer-col-title {
  font-size: 8px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 4px;
}
.p-footer-subtitle {
  margin-top: 8px;
}
.p-footer-link {
  font-size: 7px;
  color: rgba(255, 255, 255, 0.72);
  margin-bottom: 2px;
}
.p-footer-note {
  font-size: 6.6px;
  line-height: 1.4;
  color: #68707d;
  text-align: center;
  background: #d8dde5;
  padding: 4px 10px;
}
.p-footer-copy {
  font-size: 6.7px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 10px;
  background: #bcc3cd;
}
.p-footer-policies {
  white-space: nowrap;
}

.p-banner-ads-wrap {
  position: relative;
  overflow: hidden;
  background: #f5f5f5;
  margin: 3px 0;
}
.p-banner-ads-track {
  display: flex;
  width: 100%;
}
.p-banner-ads-slide {
  min-width: 100%;
  flex-shrink: 0;
}
.p-banner-ads-dots {
  display: flex;
  justify-content: center;
  gap: 4px;
  padding: 4px 0;
  background: #fff;
}
.p-banner-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ccc;
  cursor: pointer;
  transition: background 0.2s;
}
.p-banner-dot.active {
  background: #03baa6;
}
.p-banner-arrow {
  position: absolute;
  top: 28px;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.35);
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 13px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}
.p-banner-arrow.left {
  left: 4px;
}
.p-banner-arrow.right {
  right: 4px;
}
</style>
