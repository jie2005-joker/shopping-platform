import { responseInterceptor } from '@/utils/http'

// 获取分类列表
export const getCategoryList = () => {
  return responseInterceptor({
    url: '/category/top',
    method: 'GET',
  })
}
