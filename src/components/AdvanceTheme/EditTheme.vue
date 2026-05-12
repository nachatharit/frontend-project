<template>
  <div class="edit-theme-page">
    <!-- Top Bar -->
    <div class="top-bar px-6 py-3 d-flex align-center">
      <v-btn
        icon
        size="small"
        class="mr-2"
        @click="goBack"
      >
        <v-icon>mdi-arrow-left</v-icon>
      </v-btn>
      <div v-if="themeData">
        <div class="page-title">{{ t("editTheme.pageTitle") }} — {{ themeData.site_name }}</div>
        <div class="page-subtitle">
          {{ themeData.description }} · {{ themeData.domain }}
        </div>
      </div>
      <div v-else>
        <div class="page-title">{{ t("editTheme.pageTitle") }}</div>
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
        :disabled="!themeData || loading"
        @click="confirmDialog = true"
      >
        {{ t("editTheme.save") }}
      </v-btn>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center py-16">
      <v-progress-circular indeterminate color="default_primary" size="48" />
      <div class="mt-4 text-grey">{{ t("editTheme.loading") }}</div>
    </div>

    <!-- Not found -->
    <div v-else-if="!themeData" class="text-center py-16 text-grey">
      <v-icon size="52" color="grey-lighten-2">mdi-alert-circle-outline</v-icon>
      <div class="mt-3">{{ t("editTheme.notFound") }}</div>
      <v-btn
        variant="text"
        color="default_primary"
        class="mt-2"
        @click="goBack"
      >
        {{ t("editTheme.backHome") }}
      </v-btn>
    </div>

    <!-- Content -->
    <div v-else class="content-wrapper">
      <div class="left-panel">
        <ThemeAccordionForm
          v-model="form"
          :file-previews="newFilePreviews"
          :existing-file-url="existingFileUrl"
          :is-edit="true"
          @file-uploaded="handleFileUploaded"
        />
      </div>
      <div class="right-panel">
  <ThemeLivePreviewAdmin
    v-if="isAdminTheme"
    :preview="preview"
    :file-previews="newFilePreviews"
    :existing-files="existingFiles"
  />
  <ThemeLivePreview
    v-else
    :preview="preview"
    :file-previews="newFilePreviews"
    :existing-files="existingFiles"
  />
