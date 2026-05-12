import { defineStore } from "pinia"
import axios from "axios"

import api from "@/utils/api"

interface AlertFilter {
  account_id: string
  business_id: string | null
  read_noti: string
  page: number
  limit_per_page: number
}
interface CountAlert {
    noti_unread_total: number
  }

export const useAppStore = defineStore("app", {
  state: () => ({
    loading: false,
    loadingDialog: false,
    alerting: false,
    message_alert: null as string | null,
    logoutConfirm: false,
    pmatLoginDialog: false,
    noticeDialog: false,
    dialogLogin: false,

    count_alert: null as CountAlert | null,
    alert_list: [] as any[],
    all_alert_list: [] as any[],
  }),

  getters: {
    countAlert: (state) => state.count_alert,
    alertList: (state) => state.alert_list,
    allAlertList: (state) => state.all_alert_list,
  },

  actions: {
    onLoading() { this.loading = true },
    offLoading() { this.loading = false },
    onLoadingDialog() { this.loadingDialog = true },
    offLoadingDialog() { this.loadingDialog = false },
    onAlerting(message: string) { this.alerting = true; this.message_alert = message },
    offAlerting() { this.alerting = false; this.message_alert = null },
    onLogoutDialog() { this.logoutConfirm = true },
    offLogoutDialog() { this.logoutConfirm = false },
    onPMATLoginDialog() { this.pmatLoginDialog = true },
    offPMATLoginDialog() { this.pmatLoginDialog = false },
    onNoticeDialog() { this.noticeDialog = true },
    offNoticeDialog() { this.noticeDialog = false },
    openLoginDialog() { this.dialogLogin = true },
    closeLoginDialog() { this.dialogLogin = false },
    setAlertList(data: any[]) { this.alert_list = data },
    setAllAlertList(data: any[]) { this.all_alert_list = data },
    setCountAlert(data: CountAlert) {
        this.count_alert = data
      },

    async getAlertCount(data?: Record<string, any>) {
    
      const response = await api.get(
        `${import.meta.env.VITE_BACKEND}/api/v1/notification/quantity`,

      )
      this.count_alert = response.data.data
    },

    async getAlertList(payload: { all: boolean; filter: AlertFilter }) {
    
      const response = await api.get(
        `${import.meta.env.VITE_BACKEND}/api/v1/notification`,
   
      )
      if (payload.all) this.all_alert_list = response.data
      else this.alert_list = response.data.data
    },

    async updateReadAlert(data: Record<string, any>) {
      await axios.put(`${import.meta.env.VITE_BACKEND}/api/v1/notification/read`, data)
    },
  },
})