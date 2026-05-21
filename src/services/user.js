import { responseInterceptor } from '@/utils/http'

export const getProfile = () => {
  return responseInterceptor({
    url: '/member/profile',
    method: 'GET',
  })
}

// 更新个人信息
export const updateProfile = (data) => {
  return responseInterceptor({
    url: '/member/profile',
    method: 'PUT',
    data,
  })
}

// 添加地址
export const addAddress = (data) => {
  return responseInterceptor({
    url: '/member/address',
    method: 'POST',
    data,
  })
}

// 获取地址列表
export const getAddressList = () => {
  return responseInterceptor({
    url: '/member/address',
    method: 'GET',
  })
}

// 获取地址详情
export const getAddressDetail = (id) => {
  return responseInterceptor({
    url: `/member/address/${id}`,
    method: 'GET',
  })
}

// 更新地址
export const updateAddress = (id, data) => {
  return responseInterceptor({
    url: `/member/address/${id}`,
    method: 'PUT',
    data,
  })
}

// 删除地址
export const deleteAddress = (id) => {
  return responseInterceptor({
    url: `/member/address/${id}`,
    method: 'DELETE',
  })
}
