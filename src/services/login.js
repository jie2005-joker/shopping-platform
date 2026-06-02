import { responseInterceptor } from '@/utils/http'

// 手机号快捷登录
export const loginByPhone = (data) => {
  return responseInterceptor({
    url: '/login/wxMin',
    method: 'POST',
    data,
  })
}

// 模拟手机号快捷登录
export const loginByPhoneSimple = (phoneNumber) => {
  return responseInterceptor({
    url: '/login/wxMin/simple',
    method: 'POST',
    data: { phoneNumber },
  })
}

// 密码登录
export const loginByPassword = (data) => {
  return responseInterceptor({
    url: '/login',
    method: 'POST',
    data,
  })
}
