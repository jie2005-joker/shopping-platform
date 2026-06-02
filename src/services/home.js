import { responseInterceptor } from '@/utils/http'

// 获取焦点图列表
export const getBannerList = (distributionSite = 1) => {
  return responseInterceptor({
    url: '/home/banner',
    method: 'GET',
    data: {
      distributionSite,
    },
  })
}

// 获取分类列表
export const getCategoryList = () => {
  return responseInterceptor({
    url: '/home/category/mutli',
    method: 'GET',
  })
}

// 热门推荐模块
export const getHotList = () => {
  return responseInterceptor({
    url: '/home/hot/mutli',
    method: 'GET',
  })
}

// 猜你喜欢模块
export const getGuessLikeList = (data) => {
  return responseInterceptor({
    url: '/home/goods/guessLike',
    method: 'GET',
    data,
  })
}

// 特惠推荐模块
export const getSpecialList = (url, data) => {
  return responseInterceptor({
    url,
    method: 'GET',
    data,
  })
}

// 搜索商品
export const searchGoods = (data) => {
  return responseInterceptor({
    url: '/search/all',
    method: 'POST',
    header: { 'Content-Type': 'application/json' },
    data,
  })
}
