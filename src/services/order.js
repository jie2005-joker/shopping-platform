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

// 支付订单
export const payOrder = (data) => {
  return responseInterceptor({
    url: '/pay/mock',
    method: 'GET',
    data,
  })
}

// 模拟发货
export const simulateDelivery = (id) => {
  return responseInterceptor({
    url: `/member/order/consignment/${id}`,
    method: 'GET',
  })
}

// 确认收货
export const confirmReceipt = (id) => {
  return responseInterceptor({
    url: `/member/order/${id}/receipt`,
    method: 'PUT',
  })
}

// 获取物流信息
export const getLogisticsInfo = (id) => {
  return responseInterceptor({
    url: `/member/order/${id}/logistics`,
    method: 'GET',
  })
}

// 删除订单
export const deleteOrder = (ids) => {
  return responseInterceptor({
    url: `/member/order`,
    method: 'DELETE',
    data: { ids },
  })
}

// 重新购买
export const repurchaseOrder = (id) => {
  return responseInterceptor({
    url: `/member/order/${id}/cancel`,
    method: 'PUT',
  })
}

// 取消订单
export const cancelOrder = (id, cancelReason) => {
  return responseInterceptor({
    url: `/member/order/${id}/cancel`,
    method: 'PUT',
    data: { cancelReason },
  })
}

// 获取订单列表
export const getOrderList = (pageConfig, orderState) => {
  return responseInterceptor({
    url: '/member/order',
    method: 'GET',
    data: {
      page: pageConfig.page,
      pageSize: pageConfig.pageSize,
      orderState,
    },
  })
}
