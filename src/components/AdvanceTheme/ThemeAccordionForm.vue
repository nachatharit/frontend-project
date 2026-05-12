<template>
  <v-form class="theme-tab-form">
    <!-- Tab Navigation -->
    <div class="tab-nav">
      <button
        v-for="tab in TABS"
        :key="tab.id"
        type="button"
        class="tab-btn"
        :class="{ 'tab-btn--active': activeTab === tab.id }"
        :style="activeTab === tab.id ? { borderLeftColor: tab.color, color: tab.color } : {}"
        @click="activeTab = tab.id"
      >
        <v-icon :color="activeTab === tab.id ? tab.color : '#999'" size="16" class="mr-2">{{ tab.icon }}</v-icon>
        {{ tab.label }}
      </button>
    </div>

    <!-- ── Tab 1: ข้อมูลทั่วไป ──────────────────────────────── -->
    <div v-show="activeTab === 1" class="tab-content">
      <div class="section-title">ข้อมูลทั่วไป</div>

      <label class="fl">Site Name <span class="text-red">*</span></label>
      <v-text-field
        v-model="form.site_name"
        variant="outlined" density="compact" bg-color="#fff"
        placeholder="เช่น WLC, MOPH, KKU"
        :rules="[(v: string) => !!v || 'จำเป็นต้องกรอก']"
        class="mb-3"
      />

      <label class="fl">Description</label>
      <v-text-field
        v-model="form.description"
        variant="outlined" density="compact" bg-color="#fff"
        placeholder="คำอธิบายธีม"
        class="mb-3"
      />

      <label class="fl">Domain</label>
      <v-text-field
        v-model="form.domain"
        variant="outlined" density="compact" bg-color="#fff"
        placeholder="https://example.com"
        class="mb-3"
      />

      <label class="fl">Font Family</label>
      <v-select
        v-model="form.font_family"
        :items="FONT_OPTIONS"
        variant="outlined" density="compact" bg-color="#fff"
        class="mb-3"
      />
      <v-text-field
        v-if="form.font_family === '__custom__'"
        v-model="customFont"
        variant="outlined" density="compact" bg-color="#fff"
        placeholder="เช่น 'Noto Sans Thai', sans-serif"
        class="mb-3"
        @update:model-value="form.font_family = customFont"
      />

   
    </div>

    <div v-show="activeTab === 2" class="tab-content">

      <!-- <div class="color-section-header">
        <div class="color-section-dot" style="background:#9c27b0" />
        <span class="section-title mb-0">สีหลัก</span>
      </div>
      <div class="palette-strip mb-3 mt-2">
        <div
          v-for="ck in MAIN_COLOR_KEYS" :key="ck.key"
          class="palette-chip"
          :style="{ background: (form[ck.key as keyof ThemeForm] as string) || '#eee' }"
          :title="ck.label"
        />
      </div>
      <v-row dense>
        <v-col v-for="ck in MAIN_COLOR_KEYS" :key="ck.key" cols="6">
          <label class="fl">{{ ck.label }}</label>
          <div class="color-row mb-3">
            <div
              class="color-swatch"
              :style="{ background: (form[ck.key as keyof ThemeForm] as string) || '#eee' }"
              @click="triggerColorPicker(ck.key)"
            />
            <v-text-field
              :model-value="form[ck.key as keyof ThemeForm] as string"
              @update:model-value="(v: string) => setFormColor(ck.key, v)"
              variant="outlined" density="compact" hide-details bg-color="#fff"
              placeholder="#000000" style="max-width: 130px"
            />
            <input
              :ref="(el) => setColorPickerRef(ck.key, el as HTMLInputElement)"
              type="color"
              :value="(form[ck.key as keyof ThemeForm] as string) || '#000000'"
              class="hidden-color-input"
              @input="(e: Event) => setFormColor(ck.key, (e.target as HTMLInputElement).value)"
            />
          </div>
        </v-col>
      </v-row>

      <div class="divider-line my-4" /> -->

      <div class="color-section-header mb-2">
        <div class="color-section-dot" style="background:#ff9800" />
        <span class="section-title mb-0">Theme Colors Extended</span>
        <v-chip size="x-small" color="orange-lighten-4" style="color:#e65100;margin-left:8px">
          {{ THEME_COLOR_KEYS.length }} สี
        </v-chip>
      </div>

      <div class="palette-strip mb-3">
        <div
          v-for="ck in THEME_COLOR_KEYS" :key="ck.key"
          class="palette-chip"
          :style="{ background: themeColorsMap[ck.key] || '#eee' }"
          :title="ck.label"
        />
      </div>

      <v-row dense>
        <v-col v-for="ck in THEME_COLOR_KEYS" :key="ck.key" cols="6">
          <label class="fl">{{ ck.label }}</label>
          <div class="color-row mb-3">
            <div
              class="color-swatch"
              :style="{ background: themeColorsMap[ck.key] || '#eee' }"
              @click="triggerColorPicker('tc__' + ck.key)"
            />
            <v-text-field
              :model-value="themeColorsMap[ck.key] || ''"
              @update:model-value="(v: string) => setThemeColor(ck.key, v)"
              variant="outlined" density="compact" hide-details bg-color="#fff"
              placeholder="#000000" style="max-width: 130px"
            />
            <input
              :ref="(el) => setColorPickerRef('tc__' + ck.key, el as HTMLInputElement)"
              type="color"
              :value="themeColorsMap[ck.key] || '#000000'"
              class="hidden-color-input"
              @input="(e: Event) => setThemeColor(ck.key, (e.target as HTMLInputElement).value)"
            />
          </div>
        </v-col>
      </v-row>
    </div>

    <div v-show="activeTab === 3" class="tab-content">
      <div class="section-title">รูปภาพ / ไฟล์</div>

      <v-row dense>
        <v-col v-for="ff in FILE_FIELDS" :key="ff.key" cols="6">
          <label class="fl">{{ ff.label }}</label>
          <div
            class="upload-box"
            :class="{ 'upload-box--uploading': uploading.has(ff.key), 'upload-box--error': uploadErrors.has(ff.key) }"
            @click="!uploading.has(ff.key) && triggerFileInput(ff.key)"
          >
            <!-- Loading overlay -->
            <div v-if="uploading.has(ff.key)" class="upload-loading">
              <v-progress-circular indeterminate color="teal" size="28" />
              <span class="text-caption text-grey mt-2">กำลังอัปโหลด...</span>
            </div>

            <template v-else>
              <v-img
                v-if="localPreviews[ff.key]"
                :src="localPreviews[ff.key]"
                contain max-height="72" class="rounded"
              />
              <v-img
                v-else-if="existingFileUrl(ff.key)"
                :src="existingFileUrl(ff.key) ?? undefined"
                contain max-height="72" class="rounded"
              />
              <div v-else class="upload-empty">
                <v-icon :color="uploadErrors.has(ff.key) ? 'error' : 'grey-lighten-2'" size="26">
                  {{ uploadErrors.has(ff.key) ? 'mdi-alert-circle-outline' : 'mdi-cloud-upload-outline' }}
                </v-icon>
                <span class="text-caption mt-1" :class="uploadErrors.has(ff.key) ? 'text-error' : 'text-grey'">
                  {{ uploadErrors.has(ff.key) ? 'อัปโหลดไม่สำเร็จ — คลิกลองใหม่' : 'คลิกเพื่ออัปโหลด' }}
                </span>
              </div>
              <div v-if="localPreviews[ff.key] || existingFileUrl(ff.key)" class="upload-overlay">
                <v-icon color="white" size="18">mdi-pencil</v-icon>
              </div>
            </template>
          </div>
          <input
            :ref="(el) => setFileInputRef(ff.key, el as HTMLInputElement)"
            type="file" accept="image/*" style="display:none"
            @change="(e: Event) => handleFileChange(e, ff.key)"
          />
        </v-col>
      </v-row>
    </div>

    <div v-show="activeTab === 4" class="tab-content">
      <div class="section-title">Footer Data</div>

      <v-row dense>
        <v-col cols="12">
          <label class="fl">Organization</label>
          <v-text-field v-model="form.footer_data.organization" variant="outlined" density="compact" bg-color="#fff" class="mb-3" />
        </v-col>
        <v-col cols="12">
          <label class="fl">Corporation</label>
          <v-text-field v-model="form.footer_data.coporation" variant="outlined" density="compact" bg-color="#fff" class="mb-3" />
        </v-col>
        <v-col cols="12">
          <label class="fl">Address</label>
          <v-textarea v-model="form.footer_data.address" variant="outlined" density="compact" rows="2" bg-color="#fff" class="mb-3" />
        </v-col>
        <v-col cols="6">
          <label class="fl">Email</label>
          <v-text-field v-model="form.footer_data.email" variant="outlined" density="compact" bg-color="#fff" class="mb-3" />
        </v-col>
        <v-col cols="6">
          <label class="fl">Phone</label>
          <v-text-field v-model="form.footer_data.phone" variant="outlined" density="compact" bg-color="#fff" class="mb-3" />
        </v-col>
        <v-col cols="12">
          <label class="fl">Copyright</label>
          <v-text-field v-model="form.footer_data.copy_right" variant="outlined" density="compact" bg-color="#fff" class="mb-3" />
        </v-col>
        <v-col cols="12">
          <label class="fl">Description</label>
          <v-textarea v-model="form.footer_data.description" variant="outlined" density="compact" rows="2" bg-color="#fff" />
        </v-col>
      </v-row>
    </div>

    <!-- ── Tab 5: Layout ────────────────────────────────────── -->
    <div v-show="activeTab === 5" class="tab-content">
      <!-- Landing Page Order -->
      <div class="section-title">Landing Page Order</div>
      <div class="d-flex justify-space-between align-center mb-3">
        <span class="text-caption text-grey"><v-icon size="x-small">mdi-drag-variant</v-icon> ลากเพื่อเรียงลำดับ</span>
        <v-btn size="x-small" variant="outlined" color="default_primary" @click="addLandingItem">
          <v-icon size="x-small" start>mdi-plus</v-icon>เพิ่ม
        </v-btn>
      </div>

      <draggable
        v-model="form.landing_page_order"
        handle=".lp-drag" ghost-class="drag-ghost" :animation="180" item-key="id"
      >
        <template #item="{ element: item, index: idx }: { element: LandingPageItem, index: number }">
          <div class="lp-row mb-2">
            <div class="lp-drag px-2 d-flex align-center">
              <v-icon color="grey-lighten-1" size="16">mdi-drag-vertical</v-icon>
            </div>
            <div class="lp-idx">{{ idx + 1 }}</div>
            <div class="flex-grow-1 pa-2">
              <v-row dense>
                <v-col cols="12" sm="5">
                  <v-select v-model="item.component" :items="LANDING_COMPONENT_OPTIONS" variant="outlined" density="compact" hide-details placeholder="Component" bg-color="#fff" />
                </v-col>
                <v-col cols="6" sm="3">
                  <v-select v-model="item.type" :items="['section', 'dialog', 'banner']" variant="outlined" density="compact" hide-details bg-color="#fff" />
                </v-col>
                <v-col cols="6" sm="4">
                  <v-combobox v-model="item.theme_allowed" :items="THEME_ALLOWED_OPTIONS" variant="outlined" density="compact" hide-details multiple chips closable-chips placeholder="themes" bg-color="#fff" />
                </v-col>
              </v-row>
            </div>
            <div class="d-flex align-center pr-2" style="gap:2px;flex-shrink:0">
              <v-switch v-model="item.enabled" color="success" inset density="compact" hide-details class="mt-0 pt-0" />
              <v-btn icon size="x-small" @click="removeLandingItem(idx)">
                <v-icon size="small" color="grey">mdi-close</v-icon>
              </v-btn>
            </div>
          </div>
        </template>
      </draggable>
      <div v-if="!form.landing_page_order.length" class="empty-hint">
        <v-icon color="grey-lighten-2">mdi-playlist-plus</v-icon>
        <div class="text-caption mt-1">กด "เพิ่ม" เพื่อเพิ่ม component</div>
      </div>

      <div class="divider-line my-4" />

      <div class="section-title">Hot Company Tabs</div>
      <div class="d-flex justify-space-between align-center mb-3">
        <span class="text-caption text-grey"><v-icon size="x-small">mdi-drag-variant</v-icon> ลากเพื่อเรียงลำดับ</span>
        <v-btn size="x-small" variant="outlined" color="orange-darken-1" @click="addHotTab">
          <v-icon size="x-small" start>mdi-plus</v-icon>เพิ่ม Tab
        </v-btn>
      </div>

      <draggable
        v-model="form.hot_company_order"
        handle=".lp-drag" ghost-class="drag-ghost" :animation="180" item-key="id"
      >
        <template #item="{ element: item, index: idx }: { element: HotCompanyItem, index: number }">
          <div class="lp-row mb-2">
            <div class="lp-drag px-2 d-flex align-center">
              <v-icon color="grey-lighten-1" size="16">mdi-drag-vertical</v-icon>
            </div>
            <div class="lp-idx" style="background:#ff9800">{{ idx + 1 }}</div>
            <div class="flex-grow-1 pa-2">
              <v-row dense>
                <v-col cols="12" sm="7">
                  <v-text-field v-model="item.tab" variant="outlined" density="compact" hide-details placeholder="ชื่อ Tab" bg-color="#fff" />
                </v-col>
                <v-col cols="12" sm="5">
                  <v-combobox v-model="item.theme_allowed" :items="THEME_ALLOWED_OPTIONS" variant="outlined" density="compact" hide-details multiple chips closable-chips placeholder="themes" bg-color="#fff" />
                </v-col>
              </v-row>
            </div>
            <div class="d-flex align-center pr-2" style="gap:2px;flex-shrink:0">
              <v-switch v-model="item.enabled" color="success" inset density="compact" hide-details class="mt-0 pt-0" />
              <v-btn icon size="x-small" @click="removeHotTab(idx)">
                <v-icon size="small" color="grey">mdi-close</v-icon>
              </v-btn>
            </div>
          </div>
        </template>
      </draggable>
    </div>

    <div v-show="activeTab === 6" class="tab-content">
      <div class="section-title">Login</div>

      <div class="feature-card mb-3">
        <div class="feature-card-header">
          <v-icon size="16" color="blue" class="mr-2">mdi-login</v-icon>
          <span class="fw600">Login Channels</span>
        </div>
        <div class="feature-card-body">
          <div v-for="ch in form.login_channels" :key="ch.id" class="toggle-row">
            <div>
              <div class="fw600" style="font-size:13px">{{ ch.type }}</div>
            </div>
            <div class="d-flex align-center" style="gap:6px">
              <span class="text-caption" :class="ch.enabled ? 'text-success' : 'text-grey'">
                {{ ch.enabled ? 'เปิด' : 'ปิด' }}
              </span>
              <v-switch v-model="ch.enabled" color="success" inset density="compact" hide-details class="mt-0 pt-0" />
            </div>
          </div>
          <div class="mt-3">
            <label class="fl">Login Position</label>
            <v-select
              v-model="form.login_position"
              :items="[{ title:'กลาง', value:'center' }, { title:'ซ้าย', value:'left' }, { title:'ขวา', value:'right' }]"
              variant="outlined" density="compact" bg-color="#fff" hide-details
            />
          </div>
        </div>
      </div>

      <div class="feature-card mb-3">
        <div class="toggle-row pa-3">
          <div>
            <div class="fw600" style="font-size:13px">Bookmark</div>
            <div class="text-caption text-grey">อนุญาตให้ผู้ใช้ bookmark งาน</div>
          </div>
          <v-switch v-model="form.bookmark_enabled" color="success" inset hide-details class="mt-0 pt-0" />
        </div>
      </div>

      <div class="section-title mt-4">งานด่วน (Urgent Work)</div>
      <div class="feature-card mb-3">
        <div class="toggle-row pa-3" style="border-bottom:1px solid #f0f0f0">
          <div class="fw600" style="font-size:13px">เปิดใช้งาน</div>
          <v-switch v-model="form.urgent_work.enabled" color="success" inset density="compact" hide-details class="mt-0 pt-0" />
        </div>
        <div class="feature-card-body">
          <label class="fl">Theme Allowed</label>
          <v-combobox
            v-model="form.urgent_work.theme_allowed"
            :items="THEME_ALLOWED_OPTIONS"
            variant="outlined" density="compact" multiple chips closable-chips bg-color="#fff" class="mb-3"
          />
          <label class="fl">ประเภทงาน</label>
          <div v-for="tw in form.urgent_work.type_work" :key="tw.id" class="lp-row mb-2">
            <div class="lp-idx ml-2" style="background:#f44336">{{ tw.id }}</div>
            <div class="flex-grow-1 pa-2">
              <v-text-field v-model="tw.name" variant="outlined" density="compact" hide-details bg-color="#fff" />
            </div>
            <div class="d-flex align-center pr-3">
              <v-switch v-model="tw.enabled" color="success" inset density="compact" hide-details class="mt-0 pt-0" />
            </div>
          </div>
        </div>
      </div>

      <div class="section-title mt-4">Filter Advanced Search</div>
      <div class="feature-card mb-3">
        <div class="toggle-row pa-3" style="border-bottom:1px solid #f0f0f0">
          <div>
            <div class="fw600" style="font-size:13px">Filter (Sidebar)</div>
          </div>
          <v-switch v-model="form.filter_adv_search.enabled" color="success" inset density="compact" hide-details class="mt-0 pt-0" />
        </div>
        <div class="feature-card-body">
          <div v-for="f in form.filter_adv_search.filter" :key="f.id" class="lp-row mb-2">
            <div class="lp-idx ml-2" style="background:#9c27b0">{{ f.id }}</div>
            <div class="flex-grow-1 pa-2">
              <v-text-field v-model="f.name" variant="outlined" density="compact" hide-details bg-color="#fff" />
            </div>
            <div class="d-flex align-center pr-3">
              <v-switch v-model="f.enabled" color="success" inset density="compact" hide-details class="mt-0 pt-0" />
            </div>
          </div>
        </div>
      </div>

      <div class="feature-card mb-3">
        <div class="toggle-row pa-3" style="border-bottom:1px solid #f0f0f0">
          <div>
            <div class="fw600" style="font-size:13px">Filter (Dialog)</div>
          </div>
          <v-switch v-model="form.filter_adv_search_dialog.enabled" color="success" inset density="compact" hide-details class="mt-0 pt-0" />
        </div>
        <div class="feature-card-body">
          <div v-for="f in form.filter_adv_search_dialog.filter" :key="f.id" class="lp-row mb-2">
            <div class="lp-idx ml-2" style="background:#673ab7">{{ f.id }}</div>
            <div class="flex-grow-1 pa-2">
              <v-text-field v-model="f.name" variant="outlined" density="compact" hide-details bg-color="#fff" />
            </div>
            <div class="d-flex align-center pr-3">
              <v-switch v-model="f.enabled" color="success" inset density="compact" hide-details class="mt-0 pt-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </v-form>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import draggable from "vuedraggable";
