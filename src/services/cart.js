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

// 删除购物车商品
export const deleteCart = (ids) => {
  return responseInterceptor({
    url: `/member/cart`,
    method: 'DELETE',
    data: { ids },
  })
}

// 更新购物车商品数量
export const updateCart = (skuId, data) => {
  return responseInterceptor({
    url: `/member/cart/${skuId}`,
    method: 'PUT',
    data,
  })
}

// 更新购物车商品选中状态
export const updateSelected = (selected) => {
  return responseInterceptor({
    url: '/member/cart/selected',
    method: 'PUT',
    data: { selected },
  })
}
