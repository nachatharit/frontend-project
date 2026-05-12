<template>
    <v-container class="landing-section pa-6 pb-sm-12 fadeInUp">
      <v-row no-gutters justify="center">
        <v-col cols="12" sm="auto">
          <v-card
            :width="display.smAndUp.value ? 900 : '100%'"
            class="pa-4 px-sm-8 py-sm-6 rounded-lg elevation-0 package-card"
          >
            <v-row no-gutters justify="center">
              <v-col cols="auto" align-self="center" class="pr-sm-4">
                <v-img height="60" contain src="@/assets/Package/gift.png" />
              </v-col>
              <v-col cols="12" sm class="py-4 py-sm-0" align-self="center">
                <div class="package-text" style="line-height: 36px">สมัครเข้าใช้งานวันนี้ !!</div>
                <div class="package-sub-text">
                  รับสิทธิ์
                  <span class="package-sub-text-highlight" :style="{ color: textPrimaryColor }">
                    ทดลองใช้งานฟรี 30 วัน
                  </span>
                  และ
                  <span class="package-sub-text-highlight" :style="{ color: textPrimaryColor }">
                    โพสต์ได้ไม่จำกัดตำแหน่ง
                  </span>
                </div>
                <div class="package-mark-text pt-1">
                  <span style="color: red">*</span>เงื่อนไขเป็นไปตามที่บริษัทกำหนด
                </div>
              </v-col>
              <v-col sm="auto" class="text-center text-sm-right" align-self="end">
                <div class="pb-3">
                  <v-btn
                    rounded dark
                    @click="emit('register')"
                    class="register-btn"
                    :style="gradientBtnStyle"
                    :width="display.smAndUp.value ? '180' : '100%'"
                    elevation="0"
                  >สมัครเลย</v-btn>
                </div>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </template>
  
  <script setup lang="ts">
  import { computed } from 'vue'
  import { useDisplay } from 'vuetify'
  import { useLandingTheme } from '@/composables/useLandingTheme'
  
  const emit = defineEmits<{ register: [] }>()
  
  const display = useDisplay()
  const { textPrimaryColor, gradientStartColor, gradientEndColor } = useLandingTheme()
  
  const gradientBtnStyle = computed(() => ({
    background: `linear-gradient(to right, ${gradientStartColor.value}, ${gradientEndColor.value})`,
  }))
  </script>
  
  <style scoped>
  .landing-section {
    max-width: 1180px;
    margin: 0 auto;
  }
  
  .package-card {
    /* background: url("@/assets/Landing/bg-package-banner.png"); */
    background: #f5f5f5;
  }
  
  .package-text {
    font-family: "Noto Sans Thai", sans-serif;
    font-size: 16px;
    font-weight: 700;
    word-break: break-word;
    color: var(--landing-text-black);
  }
  
  .package-sub-text {
    font-family: "Noto Sans Thai", sans-serif;
    font-size: 14px;
    font-weight: 400;
    word-break: break-word;
    color: var(--landing-text-black);
  }
  
  .package-sub-text-highlight {
    font-weight: 500;
  }
  
  .package-mark-text {
    font-family: "Noto Sans Thai", sans-serif;
    font-size: 12px;
    color: #888;
  }
  
  .register-btn {
    font-family: "Noto Sans Thai", sans-serif;
    color: #fff !important;
    text-transform: none;
  }
  
  .fadeInUp { animation: fadeInUp 1s ease; }
  
  @keyframes fadeInUp {
    from { opacity: 0; visibility: hidden; transform: translate3d(0, 50%, 0); }
    to   { opacity: 1; visibility: visible; transform: translateZ(0); }
  }
  </style>