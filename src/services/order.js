import { responseInterceptor } from '@/utils/http'

// 获取购物车详情
export const getCartDetail = () => {
  return responseInterceptor({
    url: '/member/order/pre',
    method: 'GET',
  })
}

// 立即购买
export const buyNow = (data) => {
  return responseInterceptor({
    url: '/member/order/pre/now',
    method: 'GET',
    data,
  })
}

// 提交订单
export const submitOrder = (data) => {
  return responseInterceptor({
    url: '/member/order',
    method: 'POST',
    data,
  })
}

// 获取订单详情
export const getOrderDetail = (id) => {
  return responseInterceptor({
    url: `/member/order/${id}`,
    method: 'GET',
  })
}
