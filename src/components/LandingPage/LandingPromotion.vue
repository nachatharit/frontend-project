<!-- <template>
  <div
    class="promo-wrapper fadeInUp"
    :style="{
      backgroundImage: `url(${bannerBg})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }"
  >
    <div class="landing-section">
      <div class="title-block">
        <div class="promo-main-title">
          <span class="title-green">WORK </span>
          <span class="title-blue">LIFE </span>
          <span class="title-green">CYCLE</span>
        </div>
        <p class="promo-subtitle">
          โพสต์งานครั้งเดียว เข้าถึงคนคุณภาพทั้งประเทศหาคนรวดเร็ว ได้งานทันทีv
          พร้อมให้บริการตลอด 24 ชั่วโมง
        </p>
      </div>

      <div class="two-col">
        <div class="col-img">
          <img :src="group1Img" class="promo-img" />
        </div>

        <div class="col-text">
          <div class="offer-title">ข้อเสนอพิเศษสำหรับผู้ประกอบการ</div>

          <div class="benefit-item">
            <img :src="checkIcon" class="check-icon" />
            <span class="benefit-text">
              ลงประกาศรับนักศึกษาฝึกงาน สหกิจศึกษา
              <span class="highlight-red">ฟรี!</span>
            </span>
          </div>

          <div class="benefit-item">
            <img :src="checkIcon" class="check-icon" />
            <span class="benefit-text">
              ลงประกาศงาน <span class="highlight-red">ฟรี!</span> ไม่จำกัด
            </span>
          </div>

          <div class="benefit-item">
            <img :src="checkIcon" class="check-icon" />
            <span class="benefit-text">
              ค้นหาประวัติผู้สมัคร <span class="highlight-red">ฟรี!</span> 30
              โปรไฟล์
            </span>
          </div>

          <p class="remark-text">
            <span class="remark">*</span>
            สิทธิประโยชน์ต่างๆอาจมีการเปลี่ยนแปลงขึ้นอยู่กับเงื่อนไขบริษัทกำหนด
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import group1Img from "@/assets/Landing/Group1.png";
import checkIcon from "@/assets/Landing/check_icon.png";
import bannerBg from "@/assets/Landing/Banner_2.png";

const emit = defineEmits<{ "goto-post-job": [] }>();
</script>

<style scoped>
.promo-wrapper {
  padding: 40px;
  border-radius: 24px;
  overflow: hidden; 
}

.landing-section {
  max-width: 1180px;
  margin: 0 auto;
}

.title-block {
  text-align: center;
  margin-bottom: 40px;
}

.promo-main-title {
  font-size: 52px;
  font-weight: 900;
  line-height: 1.2;
  letter-spacing: 3px;
}

.title-green {
  color: #4caf50;
}
.title-blue {
  color: #1565c0;
}

.promo-subtitle {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
  line-height: 1.7;
  margin-top: 12px;
}

.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.col-img {
  display: flex;
  justify-content: center;
}

.promo-img {
  width: 100%;
  max-width: 520px;
  object-fit: contain;
}

/* Right col */
.col-text {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.offer-title {
  font-size: 28px;
  font-weight: 900;

  color: #fff;
  -webkit-text-stroke: 2px #10964a;

  letter-spacing: 1px;
}
.benefit-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.check-icon {
  width: 28px;
  height: 28px;
  object-fit: contain;
  flex-shrink: 0;
}

.benefit-text {
  font-size: 16px;
  color: #1a1a1a;
  font-weight: 500;
}

.highlight-red {
  color: #ff4444;
  font-weight: 800;
}

.remark-text {
  font-size: 12px;
  color: #808080;
  margin-top: 4px;
}
.remark {
  color: #ff4444;
}

.fadeInUp {
  animation: fadeInUp 1s ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate3d(0, 40%, 0);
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
  .promo-main-title {
    font-size: 30px;
  }
  .promo-subtitle {
    font-size: 14px;
  }
  .offer-title {
    font-size: 18px;
  }
}
</style> -->
<template>
  <div class="promo-wrapper">
    <img :src="isMobile ? bannerMobileImg : bannerImg" class="banner-img" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import bannerImg from "@/assets/Landing/Banner_3.png";
import bannerMobileImg from "@/assets/Landing/Banner_4.png";

const isMobile = ref(window.innerWidth <= 768);

function handleResize() {
  isMobile.value = window.innerWidth <= 768;
}

onMounted(() => window.addEventListener("resize", handleResize));
onUnmounted(() => window.removeEventListener("resize", handleResize));
</script>

<style scoped>
.promo-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
}

.banner-img {
  width: 100%;
  max-width: 1320px;
  height: auto;
  display: block;
}
</style>
