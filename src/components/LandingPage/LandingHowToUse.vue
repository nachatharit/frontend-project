<template>
  <div
    class="how-wrapper fadeInUp"
    :style="{ backgroundColor: sectionBgColor }"
  >
    <div class="landing-section">
      <div class="two-col">
        <div class="step-list">
          <div
            v-for="(item, index) in stepUsageList"
            :key="index"
            class="step-row"
            :class="{ 'step-row--active': stepUsage === index + 1 }"
            @click="stepUsage = index + 1"
          >
            <div class="step-connector-wrap">
              <div
                class="step-circle"
                :class="
                  stepUsage === index + 1
                    ? 'step-circle--active'
                    : 'step-circle--inactive'
                "
                :style="
                  stepUsage === index + 1
                    ? { backgroundColor: textPrimaryColor }
                    : {
                        backgroundColor: `${textPrimaryColor}40`,
                        color: textPrimaryColor,
                      }
                "
              >
                {{ index + 1 }}
              </div>
              <div
                v-if="index < stepUsageList.length - 1"
                class="step-line"
                :style="{ backgroundColor: `${textPrimaryColor}30` }"
              />
            </div>

            <div class="step-content">
              <div
                class="step-title"
                :class="
                  stepUsage === index + 1
                    ? 'step-title--active'
                    : 'step-title--inactive'
                "
              >
                {{ item.title }}
              </div>
              <div v-if="stepUsage === index + 1" class="step-detail">
                {{ item.detail }}
              </div>
            </div>
          </div>
        </div>

        <div class="image-area">
          <div class="dots dots--tr">
            <svg width="120" height="100" viewBox="0 0 120 100">
              <circle
                v-for="(d, i) in dotsGrid"
                :key="i"
                :cx="d.x"
                :cy="d.y"
                r="3.5"
                :fill="textPrimaryColor"
                opacity="0.25"
              />
            </svg>
          </div>

          <div
            class="float-circle float-circle--left"
            :style="{ backgroundColor: `${textPrimaryColor}55` }"
          />
          <div
            class="float-circle float-circle--bottom"
            :style="{ backgroundColor: `${textPrimaryColor}80` }"
          />
          <div
            class="float-circle float-circle--right"
            :style="{ backgroundColor: textPrimaryColor }"
          />

          <div
            class="circle-img-wrap"
            :style="{ borderColor: textPrimaryColor }"
          >
            <img :src="currentStep.img" class="circle-img" />
           
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useI18n } from "vue-i18n";
import { useLandingTheme } from "@/composables/useLandingTheme";

import step1 from "@/assets/Landing/Step_1.png";
import step2 from "@/assets/Landing/Step_2.png";
import step3 from "@/assets/Landing/Step_3.png";
import step4 from "@/assets/Landing/Step_4.png";

interface StepItem {
  title: string;
  detail: string;
  img: string;
}

const { sectionBgColor, textPrimaryColor } = useLandingTheme();
const { t } = useI18n();

const stepUsage = ref<number>(1);

const stepUsageList = computed<StepItem[]>(() => [
  {
    title: t("landingHowToUse.step1Title"),
    detail: t("landingHowToUse.step1Body"),
    img: step1,
  },
  {
    title: t("landingHowToUse.step2Title"),
    detail: t("landingHowToUse.step2Body"),
    img: step2,
  },
  {
    title: t("landingHowToUse.step3Title"),
    detail: t("landingHowToUse.step3Body"),
    img: step3,
  },
  {
    title: t("landingHowToUse.step4Title"),
    detail: t("landingHowToUse.step4Body"),
    img: step4,
  },
]);

const currentStep = computed<StepItem>(
  () => stepUsageList.value[stepUsage.value - 1]
);

const dotsGrid = Array.from({ length: 20 }, (_, i) => ({
  x: (i % 5) * 22 + 10,
  y: Math.floor(i / 5) * 22 + 10,
}));
</script>

<style scoped>
.how-wrapper {
  padding: 64px 24px 48px 24px;
  margin-top: 48px;
}

.landing-section {
  max-width: 1180px;
  margin: 0 auto;
}

.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.step-list {
  display: flex;
  flex-direction: column;
}

.step-row {
  display: flex;
  align-items: flex-start;
  cursor: pointer;
  gap: 20px;
  min-height: 72px;
}

.step-connector-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.step-circle {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
  transition: background-color 0.25s ease, transform 0.2s ease;
  user-select: none;
}

.step-circle--active {
  transform: scale(1.08);
  box-shadow: 0 4px 16px rgba(47, 102, 230, 0.25);
}
.step-circle--inactive {
  color: inherit;
}

.step-line {
  width: 2px;
  flex: 1;
  min-height: 28px;
  margin: 4px 0;
  border-radius: 2px;
}

.step-content {
  padding-top: 10px;
  padding-bottom: 8px;
}

.step-title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  transition: color 0.2s;
  color: var(--landing-text-black);
}

.step-title--active {
  font-size: 20px;
  font-weight: 700;
}
.step-title--inactive {
  color: var(--landing-text-detail);
  font-weight: 500;
}

.step-detail {
  font-size: 14px;
  font-weight: 400;
  color: var(--landing-text-detail);
  line-height: 1.7;
  margin-top: 6px;
  max-width: 320px;
}

.image-area {
  position: relative;
  width: 500px;    
  height: 500px;   
  max-width: 100%;
  margin: 0 auto;
}

.circle-img-wrap {
  position: absolute;
  inset: 20px;
  border-radius: 50%;
  overflow: hidden;
  border: none;
  box-shadow: none;
}

.circle-img {
  width: 100%;
  height: 100%;
  object-fit: contain;  
}

.circle-overlay {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  pointer-events: none;
}

.dots {
  position: absolute;
  pointer-events: none;
}
.dots--tr {
  top: 0;
  right: 0;
}

.float-circle {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.float-circle--left {
  width: 24px;
  height: 24px;
  top: 38%;
  left: -8px;
}
.float-circle--bottom {
  width: 18px;
  height: 18px;
  bottom: 28px;
  left: 38%;
}
.float-circle--right {
  width: 36px;
  height: 36px;
  top: 12%;
  right: -10px;
}

.fadeInUp {
  animation: fadeInUp 1s ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate3d(0, 50%, 0);
  }
  to {
    opacity: 1;
    transform: translateZ(0);
  }
}

@media (max-width: 768px) {
  .two-col {
    grid-template-columns: 1fr;
  }
  .image-area {
    width: 280px;
    height: 280px;
  }
}

@media (max-width: 600px) {
  .step-title--active {
    font-size: 17px;
  }
  .step-detail {
    font-size: 13px;
  }
  .step-circle {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }
}
</style>
