<template>
    <v-container class="landing-section pa-6 px-sm-10 py-sm-12 fadeInUp">
  
      <div class="header">
        <div class="content-title">{{ t("landingWhyDifferent.sectionTitle") }}</div>
        <div class="line-title"></div>
      </div>
  
      <div class="card-grid">
        <div
          v-for="(item, index) in diffCardList"
          :key="index"
          class="card-col"
        >
          <div class="diff-card">
  
            <div class="image-wrapper">
              <v-img :src="item.img" class="diff-image" />
            </div>
  
            <div class="text-card-content-v3">
              {{ item.title }}
            </div>
  
            <div class="subtitle-card-content">
              {{ item.detail }}
            </div>
  
          </div>
        </div>
      </div>
  
    </v-container>
  </template>
  
  <script setup lang="ts">
  import decheck from "@/assets/Landing/Decheck.png";
  import ai from "@/assets/Landing/AI.png";
  import info from "@/assets/Landing/information.png";
  import { computed } from "vue";
  import { useI18n } from "vue-i18n";
  
  const { t } = useI18n();

  const diffCardList = computed(() => [
    {
      title: t("landingWhyDifferent.decheckTitle"),
      detail: t("landingWhyDifferent.decheckBody"),
      img: decheck,
    },
    {
      title: t("landingWhyDifferent.aiTitle"),
      detail: t("landingWhyDifferent.aiBody"),
      img: ai,
    },
    {
      title: t("landingWhyDifferent.digitalInfoTitle"),
      detail: t("landingWhyDifferent.digitalInfoBody"),
      img: info,
    },
  ]);
  </script>
  
  <style scoped>
  .landing-section {
    max-width: 1280px;

    margin-bottom: 0;
    padding-bottom: 36px;
  }
  
  .header {
    text-align: center;
    margin-bottom: 32px;
  }
  
  .content-title {
    font-size: 28px;
    font-weight: 700;
    color: #2b2b2b;
  }
  
  .line-title {
    width: 72px;
    height: 5px;
    background-color: var(--landing-line-color);
    border-radius: 20px;
    margin: 10px auto 0;
  }
  
  .card-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
  
  @media (max-width: 960px) {
    .card-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
  
  @media (max-width: 600px) {
    .card-grid {
      grid-template-columns: 1fr;
    }
  }
  
  .diff-card {
    height: 100%;
    padding: 32px 22px;
    border-radius: 18px;
    background: #fff;
    text-align: center;
    transition: all 0.25s ease;
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.045);
  
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  
  .diff-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.08);
  }
  
  .image-wrapper {
    min-height: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
  }
  
  .diff-image {
    width: 128px;
  }
  
  .text-card-content-v3 {
    font-size: 18px;
    font-weight: 700;
    color: #2b2b2b;
    margin-bottom: 8px;
  }
  
  .subtitle-card-content {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    max-width: 240px;
  }
  
  .fadeInUp {
    animation: fadeInUp 1s ease;
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(40px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  </style>
