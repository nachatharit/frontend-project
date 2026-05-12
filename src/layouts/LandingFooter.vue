<template>
  <footer class="landing-footer">
    <div class="landing-section px-6 px-sm-8 py-7 py-md-9">
      <div class="footer-grid">
        <section class="footer-company">
          <v-img
            v-if="footerLogoUrl"
            :src="footerLogoUrl"
            height="78"
            max-width="170"
            contain
            class="footer-logo"
          />
          <div v-else class="footer-brand">WORK LIFE CYCLE</div>

          <div class="footer-organization">{{ footerOrganization }}</div>

          <div class="footer-address-wrap">
            <v-icon size="22" class="footer-address-icon"
              >mdi-map-marker</v-icon
            >
            <p class="footer-address">{{ footerAddress }}</p>
          </div>

          <div class="footer-contact-list">
            <a
              v-if="footerPhone !== '-'"
              class="footer-contact-chip"
              :href="`tel:${sanitizePhoneHref(footerPhone)}`"
            >
              <v-icon size="18">mdi-phone</v-icon>
              <span>{{ footerPhone }}</span>
            </a>
            <a
              v-if="footerEmail !== '-'"
              class="footer-contact-chip"
              :href="`mailto:${footerEmail}`"
            >
              <v-icon size="18">mdi-email-outline</v-icon>
              <span>{{ footerEmail }}</span>
            </a>
          </div>
        </section>

        <section class="footer-menu-column">
          <h3 class="footer-title">{{ t("footer.jobByCategory") }}</h3>
          <button
            v-for="item in jobTypeLinks"
            :key="item"
            type="button"
            class="footer-link"
            @click="gotoUserPage"
          >
            {{ item }}
          </button>
        </section>

        <section class="footer-menu-column">
          <h3 class="footer-title">{{ t("footer.jobByLocation") }}</h3>
          <button
            v-for="item in locationLinks"
            :key="item"
            type="button"
            class="footer-link"
            @click="gotoUserPage"
          >
            {{ item }}
          </button>
        </section>

        <section class="footer-menu-stack">
          <div class="footer-menu-column">
            <h3 class="footer-title">{{ t("footer.forApplicants") }}</h3>
            <button type="button" class="footer-link" @click="gotoUserPage">
              {{ t("footer.searchJobsAdvanced") }}
            </button>
            <button type="button" class="footer-link" @click="emitOpenLogin">
              {{ t("footer.loginRegister") }}
            </button>
          </div>

          <div class="footer-menu-column">
            <h3 class="footer-title">{{ t("footer.forCompany") }}</h3>
            <button type="button" class="footer-link" @click="goToTalent">
              {{ t("footer.searchTalentAndPostJob") }}
            </button>
            <button type="button" class="footer-link" @click="gotoPackage">
              {{ t("footer.packages") }}
            </button>
            <button type="button" class="footer-link" @click="emitOpenLogin">
              {{ t("footer.loginRegister") }}
            </button>
          </div>
        </section>
      </div>
    </div>

    <div class="footer-notice">
      <div class="footer-section notice-inner">{{ footerDescription }}</div>
    </div>

    <div class="footer-legal">
      <div class="footer-section footer-legal-inner">
        <div class="footer-copy">{{ footerCopyright }}</div>
        <div class="footer-policy-list">
          <span
            v-for="item in policyLinks"
            :key="item.label"
            class="footer-policy-item"
            :class="{ 'footer-policy-link': item.path }"
            @click="gotoPolicyPage(item.path)"
          >
            {{ item.label }}
          </span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { useAuthStore } from "@/stores/useAuthStore";
import { useThemeStore } from "@/stores/themeStore";

const router = useRouter();
const authStore = useAuthStore();
const themeStore = useThemeStore();
const { t } = useI18n();

const jobTypeLinks = computed(() => [
  t("footer.jobTypeAccounting"),
  t("footer.jobTypeSales"),
  t("footer.jobTypeIT"),
  t("footer.jobTypeEngineering"),
  t("footer.jobTypeMarketing"),
  t("footer.jobTypeHR"),
  t("footer.jobTypeAdmin"),
  t("footer.jobTypeGraduate"),
  t("footer.jobTypeGovernment"),
]);

const locationLinks = computed(() => [
  t("footer.locationBangkok"),
  t("footer.locationChiangMai"),
  t("footer.locationChachoengsao"),
  t("footer.locationChonburi"),
  t("footer.locationNonthaburi"),
  t("footer.locationPathumThani"),
  t("footer.locationAyutthaya"),
  t("footer.locationRayong"),
  t("footer.locationSamutPrakan"),
  t("footer.locationSamutSakhon"),
]);

const policyLinks = computed(() => [
  { label: t("footer.terms"), path: "/terms" },
  { label: t("footer.privacy"), path: "/policy" },
  { label: t("footer.cookies"), path: null },
  { label: t("footer.disclaimer"), path: null },
]);

function gotoPolicyPage(path: string | null): void {
  if (path) window.open(path, '_blank')
}
const footerLogoUrl = computed(
  () => themeStore.current_theme?.footer_logo?.file_url ?? ""
);
const footerOrganization = computed(
  () =>
    themeStore.current_theme?.footer_data?.organization ??
    t("footer.organizationFallback")
);
const footerAddress = computed(
  () => themeStore.current_theme?.footer_data?.address ?? ""
);
const footerPhone = computed(
  () => themeStore.current_theme?.footer_data?.phone ?? "-"
);
const footerEmail = computed(
  () => themeStore.current_theme?.footer_data?.email ?? "-"
);
const footerDescription = computed(
  () =>
    themeStore.current_theme?.footer_data?.description ??
    t("footer.descriptionFallback")
);
const footerCopyright = computed(
  () =>
    themeStore.current_theme?.footer_data?.copy_right ??
    t("footer.copyrightFallback")
);

