<template>
  <v-dialog v-model="dialog" max-width="400px" persistent>
    <v-card class="dialog-card pa-4">
      <v-row no-gutters align="center">
        <v-col cols="12" class="d-flex justify-end text-right">
          <v-btn icon variant="text" @click="closeDialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-col>
        <v-col cols="12" class="text-center">
          <span class="font-weight-bold title-dialog">{{ t("dialogOtp.title") }}</span>
        </v-col>
        <v-col cols="12" class="text-center">
          <p class="sub-title-dialog">
            {{ t("dialogOtp.subtitle") }}
            <span>{{ formatMobileNo(mobileNoLogin) }}</span>
          </p>
        </v-col>
        <v-col cols="12">
          <v-text-field
            v-model="otp"
            variant="outlined"
            density="compact"
            hide-details="auto"
            type="number"
            hide-spin-buttons
            :rules="otpRules"
            :error-messages="otpError"
          />
        </v-col>
        <v-col cols="12">
          <v-row no-gutters class="mt-2">
            <v-col cols="12" sm="6" class="mt-1 text-left">
              <span class="num-cd pl-2">{{ formattedTime }}</span>
            </v-col>
            <v-col cols="12" sm="6" class="d-flex justify-end">
              <v-btn
                variant="text"
                @click="resendOtp"
                :disabled="countdown > 0"
              >
                <v-icon start>mdi-refresh</v-icon>
                {{ t("dialogOtp.resend") }}
              </v-btn>
            </v-col>
          </v-row>
        </v-col>
        <v-col cols="12" class="text-center">
          <v-btn
            class="mt-4 border-style"
            @click="submitOtp"
            :disabled="!isOtpComplete || isOtpBlocked"
            elevation="0"
          >
            <span class="px-8">
              {{
                isOtpBlocked
                  ? t("dialogOtp.confirmCooldown", { time: countdownLock })
                  : t("dialogOtp.confirm")
              }}
            </span>
          </v-btn>
        </v-col>
      </v-row>
      <v-btn variant="text" class="mt-3" @click="backToDialogLogin">
        <v-icon class="text-primary-custom">mdi-chevron-left</v-icon>
        <span class="text-primary-custom">{{ t("dialogOtp.backToLogin") }}</span>
      </v-btn>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import axios from "axios";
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
const emit = defineEmits<{ (e: "update:modelValue", val: boolean): void }>();

const appStore = useAppStore();
const authStore = useAuthStore();
const configStore = useConfigStore();
const pmatStore = usePmatStore();
const router = useRouter();
const { t } = useI18n();

const loginSite = (import.meta.env.VITE_USE_THEME as string) ?? "";

const dialog = computed<boolean>({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const countdown = ref<number>(90);
const otp = ref<string>("");
const otpError = ref<string>("");
const isOtpBlocked = ref<boolean>(false);
const countdownLock = ref<number>(90);
const timerLock = ref<ReturnType<typeof setInterval> | null>(null);
const timer = ref<ReturnType<typeof setInterval> | null>(null);

const fingerprintId = ref<string>(localStorage.getItem("fingerprint_id") ?? "");
const ipAddress = ref<string>(localStorage.getItem("ip_address") ?? "");

const mobileNoLogin = computed<string>(
  () => authStore.mobile_no_login ?? localStorage.getItem("mobile_no") ?? ""
);
const configList = computed(() => configStore.config_list);
const pmatMember = computed(() => pmatStore.pmat_member);

const otpRules = [
  (v: string) => !!v || t("dialogOtp.otpRequired"),
  (v: string) => /^\d{6}$/.test(v) || t("dialogOtp.otpInvalid"),
];

const formattedTime = computed<string>(() => {
  const minutes = Math.floor(countdown.value / 60);
  const seconds = countdown.value % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
});

const isOtpComplete = computed<boolean>(() => otp.value.length === 6);

watch(dialog, (val) => {
  if (val) {
    otp.value = "";
    otpError.value = "";
    startCountdown();
  } else {
    if (timer.value) clearInterval(timer.value);
  }
});

watch(otp, () => {
  if (otpError.value) otpError.value = "";
});

onMounted(() => startCountdown());

onBeforeUnmount(() => {
  if (timer.value) clearInterval(timer.value);
  if (timerLock.value) clearInterval(timerLock.value);
});

function backToDialogLogin(): void {
  props.onClose();
  props.onOpen();
}

function closeDialog(): void {
  props.onClose();
}

function startCountdown(): void {
  if (timer.value) clearInterval(timer.value);
  countdown.value = 90;
  timer.value = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--;
    } else {
      clearInterval(timer.value!);
    }
  }, 1000);
}

