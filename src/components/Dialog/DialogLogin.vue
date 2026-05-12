<template>
  <v-dialog
    v-model="dialog"
    :max-width="display.xs.value ? 96 : 1060"
    :fullscreen="display.xs.value"
    persistent
  >
    <v-card class="dialog-card login-dialog-card">
      <v-row no-gutters justify="end" class="fill-height">
        <v-col cols="12" sm="6" class="d-flex justify-end px-4 left-bg" />

        <v-col
          cols="12"
          sm="6"
          class="d-flex justify-center align-center card-form pa-4 pb-16"
        >
          <v-row no-gutters justify="center" class="fill-height pb-16 dialog-form-inner">
            <v-col cols="12" class="d-flex justify-end text-right">
              <v-btn icon variant="text" @click="closeDialog">
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-col>

            <v-col cols="12" class="d-flex justify-center">
              <v-img :src="logoPath" height="80" width="200" contain style="max-width: 200px" />
            </v-col>

            <v-col cols="12" class="text-center py-4">
              <span class="gradient-text header-form">{{ t("dialogLogin.title") }}</span>
            </v-col>

            <v-col cols="12">
              <v-card elevation="0" class="custom-background_main form-shell">
                <div class="tab-container pa-4 custom-background_main">
                  <div class="tab-bar">
                    <button
                      class="tab-btn"
                      :class="{ 'tab-btn--active': activeTab === 0 }"
                      @click="activeTab = 0"
                    >
                      {{ t("dialogLogin.tabUsername").toUpperCase() }}
                    </button>
                    <button
                      class="tab-btn"
                      :class="{ 'tab-btn--active': activeTab === 1 }"
                      @click="activeTab = 1"
                    >
                      {{ t("dialogLogin.tabIdCard").toUpperCase() }}
                    </button>
                  </div>
                </div>

                <div class="px-4 pb-8">
                  <!-- Tab 0: Username / Password -->
                  <v-form v-if="activeTab === 0">
                    <v-row no-gutters>
                      <v-col cols="12" class="pb-2">
                        <span class="field-label">{{ t("dialogLogin.usernameLabel") }} <span style="color: red">*</span></span>
                        <v-text-field
                          v-model="username"
                          variant="outlined"
                          density="compact"
                          :placeholder="t('dialogLogin.usernamePlaceholder')"
                          class="bg-text-field mt-1"
                          hide-details="auto"
                          :loading="loading"
                          :rules="usernameRules"
                          :disabled="isDisabled"
                        />
                      </v-col>
                      <v-col cols="12">
                        <span class="field-label">{{ t("dialogLogin.passwordLabel") }} <span style="color: red">*</span></span>
                        <v-text-field
                          v-model="password"
                          variant="outlined"
                          density="compact"
                          :placeholder="t('dialogLogin.passwordPlaceholder')"
                          class="bg-text-field mt-1"
                          hide-details="auto"
                          :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
                          :type="showPassword ? 'text' : 'password'"
                          :loading="loading"
                          :rules="passwordRules"
                          :disabled="isDisabled"
                          @click:append-inner="showPassword = !showPassword"
                        />
                      </v-col>
                      <v-col cols="12" class="d-flex justify-end">
                        <v-btn color="#989898" :href="redirectForgetPassword" target="_blank" variant="text">
                          <span class="text-button">{{ t("dialogLogin.forgotPassword") }}</span>
                        </v-btn>
                      </v-col>
                    </v-row>
                  </v-form>

                  <!-- Tab 1: ID Card -->
                  <v-form v-if="activeTab === 1">
                    <v-row no-gutters>
                      <v-col cols="12" class="pb-2">
                        <span class="field-label">{{ t("dialogLogin.idCardLabel") }} <span style="color: red">*</span></span>
                        <v-text-field
                          v-model="idCardNum"
                          variant="outlined"
                          density="compact"
                          :placeholder="t('dialogLogin.idCardPlaceholder')"
                          class="bg-text-field mt-1"
                          hide-details="auto"
                          :loading="loading"
                          :rules="idCardRules"
                          type="text"
                          :disabled="isDisabled"
                          @keypress="onlyNumber"
                          @input="limitIdCardLength"
                        />
                      </v-col>
                      <v-col cols="12">
                        <span class="field-label">{{ t("dialogLogin.mobileLabel") }} <span style="color: red">*</span></span>
                        <v-text-field
                          v-model="mobileNo"
                          variant="outlined"
                          density="compact"
                          :placeholder="t('dialogLogin.mobilePlaceholder')"
                          class="bg-text-field mt-1"
                          hide-details="auto"
                          :loading="loading"
                          :rules="telRules"
                          type="tel"
                          :disabled="isDisabled"
                          @keypress="onlyNumber"
                          @input="limitMobileNoLength"
                        />
                      </v-col>
                      <v-col v-if="errorMessage" cols="12" class="mt-2">
                        <span style="color: red; display: block">{{ errorMessage }}</span>
                      </v-col>
                    </v-row>
                  </v-form>
                </div>

                <v-row no-gutters justify="center" class="px-4 pb-4">
                  <v-col cols="12">
                    <v-btn
                      class="gradient-btn"
                      :class="{ 'disabled-btn': isButtonDisabled || isDisabled }"
                      block
                      elevation="0"
                      rounded
                      :disabled="isButtonDisabled"
                      @click="checkLogin"
                    >
                      <span v-if="isDisabled">
                        {{ t("dialogLogin.tryAgainIn", { time: formattedTime(countdown) }) }}
                      </span>
                      <span v-else>{{ t("dialogLogin.submit") }}</span>
                    </v-btn>
                  </v-col>
                </v-row>
              </v-card>
            </v-col>

            <v-col cols="12" class="text-center register-text mt-4">
              <span>{{ t("dialogLogin.registerPrompt") }} </span>
              <v-btn variant="text" @click="redirectRegister">
                <span style="text-decoration: underline" class="text-register">{{ t("dialogLogin.register") }}</span>
              </v-btn>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useDisplay } from "vuetify";
