<template>
    <div>
      <v-app-bar :color="'background_menu_admin'" app elevation="2" height="80">
        <v-btn v-if="display.mdAndDown.value" icon class="mr-2" @click="drawer = !drawer">
          <v-icon>mdi-menu</v-icon>
        </v-btn>
  
        <v-btn
          v-else
          min-width="fit-content"
          class="px-2 mr-4 elevation-1"
          color="white"
          @click="mini = !mini"
        >
          <v-icon color="text_title_admin">mdi-menu</v-icon>
        </v-btn>
  
        <v-row no-gutters align="center">
          <v-col cols="auto" class="align-self-center">
            <div v-if="callbackMode === '1'" :style="display.lgAndUp.value ? 'width:234px' : ''">
              <v-btn
                :variant="display.lgAndUp.value ? 'text' : 'plain'"
                color="grey-darken-1"
                class="text-button"
                @click="goToPMAT"
              >
                <v-icon :class="display.lgAndUp.value ? 'mr-2' : ''">mdi-backspace</v-icon>
                <span v-if="display.lgAndUp.value">{{ t("common.back") }}</span>
              </v-btn>
            </div>
          </v-col>
  
          <v-col
            class="align-self-center"
            :style="display.mdAndDown.value ? 'text-align:center' : ''"
          >
            <div class="header-text">{{ displayTitlePage?.title ?? t("adminLayout.dashboard") }}</div>
          </v-col>
          <!-- User Menu Desktop -->
          <v-col v-if="display.lgAndUp.value" cols="auto" class="align-self-center">
            <v-menu location="bottom end">
              <template #activator="{ props }">
                <v-btn height="50" color="#FFFFFF" v-bind="props" class="rounded-lg elevation-1">
                  <v-avatar size="35" class="elevation-0">
                    <v-icon color="grey-darken-1" size="35">mdi-account-circle</v-icon>
                  </v-avatar>
                  <div class="mx-3">
                    <p class="nameuser">{{ userFullName }}</p>
                    <p class="roleuser">{{ userRole }}</p>
                  </div>
                  <v-icon>mdi-chevron-down</v-icon>
                </v-btn>
              </template>
              <v-list class="listmenu">
                <v-list-item link @click="logout">
                  <template #prepend><v-icon>mdi-logout</v-icon></template>
                  <v-list-item-title>{{ t("navbar.logout") }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-col>
  
          <v-col
            v-if="display.mdAndDown.value"
            cols="auto"
            class="align-self-center"
            style="border-left: 1px solid #dee2e6"
          >
            <v-menu location="bottom end">
              <template #activator="{ props }">
                <v-btn icon width="30" class="ml-4" v-bind="props">
                  <v-icon>mdi-dots-vertical</v-icon>
                </v-btn>
              </template>
              <v-list class="listmenu">
                <v-list-item>
                  <v-row
                    no-gutters
                    class="py-3 px-3"
                    style="background-color: #e0e0e0; border-radius: 16px; border: 12px solid #fff"
                  >
                    <v-col cols="auto" class="pr-3 align-self-center">
                      <v-avatar size="35">
                        <v-icon color="grey-darken-1" size="34">mdi-account-circle</v-icon>
                      </v-avatar>
                    </v-col>
                    <v-col class="align-self-center">
                      <p class="nameuser">{{ userFullName }}</p>
                      <p class="roleuser">{{ userRole }}</p>
                    </v-col>
                  </v-row>
                </v-list-item>
                <v-list-item color="#184966" link @click="logout">
                  <template #prepend><v-icon>mdi-logout</v-icon></template>
                  <v-list-item-title>{{ t("navbar.logout") }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </v-col>
        </v-row>
      </v-app-bar>
  
      <v-main class="background-main-admin">
        <v-slide-y-transition mode="out-in" :duration="{ enter: 500, leave: 500 }" appear>
          <router-view />
        </v-slide-y-transition>
      </v-main>
  
  <v-navigation-drawer
    v-model="drawer"
        :permanent="display.lgAndUp.value"
        :temporary="display.mdAndDown.value"
        :rail="display.mdAndDown.value ? false : mini"
        width="200"
        color="background_menu_admin"
        elevation="1"
      >
        <div class="px-1" style="text-align: -webkit-center">
          <v-img
            :src="defaultLogo"
            width="125"
            height="80"
            contain
            class="imageLogo"
            @click="goToStartPage"
          />
        </div>
  
        <v-list density="compact" nav>
          <v-list-item
            v-for="item in navItems"
            :key="item.title"
            :to="item.link"
            link
            :value="item.link"
          >
            <template #prepend>
              <v-icon class="listnavitemsicon">{{ item.icon }}</v-icon>
            </template>
            <v-list-item-title class="listnavitems">{{ item.title }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-navigation-drawer>

      <LogoutDialogConfirm />
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed, onMounted } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { useDisplay } from 'vuetify'
  import { useI18n } from "vue-i18n";
  import { useAppStore } from '@/stores/useAppStore'
  import { useAuthStore } from '@/stores/useAuthStore'
  import LogoutDialogConfirm from '@/components/Dialog/LogoutDialogConfirm.vue'
  
  interface NavItem {
    title: string
    icon: string
    link: string
  }
  
  const router    = useRouter()
  const route     = useRoute()
  const display   = useDisplay()
  const { t } = useI18n()
  const appStore  = useAppStore()
  const authStore = useAuthStore()
  
  const drawer = ref<boolean | null>(null)
  const mini   = ref<boolean>(true)
  
  const navItems = computed<NavItem[]>(() => [
    { title: t('adminLayout.dashboard'),      icon: 'mdi-view-dashboard-outline',  link: '/dashboard' },
    { title: t('adminLayout.approveJobs'),    icon: 'mdi-square-edit-outline',      link: '/approve' },
    { title: t('adminLayout.jobTracking'),    icon: 'mdi-note-multiple-outline',    link: '/jobtracking' },
    { title: t('adminLayout.managePackages'), icon: 'mdi-briefcase-plus-outline',   link: '/managepackage' },
    { title: t('adminLayout.refCode'),        icon: 'mdi-alpha-c-box-outline',      link: '/refcode' },
    { title: t('adminLayout.advanceThemes'),  icon: 'mdi-image-edit-outline',       link: '/advance-themes' },
  ])
  
  const user = computed(() => authStore.user)
  
  const userFullName = computed<string>(() => {
    if (!user.value) return t('dashboard.unknownName')
    const parts = [
      user.value.first_name_eng,
      user.value.middle_name_eng,
      user.value.last_name_eng,
    ].filter(Boolean)
    return parts.length ? parts.join(' ') : t('dashboard.unknownName')
  })
  
  const userRole = computed<string>(() => {
    if (!user.value) return ''
    return user.value.role_name === 'entrepreneur'
      ? t('adminLayout.roleEntrepreneur')
      : (user.value.role_name ?? t('adminLayout.roleEntrepreneur'))
  })
  
  const defaultLogo = computed<string>(() => {
    const refcode = localStorage.getItem('refcode')
    if (refcode === 'PMAT')
      return new URL('@/assets/pmat_logo_jobs.png', import.meta.url).href
    return new URL('@/assets/nav-icon.png', import.meta.url).href
  })
  
  const callbackMode = computed<string>(() => {
    const cb = localStorage.getItem('callback')
    return cb && cb !== 'undefined' ? '1' : '0'
  })
  
  const displayTitlePage = computed<NavItem | null>(() => {
    const currentSegment = route.path.split('/')[1]
    return navItems.value.find((item) => item.link.split('/')[1] === currentSegment) ?? null
  })
  
  function logout(): void {
    appStore.onLogoutDialog()
  }
  
  function goToStartPage(): void {
    const refcode = localStorage.getItem('refcode')
    if (refcode && refcode !== 'undefined' && refcode !== 'one_id') {
      router.push(`/?refcode=${refcode}`)
    }
  }
  
  async function goToPMAT(): Promise<void> {
    const refcode = localStorage.getItem('refcode')
    if (refcode === 'PMAT') {
      try {
        // TODO: migrate shareTokenTo → authStore.shareToken()
        // await authStore.shareToken()
        const token    = authStore.shared_token
        const callback = `${localStorage.getItem('callback')}/${token}`
        window.location.href = callback
      } catch (err: any) {
        appStore.onAlerting(err.message)
      }
    } else {
      window.location.href = localStorage.getItem('callback') ?? '/'
    }
  }
  
  // ---------- lifecycle ----------
  onMounted(async () => {
    await authStore.getUserData()
    if (!route.name) {
      router.push('/dashboard/overview')
    }
  })
  </script>
  
  <style>
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@300;400;500;600;700&display=swap');
  
  .listmenu { font-family: 'Noto Sans Thai', sans-serif !important; }
  .listnavitems { font-family: 'Noto Sans Thai', sans-serif !important; font-size: 16px !important; font-weight: 700 !important; }
  .listnavitemsicon {
    background: linear-gradient(180deg, rgb(var(--v-theme-chart_color_blue_tone_2)) 0%, rgb(var(--v-theme-chart_color_purple_tone)) 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .v-application .nameuser {
    font-family: 'Noto Sans Thai', sans-serif !important;
    font-size: 12px !important; font-weight: 400; margin-bottom: 0 !important;
    color: rgb(var(--v-theme-text_title_admin)); letter-spacing: normal;
  }
  .v-application .roleuser {
    font-family: 'Noto Sans Thai', sans-serif !important;
    font-size: 10px !important; font-weight: 400; margin-bottom: 0 !important;
    color: rgb(var(--v-theme-text_title_admin)); letter-spacing: normal;
  }
  </style>
  
  <style scoped>
  .background-main-admin {
    min-height: 100vh;
    background: linear-gradient(264deg, #e9f7ff 12.02%, #eeecff 72.55%);
    padding-bottom: 80px !important;
  }
  .header-text {
    font-family: 'Noto Sans Thai', sans-serif !important;
    font-size: 28px; font-weight: 700;
    color: rgb(var(--v-theme-text_title_admin));
  }
  .imageLogo { cursor: pointer; }
  .text-button { font-family: 'Noto Sans Thai', sans-serif !important; text-transform: none; }
  </style>