import api from "@/utils/api";
import type { ThemeForm, LandingPageItem, HotCompanyItem, FileObject } from "@/types/types";

interface Props {
  modelValue: ThemeForm;
  filePreviews?: Record<string, string>;
  existingFileUrl?: (key: string) => string | null;
  isEdit?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  filePreviews: () => ({}),
  existingFileUrl: () => () => null,
  isEdit: false,
});

const emit = defineEmits<{
  "update:modelValue": [value: ThemeForm];
  "file-uploaded": [payload: { key: string; fileData: FileObject }];
}>();

const form = computed<ThemeForm>({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const activeTab = ref<number>(1);

interface Tab { id: number; label: string; icon: string; color: string }
const TABS: Tab[] = [
  { id: 1, label: "ข้อมูลทั่วไป",  icon: "mdi-information-outline",      color: "#03BAA6" },
  { id: 2, label: "สีธีม",          icon: "mdi-palette-outline",           color: "#9c27b0" },
  { id: 3, label: "รูปภาพ",         icon: "mdi-image-multiple-outline",    color: "#2196f3" },
  { id: 4, label: "Footer",         icon: "mdi-page-layout-footer",        color: "#607d8b" },
  { id: 5, label: "Layout",         icon: "mdi-view-dashboard-edit-outline", color: "#e91e63" },
  { id: 6, label: "Features",       icon: "mdi-cog-outline",               color: "#ff9800" },
];

const FONT_OPTIONS = [
  "Arial, sans-serif",
  "'Noto Sans Thai', sans-serif",
  "'Sarabun', sans-serif",
  "'Kanit', sans-serif",
  "'Prompt', sans-serif",
  "Georgia, serif",
  "__custom__",
];
const customFont = ref<string>("");

const themeColorsMap = ref<Record<string, string>>(
  { ...(props.modelValue.theme_colors as Record<string, string> ?? {}) }
);

watch(themeColorsMap, (val) => {
  form.value.theme_colors = { ...val };
}, { deep: true });

function setThemeColor(key: string, value: string): void {
  themeColorsMap.value = { ...themeColorsMap.value, [key]: value };
}

interface ThemeColorKey { key: string; label: string }
const THEME_COLOR_KEYS: ThemeColorKey[] = [
  { key: "theme_primary",          label: "Primary"            },
  { key: "theme_primary_dark",     label: "Primary Dark"       },
  { key: "theme_primary_light",    label: "Primary Light"      },
  { key: "theme_bg_primary",       label: "BG Primary"         },
  { key: "theme_bg_primary_dark",  label: "BG Primary Dark"    },
  { key: "theme_secondary",        label: "Secondary"          },
  { key: "theme_secondary_light",  label: "Secondary Light"    },
  { key: "theme_primary_2",        label: "Primary 2"          },
  { key: "theme_primary_light_2",  label: "Primary Light 2"    },
  { key: "theme_primary_dark_2",   label: "Primary Dark 2"     },
  { key: "theme_bg_primary_2",     label: "BG Primary 2"       },
  { key: "theme_bg_secondary",     label: "BG Secondary"       },
  { key: "theme_secondary_light_2",label: "Secondary Light 2"  },
  { key: "theme_bg_primary_dark_2",label: "BG Primary Dark 2"  },
];

const colorPickerRefs = ref<Record<string, HTMLInputElement>>({});

function setColorPickerRef(key: string, el: HTMLInputElement | null): void {
  if (el) colorPickerRefs.value[key] = el;
}

function triggerColorPicker(key: string): void {
  colorPickerRefs.value[key]?.click();
}

function setFormColor(key: string, value: string): void {
  (form.value as unknown as Record<string, string>)[key] = value;
}

const fileInputRefs = ref<Record<string, HTMLInputElement>>({});
const localPreviews = ref<Record<string, string>>({});
const uploading = ref<Set<string>>(new Set());
const uploadErrors = ref<Set<string>>(new Set());

function setFileInputRef(key: string, el: HTMLInputElement | null): void {
  if (el) fileInputRefs.value[key] = el;
}

function triggerFileInput(key: string): void {
  fileInputRefs.value[key]?.click();
}

async function handleFileChange(e: Event, key: string): Promise<void> {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;

  localPreviews.value[key] = URL.createObjectURL(file);
  uploading.value = new Set([...uploading.value, key]);
  uploadErrors.value.delete(key);
  uploadErrors.value = new Set(uploadErrors.value);

  try {
    const fd = new FormData();
    fd.append("file", file);
    const res = await api.post("/api/v1/file/public/file-upload", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    const fileData: FileObject = res.data?.data ?? res.data;
    emit("file-uploaded", { key, fileData });
  } catch {
    uploadErrors.value = new Set([...uploadErrors.value, key]);
    localPreviews.value[key] = "";
  } finally {
    uploading.value.delete(key);
    uploading.value = new Set(uploading.value);
    if (fileInputRefs.value[key]) fileInputRefs.value[key].value = "";
  }
}

function addLandingItem(): void {
  form.value.landing_page_order.push({
    id: form.value.landing_page_order.length + 1,
    component: "",
    theme_allowed: ["ALL"],
    type: "section",
    enabled: true,
  });
}

function removeLandingItem(idx: number): void {
  form.value.landing_page_order.splice(idx, 1);
}

function addHotTab(): void {
  form.value.hot_company_order.push({
    id: form.value.hot_company_order.length + 1,
    tab: "",
    theme_allowed: ["ALL"],
    icon: { file_url: "", file_name: "", file_path: "" },
    enabled: true,
  });
}

function removeHotTab(idx: number): void {
  form.value.hot_company_order.splice(idx, 1);
}


const THEME_ALLOWED_OPTIONS: string[] = [
  "ALL", "DEFAULT", "WLC", "MOPH", "KKU", "NIEMS", "UTCC", "SPU", "SUT",
];

const LANDING_COMPONENT_OPTIONS: string[] = [
  "HotCompanyComponent",
  "JobMatchingComponent",
  "JobCategoryComponent",
  "BannerAds",
  "NewsSection",
  "DialogConsent",
];

interface ColorKey { key: string; label: string }
const MAIN_COLOR_KEYS: ColorKey[] = [
  { key: "theme_primary",       label: "Primary"         },
  { key: "theme_primary_dark",  label: "Primary Dark"    },
  { key: "theme_primary_light", label: "Primary Light"   },
  { key: "theme_bg_primary",    label: "BG Primary"      },
  { key: "theme_bg_primary_dark", label: "BG Primary Dark" },
  { key: "secondary_color",     label: "Secondary"       },
  { key: "font_color",          label: "Font Color"      },
  { key: "theme_color",         label: "Theme Color"     },
  { key: "background_color",    label: "Background"      },
];

interface FileField { key: string; label: string }
const FILE_FIELDS: FileField[] = [
  { key: "logo",                label: "Logo"              },
  { key: "icon",                label: "Icon / Favicon"    },
  { key: "banner",              label: "Banner"            },
  { key: "footer_logo",         label: "Footer Logo"       },
  { key: "login_background",    label: "Login Background"  },
  { key: "register_background", label: "Register Background" },
  { key: "no_image_company",    label: "No Image Company"  },
  { key: "no_image_job",        label: "No Image Job"      },
];
</script>

<style scoped>
.theme-tab-form {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.tab-nav {
  display: flex;
  gap: 2px;
  padding: 10px 10px 0;
  background: #f7f8fa;
  border-bottom: 1.5px solid #e8e8e8;
  flex-wrap: wrap;
}

.tab-btn {
  display: flex;
  align-items: center;
  padding: 7px 14px;
  border: none;
  background: transparent;
  border-bottom: 2px solid transparent;
  border-radius: 6px 6px 0 0;
  font-size: 12.5px;
  font-weight: 500;
  color: #888;
  cursor: pointer;
  transition: color 0.15s, background 0.15s;
  white-space: nowrap;
  margin-bottom: -1.5px;
}

.tab-btn:hover {
  background: #fff;
  color: #555;
}

.tab-btn--active {
  background: #fff;
  border-left: 3px solid;
  font-weight: 600;
  border-bottom: 2px solid #fff;
}

.tab-content {
  padding: 16px;
  flex: 1;
  overflow-y: auto;
}

.section-title {
  font-size: 13px;
  font-weight: 700;
  color: #333;
  margin-bottom: 12px;
  padding-bottom: 6px;
  border-bottom: 1px solid #f0f0f0;
}

.color-section-header {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-bottom: 6px;
  border-bottom: 1px solid #f0f0f0;
}

.color-section-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.palette-strip {
  display: flex;
  gap: 6px;
  height: 24px;
  border-radius: 8px;
  overflow: hidden;
}

.palette-chip {
  flex: 1;
  border-radius: 4px;
  border: 1px solid rgba(0,0,0,0.06);
  cursor: default;
  transition: transform 0.15s;
}
.palette-chip:hover { transform: scaleY(1.2); }

.color-row {
  display: flex;
  align-items: center;
  gap: 6px;
}

.color-swatch {
  width: 36px;
  height: 36px;
  border-radius: 7px;
  border: 1px solid rgba(0,0,0,0.1);
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.15s;
}
.color-swatch:hover { transform: scale(1.1); }

.hidden-color-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
  width: 0;
  height: 0;
}

.upload-box {
  position: relative;
  border: 2px dashed #e0e0e0;
  border-radius: 10px;
  padding: 10px;
  cursor: pointer;
  text-align: center;
  min-height: 88px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: border-color 0.15s, background 0.15s;
  margin-bottom: 12px;
  overflow: hidden;
}
.upload-box:hover { border-color: #03baa6; background: #f0fffe; }
.upload-box--uploading { border-color: #03baa6 !important; background: #f0fffe; cursor: default; }
.upload-box--error { border-color: #f44336 !important; }

.upload-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 72px;
}

.upload-empty { display: flex; flex-direction: column; align-items: center; }

.upload-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.15s;
}
.upload-box:hover .upload-overlay { opacity: 1; }

.feature-card {
  border: 1.5px solid #e8e8e8;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
}

.feature-card-header {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  background: #fafafa;
  border-bottom: 1px solid #f0f0f0;
  font-size: 13px;
}

.feature-card-body { padding: 12px 14px; }

.toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.fl {
  font-size: 12px;
  font-weight: 500;
  color: #555;
  display: block;
  margin-bottom: 3px;
}

.fw600 { font-weight: 600; }

.divider-line {
  border: none;
  border-top: 1px solid #eee;
}

.info-card {
  display: flex;
  align-items: flex-start;
  background: #e8f5e9;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 11.5px;
  color: #388e3c;
  gap: 4px;
}

.mono-textarea :deep(textarea) {
  font-family: "Fira Code", "Courier New", monospace !important;
  font-size: 11.5px;
}

.lp-row {
  display: flex;
  align-items: center;
  border: 1.5px solid #e8e8e8;
  border-radius: 8px;
  background: #fff;
  min-height: 50px;
}

.lp-drag {
  cursor: grab;
  min-height: 50px;
  display: flex;
  align-items: center;
  border-right: 1px solid #f0f0f0;
}
.lp-drag:active { cursor: grabbing; }

.lp-idx {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: rgb(var(--v-theme-default_primary));
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin: 0 6px;
}

.drag-ghost {
  opacity: 0.3;
  border: 2px dashed #03baa6 !important;
}

.empty-hint {
  text-align: center;
  padding: 24px;
  color: #bbb;
}
</style>