import { useI18n } from "vue-i18n";
import { useAppStore } from "@/stores/useAppStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { useConfigStore } from "@/stores/useConfigStore";
import { usePmatStore } from "@/stores/usePmatStore";

interface Props {
  modelValue: boolean;
  onClose?: () => void;
  onOpen?: () => void;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  onClose: () => {},
  onOpen: () => {},
});
const emit = defineEmits<{ "update:modelValue": [val: boolean] }>();

const appStore    = useAppStore();
const authStore   = useAuthStore();
const configStore = useConfigStore();
const pmatStore   = usePmatStore();
const router      = useRouter();
const display     = useDisplay();
const { t } = useI18n();

const dialog = computed<boolean>({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const activeTab    = ref<number>(0);
const username     = ref<string>("");
const password     = ref<string>("");
const idCardNum    = ref<string | null>(null);
const mobileNo     = ref<string | null>(null);
const showPassword = ref<boolean>(false);
const errorMessage = ref<string>("");
const isDisabled   = ref<boolean>(false);
const countdown    = ref<number>(0);
let countdownInterval: ReturnType<typeof setInterval> | null = null;

const fingerprintId = ref<string>(localStorage.getItem("fingerprint_id") ?? "");
const ipAddress     = ref<string>(localStorage.getItem("ip_address") ?? "");

const loading    = computed<boolean>(() => appStore.loading);
const configList = computed(() => configStore.config_list);
const pmatMember = computed(() => pmatStore.pmat_member);

const idCardRules = [
  (v: string) => !!v || t("dialogLoginValidation.idCardRequired"),
  (v: string) => /^[0-9]{13}$/.test(v) || t("dialogLoginValidation.idCardInvalid"),
];
const telRules = [
  (v: string) => !!v || t("dialogLoginValidation.mobileRequired"),
  (v: string) => /^\d{10}$/.test(v) || t("dialogLoginValidation.mobileInvalid"),
  (v: string) => v?.startsWith("0") || t("dialogLoginValidation.mobilePrefixInvalid"),
];
const usernameRules = [
  (v: string) => !/[ก-๙]/.test(v) || t("dialogLoginValidation.usernameThaiNotAllowed"),
  (v: string) => !/[^\w\s]/.test(v) || t("dialogLoginValidation.usernameSpecialCharsNotAllowed"),
  (v: string) => !!v || t("dialogLoginValidation.usernameRequired"),
];
const passwordRules = [
  (v: string) => !/[ก-๙]/.test(v) || t("dialogLoginValidation.passwordThaiNotAllowed"),
  (v: string) => !!v || t("dialogLoginValidation.passwordRequired"),
];

const isButtonDisabled = computed<boolean>(() => {
  if (activeTab.value === 1) return !mobileNo.value || !idCardNum.value;
  if (activeTab.value === 0) return !username.value || !password.value;
  return true;
});

const redirectForgetPassword = computed<string>(
  () => `${import.meta.env.VITE_REDIRECT_TO_ONEID}/type_forgot_password`
);

const logoPath = computed<string>(() => {
  const useTheme = import.meta.env.VITE_USE_THEME ?? "";
  const refcode  = localStorage.getItem("refcode") ?? "";
  if (useTheme === "KKU_ADMIN") return "/wlc_logo_3.png";
  if (refcode === "PMAT") return "/wlc_logo_3.png";
  if (refcode === "moph") return "/wlc_logo_3.png";
  if (useTheme === "SWU_ADMIN") return "/wlc_logo_3.png";
  return "/wlc_logo_3.png";
});

watch(activeTab, () => onTabChange());
watch([fingerprintId, ipAddress], () => checkStatus());
onMounted(() => checkStatus());

function checkStatus(): void {
  if (fingerprintId.value && ipAddress.value) checkLockStatus();
}

function closeDialog(): void {
  props.onClose();
  onTabChange();
  emit("update:modelValue", false);
}

function onTabChange(): void {
  idCardNum.value    = null;
  mobileNo.value     = null;
  username.value     = "";
  password.value     = "";
  errorMessage.value = "";
  showPassword.value = false;
}

function checkLogin(): void {
  if (activeTab.value === 1) loginByIDcard();
  else login();
}

async function login(): Promise<void> {
  appStore.onLoading();
  try {
    await authStore.login({
      username:     username.value,
      password:     password.value,
      fingerprint_id: fingerprintId.value,
      ip_address:   ipAddress.value,
      login_type:   "oneID",
      grant_type:   "access_token",
      login_site:   import.meta.env.VITE_USE_THEME ?? "",
    });
    localStorage.setItem("refcode", "one_id");
    appStore.offAlerting();
    await getConfig();
  } catch (err: any) {
    if (err.code === 403) {
      isDisabled.value = true;
      countdown.value  = err.data?.unlocked_duration_seconds ?? 90;
      startCountdown();
    }
    appStore.onAlerting(err.message ?? "เกิดข้อผิดพลาด");
  } finally {
    appStore.offLoading();
  }
}

async function loginByIDcard(): Promise<void> {
  appStore.onLoading();
  authStore.setMobileLogin(mobileNo.value ?? "");
  try {
    const response = await authStore.loginByIDCard({
      id_card_num: idCardNum.value,
      mobile_no: mobileNo.value,
      fingerprint_id: fingerprintId.value,
      ip_address: ipAddress.value,
      login_site: import.meta.env.VITE_USE_THEME ?? "",
    });

    const sol = response?.solution ?? response?.data?.solution;

    if (sol === "register") {
      errorMessage.value =
        response?.description_th ??
        response?.data?.description_th ??
        "ชื่อและเบอร์โทรนี้ยังไม่เคยลงทะเบียน";
      return;
    }
    if (sol === "contact_admin") {
      errorMessage.value =
        response?.description_th ??
        response?.data?.description_th ??
        "ไม่มีบัญชีเบอร์โทรนี้อยู่และบัญชีเลขบัตรไม่มีเบอร์โทรนี้";
      return;
    }

    if (response?.success || response?.data?.success) {
      localStorage.setItem(
        "refcode",
        response?.data?.refcode ?? response?.refcode ?? "one_id"
      );
      props.onOpen();
      closeDialog();
    } else {
      errorMessage.value =
        response?.description_th ??
        response?.data?.description_th ??
        "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง";

      if (response?.code === 400 || response?.message === "too many requests.") {
        startCountdown();
      }
    }
  } catch (err: any) {
    const errData = err.response?.data ?? err.data ?? {};

    if (errData.solution === "register")
      errorMessage.value = errData.solution_msg_th ?? "ชื่อและเบอร์โทรนี้ยังไม่เคยลงทะเบียน";
    else if (errData.solution === "contact_admin")
      errorMessage.value = errData.solution_msg_th ?? "กรุณาติดต่อผู้ดูแลระบบ";
    else
      errorMessage.value = errData.description_th ?? err.message ?? "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง";

    if (err.message === "too many requests.") {
      isDisabled.value   = true;
      countdown.value    = 90;
      errorMessage.value = "ท่านได้ทำการร้องขอรหัส OTP เกินจำนวนที่กำหนด กรุณารอสักครู่แล้วลองใหม่อีกครั้ง";
      startCountdown();
    }
  } finally {
    appStore.offLoading();
  }
}

async function getConfig(): Promise<void> {
  try {
    await configStore.getConfigPublic();

    const pmatCheck = configList.value.find(
      (d: any) => d.name === "VUE_APP_PMAT_CHECK_PAYMENT_STATUS"
    );
    const refcode = localStorage.getItem("refcode");

    if (pmatCheck?.value === "1" && refcode === "PMAT") {
      await getToCheckPMATMember();
    } else {
      await updateBusiness();
    }
  } catch (err: any) {
    appStore.onAlerting(err.message ?? "เกิดข้อผิดพลาด");
  }
}

async function getToCheckPMATMember(): Promise<void> {
  try {
    await pmatStore.getToCheckPMATMember();

    const pmatBiz        = pmatMember.value?.status_payment_business ?? [];
    const pmatGeneralBiz = configList.value.find(
      (d: any) => d.name === "PMAT_BIZ_ID_GENERAL_MEMBER"
    );
    const pmatAllBiz   = pmatBiz.find((d: any) => d.status_payment === "active");
    const pmatCheckBiz = pmatBiz.find((d: any) => d.biz_id === pmatGeneralBiz?.value);

    if (pmatCheckBiz || pmatAllBiz) {
      await updateBusiness();
    } else {
      appStore.onPMATLoginDialog();
    }
  } catch {
    appStore.onPMATLoginDialog();
  }
}

async function updateBusiness(): Promise<void> {
  try {
    closeDialog();
    appStore.onLoadingDialog();

    await authStore.getUpdateBusinessUser();
    const user     = await authStore.getUserData();
    const role     = user?.role;
    const refcode  = user?.refcode;

    if (role === 1) {
      router.push("/manage_user");
      return;
    }
    if (role === 2) {
      router.push("/dashboard");
      return;
    }

    const roles = localStorage.getItem("roles");
    if (roles === "9") {
      localStorage.setItem("select_roleAdmin", "admin_approve");
      router.push("/job/manage");
      return;
    }

    if (router.currentRoute.value.path === "/") {
      router.push("/home");
    } else {
      router.push(refcode ? `/?refcode=${refcode}` : "/home");
    }
  } catch (err: any) {
    appStore.onAlerting(err.message ?? "เกิดข้อผิดพลาด");
  } finally {
    appStore.offLoadingDialog();
    appStore.offLoading();
  }
}

async function checkLockStatus(): Promise<void> {
  try {
    const response = await authStore.fetchLockInfo({
      fingerprint_id: fingerprintId.value,
      ip_address: ipAddress.value,
      provider_type: "oneID",
    });

    const lockData = response?.data?.data;

    if (lockData?.is_locked === 1) {
      isDisabled.value = true;
      countdown.value = lockData.unlocked_duration_seconds;
      startCountdown();
    } else {
      isDisabled.value = false;
    }

  } catch (err) {
    console.error("Error checking lock status:", err);
  }
}
function startCountdown(): void {
  if (countdownInterval) clearInterval(countdownInterval);
  countdownInterval = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--;
    } else {
      clearInterval(countdownInterval!);
      isDisabled.value   = false;
      errorMessage.value = "";
    }
  }, 1000);
}