function formatMobileNo(mobile: string): string {
  return mobile ? `XXX XXX ${mobile.slice(-4)}` : "-";
}

async function resendOtp(): Promise<void> {
  try {
    await axios.post(
      `${import.meta.env.VITE_BACKEND}/api/v1/business_oauth/otp_request`,
      { mobile_no: mobileNoLogin.value }
    );
    startCountdown();
    otpError.value = "";
  } catch (error: any) {
    console.error("เกิดข้อผิดพลาด:", error.response?.data ?? error.message);
  }
}

async function submitOtp(): Promise<void> {
  if (isOtpBlocked.value) return;
  appStore.onLoading();

  const fp =
    fingerprintId.value || localStorage.getItem("fingerprint_id") || "";
  const ip = ipAddress.value || localStorage.getItem("ip_address") || "";

  try {
    const response = await axios.post(
      `${import.meta.env.VITE_BACKEND}/api/v1/business_oauth/otp_confirm`,
      {
        mobile_no: mobileNoLogin.value,
        otp: otp.value,
        fingerprint_id: fp,
        ip_address: ip,
        login_site: loginSite,
      }
    );
    const { access_token, account_id, expiration_date } = response.data.data;

    authStore.setToken(access_token);
    authStore.setAccountID(account_id);
    localStorage.setItem("exp_token", expiration_date);
    localStorage.setItem("id_user", account_id);
    localStorage.removeItem("fingerprint_id");
    localStorage.removeItem("ip_address");

    await getConfig();
  } catch (error: any) {
    appStore.offLoading();
    const msg = error?.message ?? "";
    if (
      msg === "The resource owner or authorization server denied the request."
    ) {
      otpError.value = t("dialogOtp.otpInvalid");
      return;
    }
    if (msg === "this fingerprint id and ip address are locked") {
      blockOtpButton(error.data?.unlocked_duration_seconds ?? 90);
    } else if (msg === "too many requests.") {
      blockOtpButton(60);
    } else {
      appStore.onAlerting(t("dialogOtp.otpInvalid"));
    }
  }
}

function blockOtpButton(seconds: number): void {
  isOtpBlocked.value = true;
  countdownLock.value = seconds;
  timerLock.value = setInterval(() => {
    if (countdownLock.value > 0) {
      countdownLock.value--;
    } else {
      isOtpBlocked.value = false;
      clearInterval(timerLock.value!);
    }
  }, 1000);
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
    appStore.onAlerting(err.message ?? t("common.notFound"));
  }
}

async function getToCheckPMATMember(): Promise<void> {
  try {
    await pmatStore.getToCheckPMATMember();

    const pmatBiz = pmatMember.value?.status_payment_business ?? [];
    const pmatGeneralBiz = configList.value.find(
      (d: any) => d.name === "PMAT_BIZ_ID_GENERAL_MEMBER"
    );
    const pmatAllBiz = pmatBiz.find((d: any) => d.status_payment === "active");
    const pmatCheckBiz = pmatBiz.find((d: any) => d.biz_id === pmatGeneralBiz?.value);

    if (pmatCheckBiz || pmatAllBiz) {
      await updateBusiness();
    } else {
      appStore.onPMATLoginDialog();
      closeDialog();
    }
  } catch {
    appStore.onPMATLoginDialog();
    closeDialog();
  }
}

async function updateBusiness(): Promise<void> {
  try {
    closeDialog();
    appStore.onLoadingDialog();
    await authStore.getUpdateBusinessUser();
    const user = await authStore.getUserData();
    const role = user?.role;
    const rolesArray: any[] = Array.isArray(user?.roles) ? user.roles : [];
    const hasRole = (r: number) => rolesArray.some((x) => x.role == r);
    const refcode = user?.refcode;

    if (role == 1 || hasRole(1)) {
      router.push("/manage_user");
      return;
    }
    if (role == 2 || hasRole(2)) {
      router.push("/dashboard");
      return;
    }
    if (hasRole(9)) {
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
    appStore.onAlerting(err.message ?? t("common.notFound"));
  } finally {
    appStore.offLoadingDialog();
    appStore.offLoading();
  }
}
</script>

<style scoped>
.dialog-card {
  border-radius: 16px;
  text-align: center;
  font-family: "Noto Sans Thai", sans-serif;
}
.border-style {
  border-radius: 16px;
}
.num-cd {
  color: #2b60e1;
  font-weight: 600;
  font-size: 14px;
  line-height: 22px;
}
.title-dialog {
  color: #333333;
  font-weight: 500;
  font-size: 20px;
  line-height: 32px;
}
.sub-title-dialog {
  color: #464646;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
}
.text-primary-custom {
  color: rgb(var(--v-theme-default_text_primary)) !important;
}
</style>
