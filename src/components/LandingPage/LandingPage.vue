<template>
  <div class="background-webpage" :style="pageStyle">

    <LandingHero @goto-post-job="gotoPostJob" />

    <LandingPromotion @goto-post-job="gotoPostJob" />

    <LandingAboutUs />

    <LandingWhyDifferent />

    <LandingHowToUse />

    <!-- <LandingRegisterBanner
      v-if="!isLoggedIn"
      @register="redirectRegister"
    /> -->

    <LandingClients />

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
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import FingerprintJS from '@fingerprintjs/fingerprintjs'
import { useLandingTheme } from '@/composables/useLandingTheme'
import LandingHero from './LandingHero.vue'
import LandingPromotion from './LandingPromotion.vue'
import LandingAboutUs from './LandingAboutUs.vue'
import LandingWhyDifferent from './LandingWhyDifferent.vue'
import LandingHowToUse from './LandingHowToUse.vue'
import LandingRegisterBanner from './LandingRegisterBanner.vue'
import LandingClients from './LandingClients.vue'
import DialogLogin           from '@/components/Dialog/DialogLogin.vue'
import DialogOTP             from '@/components/Dialog/DialogOTP.vue'

const router = useRouter()
const { pageStyle } = useLandingTheme()

const dialogLogin = ref<boolean>(false)
const dialogOTP   = ref<boolean>(false)

const isLoggedIn = computed<boolean>(
  () => !!localStorage.getItem('token') && localStorage.getItem('token') !== '-'
)

function openDialogLogin(): void { dialogLogin.value = true  }
function closeDialog():     void { dialogLogin.value = false }
function openDialogOTP():   void { dialogOTP.value   = true  }
function closeDialogOTP():  void { dialogOTP.value   = false }
function redirectRegister(): void { router.push('/register') }

function gotoPostJob(): void {
  if (isLoggedIn.value) router.push('/home')
  else openDialogLogin()
}

async function generateFingerprint(): Promise<void> {
  const fp = await FingerprintJS.load()
  const result = await fp.get()
  localStorage.setItem('fingerprint_id', result.visitorId)
}

async function getIpAddress(): Promise<void> {
  try {
    const res = await fetch('https://api64.ipify.org?format=json')
    const data: { ip: string } = await res.json()
    localStorage.setItem('ip_address', data.ip)
  } catch (err) {
    console.error('Error fetching IP address:', err)
  }
}

onMounted(async () => {
  if (!localStorage.getItem('fingerprint_id')) await generateFingerprint()
  if (!localStorage.getItem('ip_address'))     await getIpAddress()
})
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Thai&display=swap");

.background-webpage {
  font-family: "Noto Sans Thai", sans-serif !important;
  letter-spacing: normal;
  padding-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
</style>