</div>
    </div>

    <!-- Confirm Dialog -->
    <v-dialog v-model="confirmDialog" max-width="400">
      <v-card class="font-noto">
        <v-card-title style="font-size: 16px">{{ t("editTheme.confirmTitle") }}</v-card-title>
        <v-card-text>
          {{ t("editTheme.confirmMessage", { name: themeData?.site_name ?? '' }) }}
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="confirmDialog = false">{{ t("common.cancel") }}</v-btn>
          <v-btn
            color="default_primary"
            elevation="0"
            :loading="saving"
            @click="doSave"
          >
            {{ t("editTheme.save") }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { useThemeStore } from "@/stores/themeStore";
import api from "@/utils/api";
import ThemeAccordionForm from "./ThemeAccordionForm.vue";
import ThemeLivePreview from "./ThemeLivePreview.vue";
import ThemeLivePreviewAdmin from "./ThemeLivePreviewAdmin.vue";
import {
  type ThemeForm,
  type ThemeItem,
  type FileObject,
  type PreviewData,
  buildPreview,
} from "@/types/types";

const themeStore = useThemeStore();
const router = useRouter();
const route = useRoute();
const { t } = useI18n();

const loading = ref<boolean>(false);
const saving = ref<boolean>(false);
const confirmDialog = ref<boolean>(false);
const themeData = ref<ThemeItem | null>(null);

const newFilePreviews = ref<Record<string, string>>({});
const uploadedFileData = ref<Record<string, FileObject>>({});

const form = ref<ThemeForm>({
  site_name: "",
  description: "",
  domain: "",
  font_family: "",
  font_color: "#000000",
  theme_color: "#3498db",
  theme_primary: "",
  theme_primary_dark: "",
  theme_primary_light: "",
  theme_bg_primary: "",
  theme_bg_primary_dark: "",
  secondary_color: "",
  background_color: "",
  theme_colors: {},
  footer_data: {
    organization: "",
    coporation: "",
    address: "",
    email: "",
    phone: "",
    copy_right: "",
    description: "",
  },
  landing_page_order: [],
  hot_company_order: [],
  login_channels: [],
  login_position: "center",
  bookmark_enabled: true,
  urgent_work: { enabled: false, theme_allowed: [], type_work: [] },
  filter_adv_search: { enabled: false, filter: [] },
  filter_adv_search_dialog: { enabled: false, filter: [] },
});

const preview = ref<PreviewData>(buildPreview(form.value));
  const isAdminTheme = computed(() => 
  (form.value.site_name ?? "").toUpperCase().includes("_ADMIN")
);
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

const FILE_KEYS = [
  "logo",
  "icon",
  "banner",
  "footer_logo",
  "login_background",
  "register_background",
  "no_image_company",
  "no_image_job",
] as const;
type FileKey = (typeof FILE_KEYS)[number];

const existingFiles = computed<Record<string, string>>(() => {
  if (!themeData.value) return {};
  const result: Record<string, string> = {};
  FILE_KEYS.forEach((k) => {
    const val = themeData.value?.[k as FileKey];
    if (val?.file_url) result[k] = val.file_url;
  });
  return result;
});

function existingFileUrl(key: string): string | null {
  return existingFiles.value[key] ?? null;
}

function goBack(): void {
  router.push("/advance-themes");
}

function handleFileUploaded({ key, fileData }: { key: string; fileData: FileObject }): void {
  uploadedFileData.value[key] = fileData;
  if (fileData.file_url) {
    newFilePreviews.value = { ...newFilePreviews.value, [key]: fileData.file_url };
  }
}

async function loadTheme(): Promise<void> {
  loading.value = true;
  try {
    const themeId = route.params.id as string;
    if (!themeId) return;

    let found: ThemeItem | undefined;

    try {
      const res = await api.get(`/api/v2/themes/id/${themeId}`);
      const raw = res.data?.data;
      const item = Array.isArray(raw) ? raw[0] : raw;
      if (item && typeof item === "object" && "id" in item) {
        found = item as ThemeItem;
      }
    } catch {
    }

    if (!found) {
      let list: ThemeItem[] = themeStore.themes_list;
      if (!list?.length) {
        await themeStore.getThemesList({ site_name: themeStore.selected_site_name });
        list = themeStore.themes_list;
      }
      found = list.find((t) => String(t.id) === String(themeId));
    }

    if (!found) return;

    themeData.value = found;

    form.value = {
      site_name: found.site_name ?? "",
      description: found.description ?? "",
      domain: found.domain ?? "",
      font_family: found.font_family ?? "",
      font_color: found.font_color ?? "#000000",
      theme_color: found.theme_color ?? "#3498db",
      theme_primary: found.theme_primary ?? "",
      theme_primary_dark: found.theme_primary_dark ?? "",
      theme_primary_light: found.theme_primary_light ?? "",
      theme_bg_primary: found.theme_bg_primary ?? "",
      theme_bg_primary_dark: found.theme_bg_primary_dark ?? "",
      secondary_color: found.secondary_color ?? "",
      background_color: found.background_color ?? "",
      theme_colors: found.theme_colors ?? {},
      footer_data: found.footer_data
        ? JSON.parse(JSON.stringify(found.footer_data))
        : {
            organization: "",
            coporation: "",
            address: "",
            email: "",
            phone: "",
            copy_right: "",
            description: "",
          },
      landing_page_order: found.landing_page_order
        ? JSON.parse(JSON.stringify(found.landing_page_order))
        : [],
      hot_company_order: found.hot_company_order
        ? JSON.parse(JSON.stringify(found.hot_company_order))
        : [],
      login_channels: found.login_channels
        ? JSON.parse(JSON.stringify(found.login_channels))
        : [],
      login_position: found.login_position ?? "center",
      bookmark_enabled: found.bookmark_enabled ?? true,
      urgent_work: found.urgent_work
        ? JSON.parse(JSON.stringify(found.urgent_work))
        : { enabled: false, theme_allowed: [], type_work: [] },
      filter_adv_search: found.filter_adv_search
        ? JSON.parse(JSON.stringify(found.filter_adv_search))
        : { enabled: false, filter: [] },
      filter_adv_search_dialog: found.filter_adv_search_dialog
        ? JSON.parse(JSON.stringify(found.filter_adv_search_dialog))
        : { enabled: false, filter: [] },
    };

    preview.value = buildPreview(form.value);
  } catch {
    themeStore.onAlerting({
      message_status: "โหลดข้อมูลธีมไม่สำเร็จ",
      color: "#D1392B",
    });
  } finally {
    loading.value = false;
  }
}

async function doSave(): Promise<void> {
  if (!form.value.site_name) {
    themeStore.onAlerting({
      message_status: "กรุณากรอก Site Name",
      color: "#D1392B",
    });
    confirmDialog.value = false;
    return;
  }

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

    await api.put(`/api/v2/themes/${themeData.value!.id}`, payload);

    await themeStore.getThemesList();
    themeStore.onAlerting({ message_status: "บันทึกสำเร็จ", color: "#58A144" });
    confirmDialog.value = false;
    router.push("/advance-themes");
  } catch {
    themeStore.onAlerting({
      message_status: "บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง",
      color: "#D1392B",
    });
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  await loadTheme();
  await themeStore.getBannerAds(form.value.site_name || undefined);
});
</script>

<style scoped>
.edit-theme-page {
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
