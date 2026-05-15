// 图片 CDN 配置
// 生产环境使用 CDN，开发环境使用原地址
const CDN_BASE = import.meta.env.VITE_CDN_URL || 'http://pcapi-xiaotuxian-front-devtest.itheima.net'

/**
 * 格式化图片 URL，添加 CDN 加速
 * @param {string} url - 原始图片 URL
 * @returns {string} - CDN 加速后的 URL
 */
export function formatImageUrl(url) {
  if (!url) return ''
  // 如果已经是完整 URL，直接返回
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }
  // 否则添加 CDN 前缀
  return `${CDN_BASE}${url}`
}

/**
 * 图片预加载
 * @param {string[]} urls - 图片 URL 列表
 */
export function preloadImages(urls) {
  urls.forEach(url => {
    const img = new Image()
    img.src = formatImageUrl(url)
  })
}

/**
 * 获取图片占位符（低质量预览）
 * @returns {string} - 占位图 URL
 */
export function getPlaceholder() {
  return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+TG9hZGluZy4uLjwvdGV4dD48L3N2Zz4='
}
