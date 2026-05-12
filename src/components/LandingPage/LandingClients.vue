<template>
  <v-container class="landing-section pa-6 px-sm-10 pb-md-12 fadeInUp">
    <v-row no-gutters>
      <v-col cols="12" class="adjust-title">
        <span class="content-title">{{ t("landingClients.sectionTitle") }}</span>
      </v-col>
      <div class="mb-4 line-title"></div>
    </v-row>
    <v-row justify="center">
      <v-col
        v-for="client in clients"
        :key="client.href"
        cols="12"
        md="2"
        sm="3"
        class="d-flex justify-center"
      >
        <a :href="client.href" target="_blank">
          <img
            :src="client.img"
            style="height: 100px; max-width: 150px; object-fit: contain"
            class="client-logo"
          />
        </a>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import mkLogo from "@/assets/Landing/mk_logo.jpg";
import ktgsLogo from "@/assets/Landing/ktgs_logo.jpg";
import scgLogo from "@/assets/Landing/scg_logo.jpg";
import krungsriLogo from "@/assets/Landing/krungsri_logo.jpg";
import gunkulLogo from "@/assets/Landing/gunkul_logo.jpg";
import hondaLogo from "@/assets/Landing/honda_logo.jpg";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

interface Client {
  href: string;
  img: string;
}

const clients: Client[] = [
  {
    href: "https://worklifecycle.one.th/detailsjobs/169838048021512",
    img: mkLogo,
  },
  {
    href: "https://worklifecycle.one.th/detailsjobs/2715362406462602",
    img: ktgsLogo,
  },
  {
    href: "https://worklifecycle.one.th/detailsjobs/679253720892846",
    img: scgLogo,
  },
  {
    href: "https://worklifecycle.one.th/detailsjobs/86921490380833421",
    img: krungsriLogo,
  },
  {
    href: "https://worklifecycle.one.th/detailsjobs/1358635994440762",
    img: gunkulLogo,
  },
  {
    href: "https://worklifecycle.one.th/detailsjobs/2717715990487801",
    img: hondaLogo,
  },
];
</script>
<style scoped>
.landing-section {
  max-width: 1280px;
  margin: 0 auto;
}

.content-title {
  text-align: center;
  font-family: "Noto Sans Thai", sans-serif;
  font-size: 28px;
  font-weight: 700;
  line-height: 1.35;
}

.adjust-title {
  text-align: center;
}

.line-title {
  width: 72px;
  height: 5px;
  background-color: var(--landing-line-color);
  border-radius: 24px;
  margin: 0 auto;
}

.client-logo {
  filter: grayscale(65%) opacity(0.55);
  transition: filter 0.2s ease;
}

.client-logo:hover {
  filter: grayscale(0%) opacity(1);
}

.fadeInUp {
  animation: fadeInUp 1s ease;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    visibility: hidden;
    transform: translate3d(0, 50%, 0);
  }
  to {
    opacity: 1;
    visibility: visible;
    transform: translateZ(0);
  }
}

@media screen and (max-width: 600px) {
  .content-title {
    font-size: 22px;
    line-height: 30px;
    text-align: left;
  }
  .adjust-title {
    text-align: left !important;
  }
}
</style>
