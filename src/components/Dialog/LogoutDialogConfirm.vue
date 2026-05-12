<template>
  <div class="text-center">
    <v-dialog
      :model-value="logoutConfirm"
      persistent
      transition="dialog-bottom-transition"
      width="450"
      style="z-index: 2500"
    >
      <v-card class="pa-6 dialog-select">
        <v-card-title class="pa-0 justify-end">
          <v-row no-gutters class="text-center pb-6">
            <v-col align-self="center" class="pl-9">
              <span class="title-text">{{ t("dialogLogout.title") }}</span>
            </v-col>
            <v-col align-self="center" cols="auto" class="pb-4">
              <v-icon size="large" color="#152536" @click="closeDialog">
                mdi-close
              </v-icon>
            </v-col>
          </v-row>
        </v-card-title>

        <div class="text-center dialog-select">
          <v-img class="mb-4" :src="exitLogo" height="140" contain />
          <span class="sub-title-text">{{ t("dialogLogout.subtitle") }}</span>
        </div>

        <div class="pt-8 mx-sm-10 text-center dialog-select">
          <v-btn
            color="default_button_primary"
            :width="display.smAndUp.value ? '120' : ''"
            variant="outlined"
            @click="closeDialog"
          >
            <b>{{ t("common.cancel") }}</b>
          </v-btn>
          <v-btn
            class="ml-3"
            elevation="0"
            :width="display.smAndUp.value ? '120' : ''"
            color="default_button_primary"
            @click="confirmExit"
          >
            {{ t("common.confirm") }}
          </v-btn>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useDisplay } from 'vuetify'
import { useI18n } from "vue-i18n";
import { useAppStore } from '@/stores/useAppStore'
import { useAuthStore } from '@/stores/useAuthStore'

const appStore = useAppStore()
const authStore = useAuthStore()
const display = useDisplay()
const { t } = useI18n();

const logoutConfirm = computed(() => appStore.logoutConfirm)

const exitLogo = new URL('@/assets/exit_page.png', import.meta.url).href

function closeDialog(): void {
  appStore.offLogoutDialog()
}

async function confirmExit(): Promise<void> {
  localStorage.removeItem('hasAutoSelectedBusiness')

  const refcode = localStorage.getItem('refcode')
  const login_sso_kku = localStorage.getItem('login_sso_kku') ?? ''

  await authStore.logout()

  let redirectUri = import.meta.env.VITE_REDIRECT_AFTER_LOGOUT as string

  if (refcode === 'moph') {
    localStorage.removeItem('refcode')
    window.location.replace(import.meta.env.VITE_REDIRECT_MOPH as string)
    return
  }

  if (import.meta.env.VITE_USE_THEME === 'KKU_ADMIN' && login_sso_kku === '1') {
    const url = `${import.meta.env.VITE_REDIRECT_KKU}/logout?app=${import.meta.env.VITE_APP_ID_KKU}`
    window.location.replace(url)
    return
  }

  if (refcode && refcode !== 'undefined' && refcode !== '') {
    redirectUri += `?refcode=${refcode}`
  } else {
    redirectUri += '/'
  }

  appStore.offLogoutDialog()

  window.location.replace(
    `${import.meta.env.VITE_REDIRECT_TO_ONEID}/api/oauth/logout?redirect_uri=${redirectUri}`
  )
}
</script>

<style scoped>
.dialog-select {
  font-family: 'Noto Sans Thai', sans-serif !important;
}

.title-text {
  font-size: 20px;
  font-weight: 700;
  color: #333333;
}

.sub-title-text {
  font-size: 14px;
  font-weight: 600;
  color: #636363;
}
</style>
