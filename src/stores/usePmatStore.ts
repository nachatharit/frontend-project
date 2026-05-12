import { defineStore } from 'pinia'
import axios from 'axios'
import api from "@/utils/api"
// ─── Types ────────────────────────────────────────────────────────
interface StatusPaymentBusiness {
  biz_id:         string
  status_payment: string
}

interface PmatMember {
  status_payment_business: StatusPaymentBusiness[]
}

// ─── Store ────────────────────────────────────────────────────────
export const usePmatStore = defineStore('pmat', {
  state: () => ({
    pmat_member:      {} as PmatMember,
    credit_business:  [] as any[],
    shared_token:     '',
    pmat_login_dialog: false,
  }),

  getters: {
    pmatMember:     (state) => state.pmat_member,
    creditBusiness: (state) => state.credit_business,
  },

  actions: {
    setPMATMember(data: PmatMember) {
      this.pmat_member = data
    },

    setCreditBusiness(data: any[]) {
      this.credit_business = data
    },

    setBizIDPMATMember(data: string) {
      localStorage.setItem('biz_id_from_pmat', data)
    },

    async getToCheckPMATMember(): Promise<void> {
      const response = await api.get(
        `${import.meta.env.VITE_BACKEND}/api/v1/business_user/pmat_payment_status`
      )
      this.pmat_member = response.data.data
    },

    async getCreditBusiness(data?: Record<string, any>): Promise<void> {
      const response = await api.get(
        `${import.meta.env.VITE_BACKEND}/api/v1/business_package_order/credit_balance`,
        { params: data }
      )
      this.credit_business = response.data.data
    },

    async shareTokenTo(): Promise<void> {
      const response = await api.get(
        `${import.meta.env.VITE_BACKEND}/api/v1/business_oauth/shared_token`
      )
      this.shared_token = response.data.data.shared_token
    },
  },
})