import { defineStore } from 'pinia'
import axios from 'axios'
import api from "@/utils/api"
// ─── Types ────────────────────────────────────────────────────────
interface ConfigItem {
  name:  string
  value: string
}

// ─── Store ────────────────────────────────────────────────────────
export const useConfigStore = defineStore('config', {
  state: () => ({
    config_list: [] as ConfigItem[],
    path_term_of_use: null as string | null,
  }),

  getters: {
    configList: (state) => state.config_list,
  },

  actions: {
    setConfig(data: ConfigItem[]) {
      this.config_list = data
    },

    async getConfigPublic(): Promise<void> {
      const response = await api.get(
        `${import.meta.env.VITE_BACKEND}/api/v1/landing_page/config`
      )
      this.config_list = response.data.data ?? []
    },

    async getPathTermOfUse(): Promise<void> {
      const response = await api.get(
        `${import.meta.env.VITE_BACKEND}/api/v1/business_user/register/path_term_of_use`
      )
      this.path_term_of_use = response.data.data?.path ?? null
    },
  },
})