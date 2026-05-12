<template>
  <v-container fluid class="dashboard-shell px-4 px-md-8 py-6">
    <section class="hero-panel mb-6">
      <div>
        <p class="eyebrow mb-2">{{ t("dashboard.heroEyebrow") }}</p>
        <h1 class="hero-title mb-2">{{ t("dashboard.heroTitle") }}</h1>
        <p class="hero-subtitle mb-0">
          {{ t("dashboard.heroSubtitle") }}
        </p>
      </div>
      <div class="hero-badge">
        <span class="hero-badge-label">{{ t("dashboard.lastLogin") }}</span>
        <strong>{{ userFullName }}</strong>
      </div>
    </section>

    <v-row class="mb-2" dense>
      <v-col cols="12" sm="6" lg="3" v-for="item in summaryCards" :key="item.title">
        <v-card class="summary-card" rounded="xl" elevation="0">
          <div class="summary-icon" :style="{ background: item.iconBg }">
            <v-icon color="white">{{ item.icon }}</v-icon>
          </div>
          <p class="summary-label mb-2">{{ item.title }}</p>
          <h2 class="summary-value mb-1">{{ item.value }}</h2>
          <p class="summary-caption mb-0">{{ item.caption }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-row dense>
      <v-col cols="12" lg="8">
        <v-card class="content-card mb-4" rounded="xl" elevation="0">
          <div class="section-head mb-4">
            <div>
              <p class="section-eyebrow mb-1">{{ t("dashboard.workspaceEyebrow") }}</p>
              <h3 class="section-title mb-0">{{ t("dashboard.accountBusinessTitle") }}</h3>
            </div>
          </div>

          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">{{ t("dashboard.username") }}</span>
              <strong class="info-value">{{ userFullName }}</strong>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t("dashboard.role") }}</span>
              <strong class="info-value">{{ userRole }}</strong>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t("dashboard.businessId") }}</span>
              <strong class="info-value">{{ businessId }}</strong>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t("dashboard.businessName") }}</span>
              <strong class="info-value">{{ businessName }}</strong>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t("adminLayout.refCode") }}</span>
              <strong class="info-value">{{ refcode }}</strong>
            </div>
            <div class="info-item">
              <span class="info-label">{{ t("dashboard.tokenExpire") }}</span>
              <strong class="info-value">{{ tokenExpiry }}</strong>
            </div>
          </div>
        </v-card>

        <v-card class="content-card" rounded="xl" elevation="0">
          <div class="section-head mb-4">
            <div>
              <p class="section-eyebrow mb-1">{{ t("dashboard.quickAccessEyebrow") }}</p>
              <h3 class="section-title mb-0">{{ t("dashboard.quickAccessTitle") }}</h3>
            </div>
          </div>

          <v-row dense>
            <v-col cols="12" md="6" v-for="item in quickActions" :key="item.title">
              <button class="quick-action" type="button" @click="goTo(item.link)">
                <div class="quick-action-copy">
                  <span class="quick-action-title">{{ item.title }}</span>
                  <span class="quick-action-text">{{ item.description }}</span>
                </div>
                <v-icon color="rgb(var(--v-theme-text_title_admin))">mdi-arrow-top-right</v-icon>
              </button>
            </v-col>
          </v-row>
        </v-card>
      </v-col>

      <v-col cols="12" lg="4">
        <v-card class="content-card mb-4" rounded="xl" elevation="0">
          <div class="section-head mb-4">
            <div>
              <p class="section-eyebrow mb-1">{{ t("dashboard.systemStatusEyebrow") }}</p>
              <h3 class="section-title mb-0">{{ t("dashboard.systemStatusTitle") }}</h3>
            </div>
          </div>

          <div class="status-list">
            <div class="status-item">
              <span class="status-dot success"></span>
              <div>
                <p class="status-title mb-1">{{ t("dashboard.authentication") }}</p>
                <p class="status-text mb-0">{{ t("dashboard.authenticationReady") }}</p>
              </div>
            </div>
            <div class="status-item">
              <span class="status-dot info"></span>
              <div>
                <p class="status-title mb-1">{{ t("adminLayout.advanceThemes") }}</p>
                <p class="status-text mb-0">{{ t("dashboard.themesFound", { count: themeCount }) }}</p>
              </div>
            </div>
            <div class="status-item">
              <span class="status-dot warning"></span>
              <div>
                <p class="status-title mb-1">{{ t("dashboard.callbackMode") }}</p>
                <p class="status-text mb-0">{{ callbackStatus }}</p>
              </div>
            </div>
          </div>
        </v-card>

        <v-card class="content-card insight-card" rounded="xl" elevation="0">
          <p class="section-eyebrow mb-1">{{ t("dashboard.todayEyebrow") }}</p>
          <h3 class="section-title mb-2">{{ t("dashboard.insightTitle") }}</h3>
          <p class="insight-text mb-4">
            {{ t("dashboard.insightBody") }}
          </p>
          <v-chip class="mr-2 mb-2" color="white" variant="flat">{{ t("dashboard.userChip") }}: {{ safeChip(userRole) }}</v-chip>
          <v-chip class="mr-2 mb-2" color="white" variant="flat">{{ t("dashboard.themesChip") }}: {{ themeCount }}</v-chip>
          <v-chip class="mr-2 mb-2" color="white" variant="flat">{{ t("dashboard.refcodeChip") }}: {{ safeChip(refcode) }}</v-chip>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useI18n } from "vue-i18n";
