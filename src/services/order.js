import { responseInterceptor } from '@/utils/http'

// 获取购物车详情
export const getCartDetail = () => {
  return responseInterceptor({
    url: '/member/order/pre',
    method: 'GET',
  })
}
