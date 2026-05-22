import { responseInterceptor } from '@/utils/http'

// 添加商品到购物车
export const addCart = (data) => {
  return responseInterceptor({
    url: '/member/cart',
    method: 'POST',
    data,
  })
}

// 获取购物车列表
export const getCartList = () => {
  return responseInterceptor({
    url: '/member/cart',
    method: 'GET',
  })
}