import { useAuthStore } from '@/stores/useAuthStore'
import { useThemeStore } from '@/stores/themeStore'

interface QuickActionItem {
  title: string
  description: string
  link: string
}

const router = useRouter()
const authStore = useAuthStore()
const themeStore = useThemeStore()
const { t } = useI18n()

const { user } = storeToRefs(authStore)
const { themes_list } = storeToRefs(themeStore)

const fullNameFromUser = computed(() => {
  const parts = [
    user.value?.first_name_eng,
    user.value?.middle_name_eng,
    user.value?.last_name_eng,
  ].filter(Boolean)

  if (parts.length) return parts.join(' ')

  const thaiParts = [
    user.value?.first_name_th,
    user.value?.last_name_th,
  ].filter(Boolean)

  return thaiParts.length ? thaiParts.join(' ') : (localStorage.getItem('user') ?? t('dashboard.unknownName'))
})

const userFullName = computed(() => fullNameFromUser.value)
const userRole = computed(() => user.value?.role_name ?? t('dashboard.systemUserFallback'))
const businessId = computed(() => authStore.business_id ?? localStorage.getItem('business_id') ?? '-')
const businessName = computed(() => authStore.business_name ?? localStorage.getItem('business_name') ?? '-')
const refcode = computed(() => localStorage.getItem('refcode') ?? '-')
const tokenExpiry = computed(() => localStorage.getItem('exp_token') ?? '-')
const themeCount = computed(() => themes_list.value.length)
const callbackStatus = computed(() =>
  localStorage.getItem('callback') ? t('dashboard.callbackEnabled') : t('dashboard.callbackDisabled')
)

const summaryCards = computed(() => [
  {
    title: t('dashboard.activeUser'),
    value: userFullName.value,
    caption: t('dashboard.activeUserCaption'),
    icon: 'mdi-account-circle-outline',
    iconBg: 'linear-gradient(135deg, #145374 0%, #2d7ba8 100%)',
  },
  {
    title: 'Business ID',
    value: businessId.value,
    caption: t('dashboard.businessIdCaption'),
    icon: 'mdi-domain',
    iconBg: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
  },
  {
    title: 'Themes',
    value: String(themeCount.value),
    caption: t('dashboard.themesCaption'),
    icon: 'mdi-palette-outline',
    iconBg: 'linear-gradient(135deg, #9a3412 0%, #f97316 100%)',
  },
  {
    title: t('adminLayout.refCode'),
    value: refcode.value,
    caption: t('dashboard.refCodeCaption'),
    icon: 'mdi-identifier',
    iconBg: 'linear-gradient(135deg, #4338ca 0%, #818cf8 100%)',
  },
])

