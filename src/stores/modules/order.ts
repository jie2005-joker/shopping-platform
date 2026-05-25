import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrderStore = defineStore('order', () => {
  const orderAddress = ref(null)

  const changeOrderAddress = (address: any) => {
    orderAddress.value = address
  }
  return { orderAddress, changeOrderAddress }
})
