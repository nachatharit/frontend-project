import { defineStore } from "pinia"
import axios from "axios"
import api from "@/utils/api"
import { syncLegacyUserRolesLocalStorage } from "@/utils/syncLegacyUserRolesLocalStorage"

export const useAuthStore = defineStore("auth", {
  state: () => ({
    status: "" as string,
    token: localStorage.getItem("token") ?? "",
    user: {} as Record<string, any>,
    account_id: localStorage.getItem("id_user") ?? null,
    mobile_no_login: localStorage.getItem("mobile_no") ?? null,
    position_role: localStorage.getItem("position_role") ?? null,
    business_id: localStorage.getItem("business_id") ?? null,
    business_name: localStorage.getItem("business_name") ?? null,
    shared_token: "",
    themes: null as any,
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    authStatus: (state) => state.status,
    mobileNoLogin: (state) => state.mobile_no_login,
  },

  actions: {
    setToken(token: string) {
      this.token = token
      localStorage.setItem("token", token)
    },
    setAccountID(id: string) { this.account_id = id },
    setMobileLogin(mobileNo: string) {
      this.mobile_no_login = mobileNo
      localStorage.setItem("mobile_no", mobileNo)
    },
    setBusinessId(id: string) {
      this.business_id = id
      localStorage.setItem("business_id", id)
    },
    setBusinessName(name: string) {
      this.business_name = name
      localStorage.setItem("business_name", name)
    },
    setSharedToken(token: string) { this.shared_token = token },

    async login(user: Record<string, any>) {
      this.status = "loading"
      try {
        const resp = await axios.post(
          `${import.meta.env.VITE_BACKEND}/api/v1/business_oauth/login`,
          user,
          { headers: { "Content-type": "application/json" } }
        )
        const { access_token, account_id, expiration_date, username } = resp.data.data
        this.status = "success"
        this.token = access_token
        this.account_id = account_id
        localStorage.setItem("token", access_token)
        localStorage.setItem("exp_token", expiration_date)
        localStorage.setItem("id_user", account_id)
        localStorage.setItem("user", username)
        return resp
      } catch (err) {
        this.status = "error"
        alert("Username / One Email หรือ รหัสผ่าน ไม่ถูกต้อง\nกรุณาลองใหม่อีกครั้ง")
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        localStorage.removeItem("id_user")
        throw err
      }
    },

    async loginByIDCard(data: {
      id_card_num: string | null
      mobile_no: string | null
      fingerprint_id: string
      ip_address: string
      login_site: string
    }) {
      const response = await api.post("/v1/login/get_solutions", data, {
        headers: {
          "Content-Type": "application/json",
          "X-Skip-Auth": "true",
        },
      })

      return response.data
    },

    async logout() {
      this.status = ""
      this.token = ""
      this.mobile_no_login = null
      const keysToRemove = [
        "token", "user", "id_user", "mobile_no", "role", "roles", "user_data", "position_role",
        "business_id", "business_name", "biz_recruit_id", "job_position_name",
        "default_address", "default_welfare", "default_contact", "sharetoken",
        "biz_id_from_pmat", "callback", "default_hr_name", "default_hr_tel",
        "default_hr_email", "default_location_business", "exp_token",
        "business_sector", "package", "package_code", "list_filter",
        "advance_filter", "payment", "tax", "user_business_item",
      ]
      keysToRemove.forEach((key) => localStorage.removeItem(key))
      if (localStorage.getItem("refcode") === "moph") {
        localStorage.removeItem("refcode")
      }
    },

    async getUserData(site_name?: string) {
      const THEME = import.meta.env.VITE_USE_THEME
      const resolvedSiteName = THEME === "NIEMS_ADMIN" ? "NIEMS" : site_name ?? ""
      const url = resolvedSiteName
        ? `${import.meta.env.VITE_BACKEND}/api/v1/business_user/account_detail?site_name=${resolvedSiteName}`
        : `${import.meta.env.VITE_BACKEND}/api/v1/business_user/account_detail?site_name=${THEME}`
      try {
        const response = await api.get(url)
        const userData = response.data.data ?? {}
        localStorage.setItem("first_name_th", userData.first_name_th)
        localStorage.setItem("last_name_th", userData.last_name_th)
        syncLegacyUserRolesLocalStorage(userData as Record<string, unknown>)

        this.user = userData
        return userData
      } catch (error) {
        console.error("Error fetching user data:", error)
        await this.logout()
        return null
      }
    },
    async getUpdateBusinessUser() {
      await api.put("/api/v1/business_user/account_and_business_detail", {})
    },
    async getUpdateBusinessUserNiems() {
      await api.put("/api/v1/business_user/niems/account_and_business_detail", {})
    },    
    async fetchLockInfo(data: {
      fingerprint_id: string;
      ip_address: string;
      provider_type: string;
    }) {
      return await axios.post(
        `${import.meta.env.VITE_BACKEND}/v1/login/check_lock_status`,
        data
      );
    },
  },
})
