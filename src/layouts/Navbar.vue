<template>
  <v-app style="overflow: hidden">
    <v-app-bar class="app-bar" elevation="0" height="70">
      <template v-if="isNiemsTheme">
        <div class="navbar-inner px-4">
          <v-img
            :src="niemsLogo"
            width="60"
            height="50"
            contain
            class="imageLogo"
          />
        </div>
      </template>

      <template v-else>
        <div class="navbar-inner px-4 px-lg-5">
          <div class="navbar-left">
            <div class="logo-wrapper" @click="router.push(gotoLanding)">
              <v-img
                :width="display.xs.value ? 80 : 92"
                height="40"
                contain
                :src="defaultLogo"
                class="imageLogo"
              />
            </div>
            <v-btn
              v-if="moph !== 'moph' && display.lgAndUp.value"
              variant="text"
              class="nav-btn nav-btn-primary"
              @click="gotoCheck('everify')"
            >
              {{ t("navbar.verifyDocuments") }}
            </v-btn>
          </div>

          <!-- ── ขวา: nav links + auth ── -->
          <div class="navbar-right" v-if="display.lgAndUp.value">
            <div class="navbar-links">
              <v-btn variant="text" class="nav-btn" @click="goToTalent">
                {{ t("navbar.talentSearch") }}
              </v-btn>
              <v-btn variant="text" class="nav-btn" @click="gotoCheck('home')">
                {{ t("navbar.postJob") }}
              </v-btn>
              <v-btn variant="text" class="nav-btn" @click="gotoPackage">
                {{ t("navbar.pricing") }}
              </v-btn>
            </div>

            <v-menu location="bottom end">
              <template #activator="{ props }">
                <v-btn v-bind="props" variant="text" class="lang-btn">
                  <v-icon size="16" class="mr-1">mdi-translate</v-icon>
                  <span>{{ activeLocaleLabel }}</span>
                </v-btn>
              </template>
              <v-list class="pa-1 dropdown-menu lang-menu">
                <v-list-item
                  v-for="item in localeItems"
                  :key="item.code"
                  @click="changeLocale(item.code)"
                >
                  <template #prepend>
                    <v-icon :color="currentLocale === item.code ? 'default_primary' : 'grey-darken-1'">
                      {{ currentLocale === item.code ? "mdi-check-circle" : "mdi-translate" }}
                    </v-icon>
                  </template>
                  <v-list-item-title>{{ item.label }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>

            <!-- Notification -->
            <v-badge
              v-if="accessToken !== '-' && businessId != null"
              :content="countAlert?.noti_unread_total"
              :model-value="!!countAlert?.noti_unread_total"
              color="#FF4444"
              class="navbar-notification"
            >
              <v-menu
                v-model="openAlert"
                :close-on-content-click="false"
                location="bottom end"
              >
                <template #activator="{ props }">
                  <v-btn
                    variant="outlined"
                    v-bind="props"
                    size="small"
                    color="text_title_admin"
                    class="px-2"
                    min-width="36"
                  >
                    <v-icon>mdi-bell-outline</v-icon>
                  </v-btn>
                </template>
                <v-card width="600" class="rounded-lg pt-2">
                  <v-card-title class="px-6 py-4">
                    <v-row no-gutters>
                      <v-col class="cardtitle-alert align-self-center"
                        >{{ t("navbar.notifications") }}</v-col
                      >
                      <v-col cols="auto" class="align-self-center">
                        <v-icon color="grey" @click="openAlert = false"
                          >mdi-window-close</v-icon
                        >
                      </v-col>
                    </v-row>
                  </v-card-title>
                  <v-divider />
                  <v-card-text
                    style="max-height: 60vh"
                    class="px-6 overflow-auto"
                  >
                    <div class="text-center">
                      <v-btn
                        variant="text"
                        color="chart_color_blue_tone_2"
                        class="text-button-all-alert"
                        @click="clickedCloseAlert"
                      >
                        {{ t("navbar.viewAllNotifications") }}
                        <v-icon end>mdi-chevron-double-right</v-icon>
                      </v-btn>
                    </div>
                  </v-card-text>
                </v-card>
              </v-menu>
            </v-badge>

            <!-- Not logged in -->
            <template v-if="accessToken === '-'">
             
              <v-btn elevation="0" variant="text" class="button-post" @click="gotoUserPage">
                <span class="gradient-text">{{ t("navbar.forJobSeekers") }}</span>
              </v-btn>
              <div class="navbar-divider" />
              <v-btn
                rounded
                class="gradient-btn"
                elevation="0"
                height="42"
                @click="openDialogLogin"
              >
                <v-icon size="18">mdi-account-outline</v-icon>
                <span>{{ t("navbar.loginRegister") }}</span>
              </v-btn>
            </template>

            <!-- Logged in -->
            <v-menu v-if="accessToken !== '-'" location="bottom end">
              <template #activator="{ props }">
                <v-btn
                  height="50"
                  color="#F2F2F2"
                  v-bind="props"
                  class="rounded-lg elevation-0"
                >
                  <v-avatar size="30">
                    <v-icon color="grey-darken-1" size="35"
                      >mdi-account-circle</v-icon
                    >
                  </v-avatar>
                  <div class="mx-3">
                    <p class="nameuser text-button">{{ username }}</p>
                  </div>
                  <v-icon>mdi-chevron-down</v-icon>
                </v-btn>
              </template>
              <v-list class="pa-0 dropdown-menu">
                <v-list-item link @click="logout">
                  <template #prepend>
                    <v-icon color="text_title_admin">mdi-logout</v-icon>
                  </template>
                  <v-list-item-title>{{ t("navbar.logout") }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>

          <!-- ── Mobile hamburger ── -->
          <div v-if="display.mdAndDown.value">
            <v-menu location="bottom end">
              <template #activator="{ props }">
                <v-btn icon color="text_title_admin" v-bind="props">
                  <v-icon>mdi-menu</v-icon>
                </v-btn>
              </template>
              <v-list class="pa-0 dropdown-menu">
                <template v-if="accessToken !== '-'">
                  <v-list-item>
                    <v-row
                      no-gutters
                      class="py-2 px-2"
                      style="
                        background-color: #e8f1fa;
                        border-radius: 16px;
                        border: 8px solid #fff;
                      "
                    >
                      <v-col class="align-self-center">
                        <span
                          style="color: rgb(var(--v-theme-text_title_admin))"
                          >{{ username }}</span
                        >
                      </v-col>
                      <v-col cols="auto" class="pl-1 align-self-center">
                        <v-avatar size="35">
                          <v-icon color="grey-darken-1" size="34"
                            >mdi-account-circle</v-icon
                          >
                        </v-avatar>
                      </v-col>
                    </v-row>
                  </v-list-item>
                </template>
                <v-list-item @click="gotoCheck('home')">
                  <template #prepend
                    ><v-icon color="text_title_admin"
                      >mdi-note-edit-outline</v-icon
                    ></template
                  >
                  <v-list-item-title>{{ t("navbar.postJob") }}</v-list-item-title>
                </v-list-item>
                <v-list-item
                  v-if="moph !== 'moph'"
                  @click="gotoCheck('everify')"
                >
                  <template #prepend
                    ><v-icon color="text_title_admin"
                      >mdi-shield-check-outline</v-icon
                    ></template
                  >
                  <v-list-item-title>{{ t("navbar.verifyDocuments") }}</v-list-item-title>
                </v-list-item>
                <v-list-item @click="gotoPackage">
                  <template #prepend
                    ><v-icon color="text_title_admin"
                      >mdi-tag-outline</v-icon
                    ></template
                  >
                  <v-list-item-title>{{ t("navbar.pricing") }}</v-list-item-title>
                </v-list-item>
                <v-list-item
                  v-for="item in localeItems"
                  :key="`locale-${item.code}`"
                  @click="changeLocale(item.code)"
                >
                  <template #prepend>
                    <v-icon color="text_title_admin">
                      {{ currentLocale === item.code ? "mdi-check-circle" : "mdi-translate" }}
                    </v-icon>
                  </template>
                  <v-list-item-title>{{ item.label }}</v-list-item-title>
                </v-list-item>
                <template v-if="accessToken === '-'">
                  <v-list-item @click="gotoUserPage">
                    <template #prepend
                      ><v-icon color="text_title_admin"
                        >mdi-file-account-outline</v-icon
                      ></template
                    >
                    <v-list-item-title>{{ t("navbar.forJobSeekers") }}</v-list-item-title>
                  </v-list-item>
                  <v-list-item @click="openDialogLogin">
                    <template #prepend
                      ><v-icon color="text_title_admin"
                        >mdi-login</v-icon
                      ></template
                    >
                    <v-list-item-title>{{ t("navbar.login") }}</v-list-item-title>
                  </v-list-item>
                </template>
                <template v-else>
                  <v-list-item @click="logout">
                    <template #prepend
                      ><v-icon color="text_title_admin"
                        >mdi-logout</v-icon
                      ></template
                    >
                    <v-list-item-title>{{ t("navbar.logout") }}</v-list-item-title>
                  </v-list-item>
                </template>
              </v-list>
            </v-menu>
          </div>
        </div>
      </template>

      <DialogLogin
        v-model="dialogLogin"
        :on-close="closeDialog"
        :on-open="openDialogOTP"
      />
      <DialogOTP
        v-model="dialogOTP"
        :on-close="closeDialogOTP"
        :on-open="openDialogLogin"
      />
      <LogoutDialogConfirm />
    </v-app-bar>

    <v-main>
      <v-slide-y-transition
        mode="out-in"
        :duration="{ enter: 500, leave: 500 }"
        appear
      >
        <router-view />
      </v-slide-y-transition>
    </v-main>

    <LandingFooter v-if="isLandingPage" />
  </v-app>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useDisplay } from "vuetify";
import { useI18n } from "vue-i18n";
import { useAppStore } from "@/stores/useAppStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { useThemeStore } from "@/stores/themeStore";
import { useLocaleStore } from "@/stores/useLocaleStore";
import DialogLogin from "@/components/Dialog/DialogLogin.vue";
import DialogOTP from "@/components/Dialog/DialogOTP.vue";
import LogoutDialogConfirm from "@/components/Dialog/LogoutDialogConfirm.vue";
import LandingFooter from "@/layouts/LandingFooter.vue";
import type { SupportedLocale } from "@/plugins/i18n";

// ─── Types ────────────────────────────────────────────────────────
interface AlertFilter {
  account_id: string;
  business_id: string | null;
  read_noti: string;
  page: number;
  limit_per_page: number;
}

// ─── Setup ────────────────────────────────────────────────────────
const router = useRouter();
const route = useRoute();
const display = useDisplay();
const appStore = useAppStore();
const authStore = useAuthStore();
const themeStore = useThemeStore();
const localeStore = useLocaleStore();
const { t } = useI18n();

// ─── Env ──────────────────────────────────────────────────────────
const THEME = import.meta.env.VITE_USE_THEME as string;

// ─── Local state ──────────────────────────────────────────────────
const openAlert = ref<boolean>(false);
const dialogLogin = ref<boolean>(false);
const dialogOTP = ref<boolean>(false);
const accessToken = ref<string>(localStorage.getItem("token") ?? "-");
const moph = ref<string>(localStorage.getItem("refcode") ?? "-");
const accountId = ref<string>(localStorage.getItem("id_user") ?? "-");

// ─── Store state ──────────────────────────────────────────────────
const countAlert = computed(() => appStore.countAlert);
const businessId = computed(() => authStore.business_id);

// ─── Computed ─────────────────────────────────────────────────────
const isNiemsTheme = computed<boolean>(
  () =>
    THEME === "NIEMS_ADMIN" ||
    moph.value === "niems" ||
    THEME === "NIEMS_TRAINING_ADMIN"
);

const niemsLogo = computed<string>(
  () => new URL("@/assets/logo_NIEMS.png", import.meta.url).href
);

const username = computed<string>(
  () => localStorage.getItem("user") ?? "ไม่ระบุชื่อ"
);

const defaultLogo = computed<string>(() => {
  const themeLogo = themeStore.current_theme?.logo?.file_url;
  if (themeLogo) return themeLogo;
  const refcode = localStorage.getItem("refcode");
  if (refcode === "PMAT")
    return new URL("@/assets/pmat_logo_jobs.png", import.meta.url).href;
  if (refcode === "moph")
    return new URL("@/assets/AW_Logo_Provider_ID_Final.png", import.meta.url)
      .href;
  return new URL("@/assets/nav-icon.png", import.meta.url).href;
});

const gotoLanding = computed(() => {
  const refcode = localStorage.getItem("refcode");
  return refcode && refcode !== "undefined"
    ? { path: "/", query: { refcode } }
    : { path: "/" };
});

const isLandingPage = computed<boolean>(() => route.name === "LandingPage");
const localeItems = computed(() => localeStore.availableLocales);
const currentLocale = computed(() => localeStore.currentLocale);
const activeLocaleLabel = computed(
  () => localeItems.value.find((item) => item.code === currentLocale.value)?.label ?? "ไทย"
);

// ─── Watch ────────────────────────────────────────────────────────
watch(openAlert, (val: boolean) => {
  if (val) getAlertList();
});

// ─── Methods ──────────────────────────────────────────────────────
function logout(): void {
  appStore.onLogoutDialog();
}

function gotoUserPage(): void {
  window.open(import.meta.env.VITE_REDIRECT_TO_USER as string, "_blank");
}

function gotoHome(): void {
  if (accessToken.value !== "-") router.push("/home");
  else openDialogLogin();
}

function goToTalent(): void {
  localStorage.setItem("pathToTalent", "/talentsearch");
  if (accessToken.value !== "-") router.push("/home");
  else openDialogLogin();
}

function gotoCheck(link: "everify" | "home"): void {
  if (link === "everify")
    window.open(import.meta.env.VITE_REDIRECT_EVERIFY as string, "_blank");
  else gotoHome();
}

function gotoPackage(): void {
  router.push("/package");
}

async function changeLocale(locale: SupportedLocale): Promise<void> {
  await localeStore.setLocale(locale);
}

function clickedCloseAlert(): void {
  openAlert.value = false;
  router.push("/all_alert");
  appStore.setAlertList([]);
}

async function getAlertList(): Promise<void> {
  const filter: AlertFilter = {
    account_id: accountId.value,
    business_id: businessId.value,
    read_noti: "",
    page: 1,
    limit_per_page: 10,
  };
  await appStore.getAlertList({ all: false, filter });
}

function openDialogLogin(): void {
  dialogLogin.value = true;
}
function closeDialog(): void {
  dialogLogin.value = false;
}
function openDialogOTP(): void {
  dialogOTP.value = true;
}
function closeDialogOTP(): void {
  dialogOTP.value = false;
}

function handleLandingOpenLogin(): void {
  openDialogLogin();
}

onMounted(() => {
  window.addEventListener("landing-open-login", handleLandingOpenLogin);
});

onBeforeUnmount(() => {
  window.removeEventListener("landing-open-login", handleLandingOpenLogin);
});
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Thai&display=swap");

.app-bar {
  font-family: "Noto Sans Thai", sans-serif !important;
  background-color: white !important;
  position: relative;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
}

.app-bar :deep(.v-toolbar__content) {
  padding: 0 !important;
  height: 70px !important;
  align-items: center !important;
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  width: 100%;
  max-width: 1920px;
  height: 70px;
  margin: 0 auto;
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.navbar-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  flex: 1;
  min-width: 0;
}

.navbar-links {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 2px;
  flex: 1;
  min-width: 0;
}

.gap-1 {
  gap: 4px;
}
.gap-2 {
  gap: 8px;
}

.nav-btn {
  font-family: "Noto Sans Thai", sans-serif !important;
  font-size: 18px;
  font-weight: 500;
  text-transform: none;
  letter-spacing: 0;
  min-height: 38px;
  padding-inline: 12px;
  border-radius: 10px;
  color: #1f2329 !important;
}

.lang-btn {
  min-height: 38px;
  border-radius: 10px;
  padding-inline: 10px;
  text-transform: none;
  color: #445066 !important;
  font-family: "Noto Sans Thai", sans-serif !important;
}

.lang-menu {
  min-width: 124px;
}

.nav-btn:hover {
  background-color: rgba(52, 115, 241, 0.08) !important;
}

.nav-btn-primary {
  padding-inline: 8px 14px;
  font-size: 18px;
  font-weight: 500;
}

.navbar-divider {
  width: 1px;
  height: 34px;
  margin-inline: 4px 2px;
  background: rgba(15, 23, 42, 0.08);
}

.navbar-notification {
  margin-left: 8px;
}

.nav-btn :deep(.v-btn__overlay),
.button-post :deep(.v-btn__overlay),
.gradient-btn :deep(.v-btn__overlay) {
  opacity: 0 !important;
}

.nav-btn :deep(.v-btn__underlay),
.button-post :deep(.v-btn__underlay),
.gradient-btn :deep(.v-btn__underlay) {
  display: none !important;
}

.button-post {
  font-family: "Noto Sans Thai", sans-serif !important;
  border-radius: 0;
  background: transparent !important;
  box-shadow: none !important;
  font-size: 14px;
  font-weight: 600;
  text-transform: none;
  min-height: 38px;
  min-width: auto;
  padding-inline: 8px 10px;
  color: #3473f1 !important;
}

.gradient-text {
  font-size: 18px;
  font-weight: 500;
  color: #3473f1;
  -webkit-text-fill-color: currentColor;
  background: none;
}



.gradient-btn {
  background: linear-gradient(135deg, #3f84f4 0%, #2f6fe7 100%) !important;
  color: #fff !important;
  text-transform: none;
  min-height: 42px;
  min-width: 232px;
  padding-inline: 18px;
  border-radius: 16px !important;
  box-shadow: none;
  font-family: "Noto Sans Thai", sans-serif !important;
  font-size: 18px;
  font-weight: 500;
}

.gradient-btn :deep(.v-btn__content) {
  display: flex;
  align-items: center;
  gap: 7px;
}

.dropdown-menu {
  font-family: "Noto Sans Thai", sans-serif !important;
  background-color: #fff;
  cursor: pointer;
}

.nameuser {
  font-size: 14px !important;
  font-weight: 400;
  margin-bottom: 0 !important;
  color: rgb(var(--v-theme-text_grey_applicant));
  letter-spacing: normal;
}

.cardtitle-alert {
  font-family: "Noto Sans Thai", sans-serif !important;
  font-size: 18px;
  font-weight: 700;
  color: rgb(var(--v-theme-text_black));
}

.text-button-all-alert {
  font-family: "Noto Sans Thai", sans-serif !important;
  font-size: 14px;
  font-weight: 600;
  text-transform: none;
}

.imageLogo {
  cursor: pointer;
}
.logo-wrapper {
  width: 92px;
  height: 40px;
  flex-shrink: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
}

.logo-wrapper :deep(.v-img) {
  width: 92px !important;
  height: 40px !important;
  flex: none !important;
}

@media (max-width: 1440px) {
  .navbar-inner {
    gap: 16px;
  }

  .navbar-left {
    gap: 12px;
  }

  .navbar-links {
    gap: 2px;
  }

  .nav-btn,
  .button-post {
    font-size: 13px;
  }

  .gradient-btn {
    min-width: 204px;
    padding-inline: 16px;
    font-size: 13px;
  }
}
</style>