function sanitizePhoneHref(phone: string): string {
  return phone.replace(/[^\d+]/g, "");
}

function gotoUserPage(): void {
  window.open(import.meta.env.VITE_REDIRECT_TO_USER as string, "_blank");
}

function gotoPackage(): void {
  router.push("/package");
}

function goToTalent(): void {
  localStorage.setItem("pathToTalent", "/talentsearch");
  if (localStorage.getItem("token")) router.push("/home");
  else emitOpenLogin();
}

function emitOpenLogin(): void {
  window.dispatchEvent(new CustomEvent("landing-open-login"));
}
</script>

<style scoped>
.landing-footer {
  background: #323139;
  color: #f5f6fb;
}

.landing-section,
.footer-section {
  max-width: 1280px;
  margin: 0 auto;
  padding-inline: 22px;
}

/* padding แนวตั้งสำหรับ section หลัก */
.footer-inner-pad {
  padding-top: 36px;
  padding-bottom: 36px;
}

.footer-grid {
  display: grid;
  grid-template-columns: minmax(230px, 1.05fr) repeat(3, minmax(0, 1fr));
  gap: 28px;
  align-items: start;
}

.footer-company {
  min-width: 0;
}

.footer-logo {
  margin-bottom: 18px;
}

.footer-brand {
  color: #7bc84c;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: 0.02em;
  margin-bottom: 18px;
}

.footer-organization {
  font-size: clamp(15px, 1.1vw, 19px);
  font-weight: 500;
  line-height: 1.35;
  margin-bottom: 24px;
}

.footer-address-wrap {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 20px;
}

.footer-address-icon {
  margin-top: 3px;
  flex-shrink: 0;
}

.footer-address {
  margin: 0;
  font-size: clamp(14px, 0.98vw, 17px);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.93);
  white-space: pre-line;
  word-break: break-word;
}

.footer-contact-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-contact-chip {
  display: inline-flex;
  width: fit-content;
  max-width: 100%;
  align-items: center;
  gap: 8px;
  padding: 8px 13px;
  border-radius: 999px;
  background: #ffffff;
  color: #377ef1;
  font-size: clamp(13px, 0.92vw, 15px);
  font-weight: 500;
  text-decoration: none;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  word-break: break-word;
  overflow-wrap: anywhere;
}

.footer-title {
  margin: 0 0 14px;
  font-size: clamp(15px, 1vw, 19px);
  font-weight: 700;
  line-height: 1.35;
}

.footer-menu-column {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.footer-menu-stack {
  display: flex;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
}

.footer-policy-link {
  cursor: pointer;
  text-decoration: underline;
}

.footer-policy-link:hover {
  opacity: 0.8;
}

.footer-link {
  width: fit-content;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: rgba(255, 255, 255, 0.95);
  font: inherit;
  font-size: clamp(13px, 0.94vw, 16px);
  line-height: 1.55;
  text-align: left;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.2s ease;
  word-break: break-word;
}

.footer-link:hover {
  opacity: 0.8;
  transform: translateX(3px);
}

.footer-notice {
  background: #d8dde5;
  color: #66707b;
}

.notice-inner {
  padding-top: 10px;
  padding-bottom: 10px;
  font-size: clamp(11px, 0.84vw, 13px);
  line-height: 1.45;
  text-align: center;
}

.footer-legal {
  background: #bcc3cd;
  color: #ffffff;
}

.footer-legal-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding-top: 10px;
  padding-bottom: 10px;
}

.footer-copy {
  font-size: clamp(11px, 0.82vw, 13px);
  line-height: 1.5;
}

.footer-policy-list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0;
}

.footer-policy-item {
  display: inline-flex;
  align-items: center;
  font-size: clamp(11px, 0.82vw, 13px);
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
}

.footer-policy-item + .footer-policy-item::before {
  content: "|";
  margin-inline: 16px;
  color: rgba(255, 255, 255, 0.92);
}

/* ─── Responsive ─────────────────────────────────────── */

@media (max-width: 1260px) {
  .footer-grid {
    grid-template-columns: minmax(0, 1.2fr) repeat(2, minmax(0, 1fr));
    gap: 28px 22px;
  }

  .footer-menu-stack {
    grid-column: 2 / 4;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 22px;
  }
}

@media (max-width: 960px) {
  .landing-section,
  .footer-section {
    padding-inline: 20px;
  }

  .footer-inner-pad {
    padding-top: 28px;
    padding-bottom: 28px;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  /* reset grid-column จาก 1260px */
  .footer-menu-stack {
    grid-column: auto;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 20px;
  }

  .footer-organization {
    margin-bottom: 20px;
  }

  .footer-legal-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .footer-policy-list {
    flex-wrap: wrap;
    gap: 6px 0;
  }

  .footer-policy-item + .footer-policy-item::before {
    margin-inline: 10px;
  }
}

@media (max-width: 600px) {
  .landing-section,
  .footer-section {
    padding-inline: 16px;
  }

  .footer-inner-pad {
    padding-top: 24px;
    padding-bottom: 24px;
  }

  .footer-grid {
    gap: 20px;
  }

  .footer-menu-stack {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .footer-title {
    margin-bottom: 10px;
  }

  .footer-address-wrap {
    margin-bottom: 16px;
  }

  .footer-policy-list {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }

  .footer-policy-item {
    white-space: normal;
  }

  .footer-policy-item + .footer-policy-item::before {
    display: none;
  }
}
</style>
