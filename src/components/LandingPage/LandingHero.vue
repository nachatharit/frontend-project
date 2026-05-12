<template>
    <div class="hero-section" :style="heroStyle">
      <v-row no-gutters>
        <v-col cols="12" md="6" order="1" order-md="0" class="fadeInLeft">
          <v-row no-gutters class="px-6 px-sm-12">
            <v-col cols="12" class="text-left">
              <span class="header-title">
                {{ t("landingHero.titleLead") }}
                <span :style="{ color: textPrimaryColor }">{{ t("landingHero.titleAccent") }}</span>
              </span>
            </v-col>
            <v-col cols="12" class="text-left pb-5">
              <span class="header-subtitle">{{ t("landingHero.subtitle") }}</span>
            </v-col>
            <v-col cols="12">
              <v-btn
                @click="emit('goto-post-job')"
                class="elevation-0 hero-btn"
                rounded
                :color="primaryButtonColor"
                dark
              >
                <span>{{ t("landingHero.ctaPostFree") }} <v-icon>mdi-arrow-right</v-icon></span>
              </v-btn>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </div>
  </template>
  
  <script setup lang="ts">
  import { computed } from 'vue'
  import { useI18n } from "vue-i18n";
  import { useLandingTheme } from '@/composables/useLandingTheme'
  
  const emit = defineEmits<{ 'goto-post-job': [] }>()
  const { t } = useI18n()
  
  const { textPrimaryColor, primaryButtonColor, bannerUrl } = useLandingTheme()
  
  const heroStyle = computed(() => ({
    backgroundImage:    `url(${bannerUrl.value})`,
    backgroundRepeat:   'no-repeat',
    backgroundPosition: 'center center',
    backgroundSize:     'cover',
  }))
  </script>
  
  <style scoped>
  .hero-section {
    border-radius: 0px 0px 80px 80px;
    box-shadow: 0px 6px 14px 0px rgba(96, 97, 112, 0.12),
                0px 1px 3px 0px rgba(40, 41, 61, 0.04);
    width: 100%;
    min-height: 300px;
    padding-top: 54px;
    animation: fadeInLeft 1s ease;
    
  }
  
  .header-title {
    color: black;
    font-family: "Noto Sans Thai", sans-serif;
    font-style: italic;
    font-size: 42px;
    font-weight: 700;
    line-height: 1.25;
  }
  
  .header-subtitle {
    color: black;
    font-family: "Noto Sans Thai", sans-serif;
    font-size: 22px;
    font-weight: 400;
    line-height: 1.5;
  }
  
  .hero-btn {
    min-height: 44px;
    padding-inline: 18px;
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
  }
  
  .fadeInLeft {
    animation: fadeInLeft 1s ease;
  }
  
  @keyframes fadeInLeft {
    from { opacity: 0; visibility: hidden; transform: translate3d(-20%, 0, 0); }
    to   { opacity: 1; visibility: visible; transform: translateZ(0); }
  }
  
  @media screen and (max-width: 600px) {
    .hero-section {
      border-radius: 0px 0px 24px 24px;
      min-height: 240px;
      padding-top: 36px;
    }
    .header-title    { font-size: 24px; line-height: 32px; }
    .header-subtitle { font-size: 16px; line-height: 24px; }
  }
  </style>
