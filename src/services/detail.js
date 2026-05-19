import { responseInterceptor } from '@/utils/http'

// 获取商品详情
export const getGoodsDetail = (id) => {
  return responseInterceptor({
    url: `/goods`,
    method: 'GET',
    data: {
      id,
    },
  })
}