const quickActions: QuickActionItem[] = [
  {
    title: t('adminLayout.advanceThemes'),
    description: t('dashboard.themeDescription'),
    link: '/advance-themes',
  },
  {
    title: t('dashboard.refreshDashboard'),
    description: t('dashboard.refreshDashboardDescription'),
    link: '/dashboard/overview',
  },
]

function safeChip(value: string): string {
  return value && value !== 'undefined' ? value : '-'
}

function goTo(link: string): void {
  router.push(link)
}

onMounted(async () => {
  if (!user.value || !Object.keys(user.value).length) {
    await authStore.getUserData()
  }

  try {
    await themeStore.getThemesList()
  } catch (error) {
    console.error('Error loading themes for dashboard:', error)
  }
})
</script>

<style scoped>
.dashboard-shell {
  max-width: 1440px;
}

.hero-panel {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  padding: 28px;
  border-radius: 28px;
  background:
    radial-gradient(circle at top left, rgba(255, 255, 255, 0.75), transparent 40%),
    linear-gradient(135deg, rgba(10, 61, 88, 0.96) 0%, rgba(34, 115, 159, 0.92) 55%, rgba(110, 151, 255, 0.9) 100%);
  color: #fff;
  box-shadow: 0 20px 50px rgba(17, 53, 79, 0.18);
}

.eyebrow,
.section-eyebrow {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  opacity: 0.78;
}

.hero-title {
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 700;
  line-height: 1.1;
}

.hero-subtitle {
  max-width: 680px;
  font-size: 15px;
  line-height: 1.7;
  opacity: 0.88;
}

.hero-badge {
  min-width: 220px;
  padding: 18px 20px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
}

.hero-badge-label {
  display: block;
  margin-bottom: 6px;
  font-size: 12px;
  opacity: 0.78;
}

.summary-card,
.content-card {
  height: 100%;
  padding: 24px;
  border: 1px solid rgba(20, 83, 116, 0.08);
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(8px);
}

.summary-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 18px;
  border-radius: 16px;
}

.summary-label,
.summary-caption,
.info-label,
.quick-action-text,
.status-text,
.insight-text {
  color: rgba(17, 24, 39, 0.68);
}

.summary-label,
.info-label {
  font-size: 13px;
}

.summary-value {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  color: rgb(var(--v-theme-text_title_admin));
  word-break: break-word;
}

.summary-caption {
  font-size: 13px;
  line-height: 1.6;
}

.section-title {
  font-size: 24px;
  font-weight: 700;
  color: rgb(var(--v-theme-text_title_admin));
}

.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.info-item {
  padding: 18px;
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(239, 246, 255, 0.9) 0%, rgba(255, 255, 255, 0.95) 100%);
}

.info-label {
  display: block;
  margin-bottom: 6px;
}

.info-value {
  color: rgb(var(--v-theme-text_title_admin));
  word-break: break-word;
}

.quick-action {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 18px;
  border: 0;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(218, 242, 255, 0.85) 0%, rgba(255, 247, 237, 0.92) 100%);
  text-align: left;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.quick-action:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(39, 85, 122, 0.12);
}

.quick-action-copy {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.quick-action-title,
.status-title {
  font-weight: 700;
  color: rgb(var(--v-theme-text_title_admin));
}

.status-list {
  display: grid;
  gap: 16px;
}

.status-item {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 16px;
  border-radius: 18px;
  background: rgba(243, 248, 252, 0.9);
}

.status-dot {
  width: 12px;
  height: 12px;
  margin-top: 4px;
  border-radius: 999px;
  flex: 0 0 auto;
}

.status-dot.success { background: #10b981; }
.status-dot.info { background: #3b82f6; }
.status-dot.warning { background: #f59e0b; }

.insight-card {
  background: linear-gradient(180deg, rgba(255, 244, 230, 0.94) 0%, rgba(255, 255, 255, 0.92) 100%);
}

@media (max-width: 960px) {
  .hero-panel {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-badge {
    width: 100%;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
