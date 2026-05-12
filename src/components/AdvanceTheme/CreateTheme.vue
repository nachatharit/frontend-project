<template>
    <div class="create-theme-page">
      <!-- Top Bar -->
      <div class="top-bar px-6 py-3 d-flex align-center">
        <v-btn icon size="small" class="mr-2" @click="goBack">
          <v-icon>mdi-arrow-left</v-icon>
        </v-btn>
        <div>
          <div class="page-title">{{ t("createTheme.pageTitle") }}</div>
          <div class="page-subtitle">{{ t("createTheme.pageSubtitle") }}</div>
        </div>
        <v-spacer />
        <v-btn
          variant="outlined"
          color="grey-darken-1"
          class="mr-2"
          size="small"
         @click="goBack"
        >
          {{ t("common.cancel") }}
        </v-btn>
        <v-btn
          color="default_primary"
          elevation="0"
          size="small"
          :loading="saving"
          @click="submitForm"
        >
          <v-icon start size="x-small">mdi-plus</v-icon>{{ t("createTheme.createTheme") }}
        </v-btn>
      </div>
  
      <!-- Content -->
      <div class="content-wrapper">
        <div class="left-panel">
          <ThemeAccordionForm
            ref="formRef"
            v-model="form"
            :file-previews="filePreviews"
            :existing-file-url="() => null"
            @file-uploaded="handleFileUploaded"
          />
        </div>
        <div class="right-panel">
          <ThemeLivePreview
            :preview="preview"
            :file-previews="filePreviews"
            :existing-files="{}"
          />
        </div>
      </div>
  
      <!-- Confirm Dialog -->
      <v-dialog v-model="confirmDialog" max-width="400">
        <v-card class="font-noto">
          <v-card-title style="font-size: 16px">{{ t("createTheme.confirmTitle") }}</v-card-title>
          <v-card-text>
            {{ t("createTheme.confirmMessage", { name: form.site_name }) }}
          </v-card-text>
          <v-card-actions>
            <v-spacer />
            <v-btn variant="text" @click="confirmDialog = false">{{ t("common.cancel") }}</v-btn>
            <v-btn color="default_primary" elevation="0" :loading="saving" @click="doCreate">
              {{ t("common.create") }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, watch } from "vue";
  import { useRouter } from "vue-router";
  import { useI18n } from "vue-i18n";
  import { useThemeStore } from "@/stores/themeStore";
  import api from "@/utils/api";
  import ThemeAccordionForm from "./ThemeAccordionForm.vue";
  import ThemeLivePreview from "./ThemeLivePreview.vue";
  import {
    type ThemeForm,
    type FileObject,
    type PreviewData,
    DEFAULT_FORM,
    buildPreview,
  } from "@/types/types";
  
  // ─── Store & Router ───────────────────────────────────────────────
  const themeStore = useThemeStore();
  const router = useRouter();
  const { t } = useI18n();
  
  // ─── State ────────────────────────────────────────────────────────
  const saving = ref<boolean>(false);
  const confirmDialog = ref<boolean>(false);
  const formRef = ref<InstanceType<typeof ThemeAccordionForm> | null>(null);
  
  const filePreviews = ref<Record<string, string>>({});
  const uploadedFileData = ref<Record<string, FileObject>>({});
  
  const form = ref<ThemeForm>(JSON.parse(JSON.stringify(DEFAULT_FORM)));
  const preview = ref<PreviewData>(buildPreview(form.value));
  
  // ─── Watch ────────────────────────────────────────────────────────
  let debounceTimer: ReturnType<typeof setTimeout>;
  watch(
    form,
    () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        preview.value = buildPreview(form.value);
      }, 300);
    },
    { deep: true }
  );
  
  // ─── Methods ──────────────────────────────────────────────────────
  function handleFileUploaded({ key, fileData }: { key: string; fileData: FileObject }): void {
    uploadedFileData.value[key] = fileData;
    if (fileData.file_url) {
      filePreviews.value = { ...filePreviews.value, [key]: fileData.file_url };
    }
  }
  
  async function submitForm(): Promise<void> {
    if (!form.value.site_name) {
      themeStore.onAlerting({ message_status: t("createTheme.siteNameRequired"), color: "#D1392B" });
      return;
    }
    confirmDialog.value = true;
  }


  function goBack(): void {
  router.push("/advance-themes");
}
  
  async function doCreate(): Promise<void> {
    saving.value = true;
    try {
      const payload = {
        ...form.value,
        landing_page_order: form.value.landing_page_order.map((item, idx) => ({
          ...item,
          id: idx + 1,
        })),
        hot_company_order: form.value.hot_company_order.map((item, idx) => ({
          ...item,
          id: idx + 1,
        })),
        ...uploadedFileData.value,
      };
  
      await api.post("/api/v2/themes", payload);
  
      await themeStore.getThemesList({ site_name: themeStore.selected_site_name });
      themeStore.onAlerting({ message_status: t("createTheme.createSuccess"), color: "#58A144" });
      confirmDialog.value = false;
      router.push("/advance-themes");
    } catch {
      themeStore.onAlerting({ message_status: t("createTheme.createFailed"), color: "#D1392B" });
    } finally {
      saving.value = false;
    }
  }
  </script>
  
  <style scoped>
  .create-theme-page {
    font-family: "Noto Sans Thai", sans-serif !important;
    min-height: 100vh;
    background: #f7f8fa;
    display: flex;
    flex-direction: column;
  }
  .font-noto {
    font-family: "Noto Sans Thai", sans-serif !important;
  }
  .top-bar {
    background: #fff;
    border-bottom: 1px solid #eee;
    position: sticky;
    top: 0;
    z-index: 10;
  }
  .page-title {
    font-size: 16px;
    font-weight: 700;
    color: #222;
    line-height: 1.2;
  }
  .page-subtitle {
    font-size: 12px;
    color: #999;
  }
  .content-wrapper {
    display: flex;
    flex: 1;
    overflow: hidden;
  }
  .left-panel {
    width: 55%;
    min-width: 340px;
    overflow-y: auto;
    padding: 14px;
    border-right: 1px solid #eee;
  }
  .right-panel {
    flex: 1;
    overflow-y: auto;
    padding: 14px;
    background: #f0f2f5;
  }
  </style>