function formattedTime(value: number): string {
  const minutes = Math.floor(value / 60);
  const seconds = value % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function onlyNumber(event: KeyboardEvent): void {
  if (!/^\d$/.test(event.key)) event.preventDefault();
}

function limitIdCardLength(): void {
  setTimeout(() => {
    if ((idCardNum.value?.length ?? 0) > 13)
      idCardNum.value = idCardNum.value!.slice(0, 13);
  }, 0);
}

function limitMobileNoLength(): void {
  setTimeout(() => {
    if ((mobileNo.value?.length ?? 0) > 10)
      mobileNo.value = mobileNo.value!.slice(0, 10);
  }, 0);
}

function redirectRegister(): void {
  router.push("/register");
}
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700&display=swap");

.login-dialog-card {
  /* background-image: url("@/assets/login-bg 1_0.png"); */
  background: #f5f5f5;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  min-height: 70vh;
}
.left-bg {
  /* background-image: url("@/assets/login-bg 1_0.png"); */
  background: #f5f5f5;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
.dialog-card {
  border-radius: 16px;
  overflow: hidden;
  font-family: "Noto Sans Thai", sans-serif !important;
}
.dialog-form-inner {
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
}
.form-shell {
  width: 100%;
  border-radius: 16px;
}
.tab-bar {
  display: flex;
  width: 100%;
  background-color: rgb(var(--v-theme-default_background_v2));
  border-radius: 8px;
  padding: 4px;
}
.tab-btn {
  flex: 1;
  padding: 10px 16px;
  border: none;
  background-color: transparent;
  border-radius: 8px;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.02em;
  color: #2b2b2b;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-family: "Noto Sans Thai", sans-serif;
}
.tab-btn--active {
  background-color: rgb(var(--v-theme-defualt_active_tab));
}
.gradient-text {
  background: linear-gradient(
    to right,
    rgb(var(--v-theme-default_primary_v2_dark)),
    rgb(var(--v-theme-default_primary_v2_light))
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
  font-family: "Noto Sans Thai", sans-serif !important;
}
.field-label {
  display: inline-block;
  margin-bottom: 2px;
  font-family: "Noto Sans Thai", sans-serif !important;
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  color: #272727;
}
.bg-text-field :deep(.v-field) {
  border-radius: 18px;
  background-color: #f4f7ff;
  border: 2px solid #bfe8f7;
  box-shadow: 0 4px 14px rgba(102, 159, 196, 0.12);
  color: #1f2d3d;
}
.bg-text-field :deep(.v-field__outline) {
  display: none;
}
.bg-text-field :deep(.v-field__input) {
  min-height: 58px;
  padding-inline: 18px;
  font-family: "Noto Sans Thai", sans-serif !important;
  font-size: 16px;
  font-weight: 500;
}
.bg-text-field :deep(input::placeholder) {
  color: #9aa5b1;
  opacity: 1;
}
.bg-text-field :deep(.v-field__append-inner) {
  align-items: center;
  color: #9dcfe5;
  padding-top: 0;
}
.gradient-btn {
  background: linear-gradient(
    to right,
    rgb(var(--v-theme-default_primary_v2_dark)),
    rgb(var(--v-theme-default_primary_v2_light))
  );
  color: #fff !important;
  border: none;
  text-transform: none;
  font-family: "Noto Sans Thai", sans-serif !important;
  font-size: 18px;
  font-weight: 700;
  min-height: 52px;
}
.disabled-btn {
  background: #b0bec5 !important;
  color: #ffffff !important;
}
.card-form {
  background-color: rgba(255, 255, 255, 0.7);
  border-radius: 16px;
  width: 100%;
}
.header-form {
  font-family: "Noto Sans Thai", sans-serif !important;
  font-size: 32px;
  line-height: 42px;
  font-weight: 700;
}
.register-text {
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
  color: #494949;
  font-family: "Noto Sans Thai", sans-serif !important;
}
.text-register {
  color: rgb(var(--v-theme-default_text_primary)) !important;
}
.custom-background_main {
  background-color: rgb(var(--v-theme-default_background_v2)) !important;
}
.text-button {
  font-family: "Noto Sans Thai", sans-serif !important;
  font-weight: 700 !important;
  text-transform: none;
}

@media (max-width: 960px) {
  .header-form {
    font-size: 28px;
    line-height: 38px;
  }

  .tab-btn {
    font-size: 15px;
  }
}

@media (max-width: 600px) {
  .dialog-card {
    border-radius: 0;
  }

  .dialog-form-inner {
    max-width: 100%;
  }

  .card-form {
    padding: 12px 12px 32px !important;
    border-radius: 0;
    background-color: #ffffff;
  }

  .form-shell {
    border-radius: 14px;
  }

  .bg-text-field :deep(.v-field__input) {
    min-height: 46px;
    font-size: 16px;
  }

  .field-label {
    font-size: 15px;
    line-height: 22px;
  }

  .header-form {
    font-size: 22px;
    line-height: 30px;
  }

  .tab-btn {
    font-size: 14px;
    padding: 8px 10px;
  }
}
</style>
