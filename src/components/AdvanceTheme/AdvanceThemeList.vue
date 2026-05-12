<template>
    <div class="advance-theme-page pa-8 px-sm-16">
      <!-- Header -->
      <v-row no-gutters class="mb-6" align="center">
        <v-col cols="12" md="auto">
          <h2 class="page-title">{{ t("advanceThemeList.pageTitle") }}</h2>
          <p class="page-subtitle">{{ t("advanceThemeList.pageSubtitle") }}</p>
        </v-col>
        <v-col cols="12" md="auto" class="ml-md-auto mt-3 mt-md-0">
          <v-btn color="default_primary" elevation="0" @click="openCreateDialog">
            <v-icon start>mdi-plus</v-icon>
            {{ t("advanceThemeList.addNewTheme") }}
          </v-btn>
        </v-col>
      </v-row>
  
      <!-- Search -->
      <v-row no-gutters class="mb-4">
        <v-col cols="12" md="4">
          <v-text-field
            v-model="search"
            :placeholder="t('advanceThemeList.searchPlaceholder')"
            variant="outlined"
            density="compact"
            append-inner-icon="mdi-magnify"
            bg-color="#FFFFFF"
            clearable
            hide-details
          />
        </v-col>
      </v-row>
  
      <!-- Table -->
      <v-card elevation="0" border>
        <v-data-table
          :headers="headers"
          :items="filteredThemes"
          :items-per-page="10"
          :loading="loading"
          class="theme-table"
          :no-data-text="t('advanceThemeList.noData')"
          :loading-text="t('advanceThemeList.loading')"
        >
          <template #item.index="{ index }">
            <span>{{ index + 1 }}</span>
          </template>
  
          <template #item.domain="{ item }">
            <a
              v-if="item.domain"
              :href="item.domain"
              target="_blank"
              class="text-decoration-none text-primary"
            >
              {{ item.domain }}
            </a>
            <span v-else class="text-grey">-</span>
          </template>
  
          <template #item.is_deleted="{ item }">
            <v-chip
              size="small"
              :color="item.is_deleted === 0 ? '#E8F5E9' : '#FFEBEE'"
              :style="{ color: item.is_deleted === 0 ? '#388E3C' : '#D32F2F' }"
            >
              {{ item.is_deleted === 0 ? t("advanceThemeList.statusActive") : t("advanceThemeList.statusDeleted") }}
            </v-chip>
          </template>
  
          <template #item.updated_date="{ item }">
            {{ formatDate(item.updated_date) }}
          </template>
  
          <template #item.actions="{ item }">
            <v-btn icon size="small" variant="text" class="mr-1" @click="viewTheme(item)">
              <v-icon size="small">mdi-eye</v-icon>
            </v-btn>
            <v-btn icon size="small" variant="text" @click="editTheme(item)">
              <v-icon size="small">mdi-pencil</v-icon>
            </v-btn>
          </template>
        </v-data-table>
      </v-card>
  
      <!-- View Dialog -->
      <v-dialog v-model="viewDialog" max-width="700">
        <v-card v-if="selectedTheme" class="font-noto">
          <v-card-title class="pb-0 d-flex align-center">
            <span>{{ t("advanceThemeList.viewThemeDetails") }}</span>
            <v-spacer />
            <v-btn icon variant="text" @click="viewDialog = false">
              <v-icon>mdi-close</v-icon>
            </v-btn>
          </v-card-title>
          <v-card-text class="pt-4">
            <v-row>
              <v-col cols="12" sm="9">
                <v-row dense>
                  <v-col cols="12" sm="6">
                    <div class="caption text-grey">{{ t("advanceThemeList.siteName") }}</div>
                    <div class="font-weight-medium">{{ selectedTheme.site_name }}</div>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <div class="caption text-grey">{{ t("advanceThemeList.domain") }}</div>
                    <div>{{ selectedTheme.domain ?? "-" }}</div>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <div class="caption text-grey">{{ t("advanceThemeList.description") }}</div>
                    <div>{{ selectedTheme.description ?? "-" }}</div>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <div class="caption text-grey">{{ t("advanceThemeList.fontFamily") }}</div>
                    <div>{{ selectedTheme.font_family ?? "-" }}</div>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <div class="caption text-grey">{{ t("advanceThemeList.updatedAt") }}</div>
                    <div>{{ formatDate(selectedTheme.updated_date) }}</div>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <div class="caption text-grey">{{ t("advanceThemeList.createdBy") }}</div>
                    <div>{{ selectedTheme.created_by ?? "-" }}</div>
                  </v-col>
                </v-row>
              </v-col>
              <v-col v-if="selectedTheme.banner?.file_url" cols="12">
                <div class="caption text-grey mb-2">{{ t("advanceThemeList.banner") }}</div>
                <v-img
                  :src="selectedTheme.banner.file_url"
                  contain
                  max-height="120"
                  class="rounded"
                  style="border: 1px solid #e0e0e0"
                />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-dialog>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed, onMounted } from "vue";
  import { useRouter } from "vue-router";
  import { useI18n } from "vue-i18n";
  import { useThemeStore } from "@/stores/themeStore";
  import type { ThemeItem } from "@/types/types";
  
  // ─── Store & Router ───────────────────────────────────────────────
  const themeStore = useThemeStore();
  const router = useRouter();
  const { t, locale } = useI18n();
  
  // ─── State ────────────────────────────────────────────────────────
  const search = ref<string>("");
  const loading = ref<boolean>(false);
  const viewDialog = ref<boolean>(false);
  const selectedTheme = ref<ThemeItem | null>(null);
  
  // ─── Table headers ────────────────────────────────────────────────
  interface TableHeader {
    title: string;
    key: string;
    sortable: boolean;
  }
  
  const headers = computed<TableHeader[]>(() => [
    { title: t("advanceThemeList.no"),       key: "index",        sortable: false },
    { title: t("advanceThemeList.siteName"), key: "site_name",    sortable: true  },
    { title: t("advanceThemeList.domain"),   key: "domain",       sortable: false },
    { title: t("advanceThemeList.status"),   key: "is_deleted",   sortable: false },
    { title: t("advanceThemeList.updateAt"), key: "updated_date", sortable: true  },
    { title: t("advanceThemeList.manage"),   key: "actions",      sortable: false },
  ]);
  
  // ─── Computed ─────────────────────────────────────────────────────
  const themesList = computed<ThemeItem[]>(() => themeStore.themes_list ?? []);
  
  const filteredThemes = computed<ThemeItem[]>(() => {
    if (!search.value) return themesList.value;
    const q = search.value.toLowerCase();
    return themesList.value.filter((t) =>
      (t.site_name ?? "").toLowerCase().includes(q)
    );
  });
  
  // ─── Methods ──────────────────────────────────────────────────────
  function formatDate(dateStr?: string): string {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString(locale.value === "th" ? "th-TH" : locale.value === "zh" ? "zh-CN" : "en-US", {
      year:   "numeric",
      month:  "short",
      day:    "numeric",
      hour:   "2-digit",
      minute: "2-digit",
    });
  }
  
  function viewTheme(item: ThemeItem): void {
    selectedTheme.value = item;
    viewDialog.value = true;
  }
  
  function editTheme(item: ThemeItem): void {
    themeStore.selected_site_name = item.site_name;
    router.push({ name: "EditAdvanceThemes", params: { id: String(item.id) } });
  }
  
  function openCreateDialog(): void {
    router.push("/advance-themes/create");
  }

  function onSiteNameChange(siteName: string) {
  themeStore.selected_site_name = siteName;
  themeStore.getThemesList({ site_name: siteName });
}
  
  async function fetchThemes(): Promise<void> {
    loading.value = true;
    try {
      await themeStore.getThemesList({ site_name: themeStore.selected_site_name });
    } catch {
      themeStore.onAlerting({
        message_status: t("advanceThemeList.loadThemesFailed"),
        color: "#D1392B",
      });
    } finally {
      loading.value = false;
    }
  }
  
  onMounted(fetchThemes);
  </script>
  
  <style scoped>
  .advance-theme-page {
    font-family: "Noto Sans Thai", sans-serif !important;
  }
  .font-noto {
    font-family: "Noto Sans Thai", sans-serif !important;
  }
  .page-title {
    font-size: 24px;
    font-weight: 600;
    color: rgb(var(--v-theme-default_primary));
  }
  .page-subtitle {
    font-size: 14px;
    color: #636363;
    margin-bottom: 0;
  }
  .theme-table :deep(th) {
    font-family: "Noto Sans Thai", sans-serif !important;
    font-weight: 600 !important;
    color: #333 !important;
    background-color: #f5f5f5 !important;
  }
  .theme-table :deep(td) {
    font-family: "Noto Sans Thai", sans-serif !important;
  }
  </style>
