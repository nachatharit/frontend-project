<template>
  <div class="about-wrapper">
    <v-container class="landing-section py-12">
      <div class="text-center">
        <div class="content-title">{{ t("landingAbout.sectionTitle") }}</div>
        <div class="line-title"></div>
      </div>
    </v-container>

    <v-container class="landing-section pb-10">
      <div class="section-box">
        <v-row align="center" no-gutters>
          <v-col cols="12" md="7" style="min-width: 0">
            <h3 class="section-title">{{ t("landingAbout.aboutTitle") }}</h3>
            <p class="section-text">{{ t("landingAbout.aboutBody") }}</p>
          </v-col>
          <v-col cols="12" md="5" class="text-center" style="min-width: 0">
            <v-img :src="aboutImg" class="img" />
          </v-col>
        </v-row>
      </div>
    </v-container>

    <!-- VISION -->
    <v-container class="landing-section pb-10">
      <div class="section-box gray">
        <v-row align="center" no-gutters>
          <v-col cols="12" md="5" class="text-center" style="min-width: 0">
            <v-img :src="visionImg" class="img" />
          </v-col>
          <v-col cols="12" md="7" style="min-width: 0">
            <div class="section-title">{{ t("landingAbout.visionTitle") }}</div>
            <p class="section-text">{{ t("landingAbout.visionBody") }}</p>
          </v-col>
        </v-row>
      </div>
    </v-container>

    <!-- MISSION -->
    <v-container class="landing-section pb-12">
      <div class="section-box ">
        <v-row align="center" no-gutters>
          <v-col cols="12" md="7" style="min-width: 0">
            <div class="section-title">{{ t("landingAbout.missionTitle") }}</div>
            <div v-for="(m, i) in missions" :key="i" class="mission-item">
              <div class="mission-text">{{ m }}</div>
            </div>
          </v-col>
          <v-col cols="12" md="5" class="text-center" style="min-width: 0">
            <v-img :src="missionImg" class="img" />
          </v-col>
        </v-row>
      </div>
    </v-container>
  </div>
</template>

<script setup lang="ts">
import aboutImg from "@/assets/Landing/About_Work.png";
import missionImg from "@/assets/Landing/Mission.png";
import visionImg from "@/assets/Landing/Vision.png";
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const missions = computed(() => [
  t("landingAbout.mission1"),
  t("landingAbout.mission2"),
  t("landingAbout.mission3"),
  t("landingAbout.mission4"),
]);
</script>

<style scoped>
.landing-section {
  max-width: 1280px;
  margin: auto;
}

.section-box {
  background: #ffffff;
  border-radius: 40px;
  padding: 48px;
}

.section-box.gray {
  background: #E3EDFD80;
}

.content-title {
  font-size: 28px;
  font-weight: 700;
  text-align: center;
}

.line-title {
  width: 72px;
  height: 5px;
  background-color: var(--landing-line-color);
  margin: 10px auto;
  border-radius: 10px;
}

.section-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 12px;
}

.section-text {
  font-size: 14px;
  color: #555;
  line-height: 1.7;
}

.img {
  max-width: 300px;
  margin: auto;
  width: 100%;
}

.mission-item {
  display: flex;
  margin-bottom: 16px;
}

.mission-text {
  font-size: 14px;
  color: #555;
  line-height: 1.6;
}

@media (max-width: 600px) {
  .section-box {
    padding: 28px 18px;
  }
}
</style>
