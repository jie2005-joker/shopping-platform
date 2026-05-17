import { useMemberStore } from '@/stores/modules/member'

const baseURL = 'https://pcapi-xiaotuxian-front-devtest.itheima.net'

const httpInterceptor = {
  invoke(options) {
    if (!options.url.startsWith('http')) {
      options.url = baseURL + options.url
    }
    options.header = {
      ...options.header,
      'source-client': 'miniapp',
    }
    options.timeout = 10000
    const memberStore = useMemberStore()
    const token = memberStore.profile?.token
    if (token) {
      options.header.Authorization = token
    }
  },
}

// 拦截 request 请求
uni.addInterceptor('request', httpInterceptor)
// 拦截 uploadFile 文件上传
uni.addInterceptor('uploadFile', httpInterceptor)

export const responseInterceptor = (options) => {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data) // 直接返回后端数据
        } else if (res.statusCode === 401) {
          const memberStore = useMemberStore()
          memberStore.clearProfile()
          uni.showToast({
            title: '登录过期，请重新登录',
            icon: 'none',
          })
          reject(res.data)
        } else {
          // 401 / 500 等错误
          uni.showToast({
            title: res.data?.msg || '请求错误',
            icon: 'none',
          })
          reject(res.data)
        }
      },
      fail: (err) => {
        uni.showToast({
          title: '网络异常',
          icon: 'none',
        })
        reject(err)
      },
    })
  })
}
