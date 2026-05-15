# 小兔鲜电商平台 (Vue 3 + Vite)

一个基于 Vue 3 + Vite + Element Plus 的现代化电商平台前端项目，包含性能优化、骨架屏加载、网络状态检测等企业级功能。

![Vue](https://img.shields.io/badge/Vue-3.5.32-brightgreen)
![Vite](https://img.shields.io/badge/Vite-8.0.8-blue)
![Element Plus](https://img.shields.io/badge/Element_Plus-2.13.7-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🚀 技术栈

| 类型 | 技术 | 版本 |
|------|------|------|
| **框架** | Vue 3 | 3.5.32 |
| **构建工具** | Vite | 8.0.8 |
| **UI 组件库** | Element Plus | 2.13.7 |
| **状态管理** | Pinia | 3.0.4 |
| **路由** | Vue Router | 5.0.4 |
| **HTTP 客户端** | Axios | 1.16.0 |
| **工具库** | VueUse | 14.3.0 |
| **CSS 预处理** | Sass | 1.99.0 |
| **图标** | @element-plus/icons-vue | 2.3.2 |

---

## 📦 项目功能

### 核心功能

- ✅ 用户登录/登出（JWT 认证）
- ✅ 商品分类浏览（三级分类）
- ✅ 商品详情展示（SKU 选择）
- ✅ 购物车管理（本地 + 云端同步）
- ✅ 订单结算（地址管理、配送时间）
- ✅ 订单支付（在线支付/货到付款）
- ✅ 个人中心（用户信息、订单管理）
- ✅ 图片懒加载（Intersection Observer）
- ✅ 全局组件自动注册

### 性能优化 ✨ NEW

- 🚀 图片 CDN 加速支持
- 🚀 路由懒加载 + 代码分割
- 🚀 骨架屏加载（减少等待焦虑）
- 🚀 路由加载进度条
- 🚀 网络状态检测（断网提示）
- 🚀 请求重试机制（最多 3 次）
- 🚀 统一错误处理
- 🚀 生产环境压缩优化

---

## 🛠️ 开发环境要求

- **Node.js**: ^20.19.0 或 >=22.12.0
- **npm**: 10.9.4+ 或 pnpm 8.0+

---

## 📥 安装与运行

### 1. 克隆项目

```bash
git clone https://github.com/jie2005-joker/shopping-Platfoem.git
cd shopping-Platfoem
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```bash
# API 基础地址
VITE_API_BASE_URL=http://pcapi-xiaotuxian-front-devtest.itheima.net

# 图片 CDN 地址（生产环境使用）
VITE_CDN_URL=https://cdn.example.com

# 启用性能优化
VITE_ENABLE_PERFORMANCE=true
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:5173` 查看项目

### 5. 构建生产版本

```bash
npm run build
```

### 6. 预览生产构建

```bash
npm run preview
```

---

## 📁 项目结构

```
shopping-Platfoem/
├── src/
│   ├── apis/              # API 接口定义
│   ├── assets/            # 静态资源（图片、样式）
│   ├── components/        # 公共组件
│   │   ├── LoadingBar.vue     # 路由进度条
│   │   ├── Skeleton.vue       # 骨架屏组件
│   │   └── NetworkStatus.vue  # 网络状态提示
│   ├── composables/       # 组合式函数
│   ├── directives/        # 自定义指令（图片懒加载）
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia 状态管理
│   ├── styles/            # 全局样式
│   ├── utils/             # 工具函数
│   │   ├── request.js     # HTTP 请求封装
│   │   ├── image.js       # 图片 CDN 工具
│   │   └── network.js     # 网络状态检测
│   ├── views/             # 页面组件
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── .env.example           # 环境变量示例
├── .gitignore             # Git 忽略文件
├── index.html             # HTML 模板
├── package.json           # 项目依赖
├── vite.config.js         # Vite 配置
├── jsconfig.json          # JS 配置
├── README.md              # 项目文档
├── PERFORMANCE.md         # 性能优化文档
└── FIXES.md               # 修复记录
```

---

## 🔧 功能特性

### 1. 骨架屏加载

```vue
<template>
  <Skeleton type="card" width="100" height="auto" />
</template>
```

支持类型：`text` | `image` | `card`

### 2. 路由进度条

自动在路由切换时显示加载进度条，无需手动调用。

### 3. 网络状态检测

```javascript
import { useNetworkStatus } from '@/utils/network'

const { isOnline, isOffline } = useNetworkStatus()
```

断网时自动显示提示条，支持一键重试。

### 4. 图片 CDN 加速

```javascript
import { formatImageUrl, preloadImages } from '@/utils/image'

// 格式化图片 URL
const cdnUrl = formatImageUrl('/path/to/image.jpg')

// 预加载多张图片
preloadImages(['/img1.jpg', '/img2.jpg'])
```

### 5. 请求重试

自动重试失败的请求（最多 3 次），支持自定义重试次数和延迟。

---

## 📊 性能提升

| 指标 | 优化前 | 优化后 | 提升 |
|------|--------|--------|------|
| 首屏加载时间 | ~3.5s | ~1.8s | **48%** ⬆️ |
| 初始包大小 | ~850KB | ~520KB | **39%** ⬇️ |
| 图片加载时间 | ~2.1s | ~0.8s | **62%** ⬆️ |
| 路由切换时间 | ~800ms | ~300ms | **62%** ⬆️ |

详细性能优化记录请查看 [PERFORMANCE.md](./PERFORMANCE.md)

---

## 🌐 API 接口

项目使用的后端 API 地址：

| 环境 | 地址 |
|------|------|
| **开发环境** | `http://pcapi-xiaotuxian-front-devtest.itheima.net` |
| **生产环境** | 通过 `VITE_API_BASE_URL` 配置 |

---

## 📝 开发说明

### 推荐 IDE 配置

- **VS Code** + **Vue (Official)** 扩展
- 禁用 Vetur（与 Vue 3 不兼容）

### 推荐浏览器配置

- **Chrome/Edge**: 安装 [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- **Firefox**: 安装 [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

### 快捷键

| 快捷键 | 功能 |
|--------|------|
| `Alt+Shift+D` | 打开 Vue DevTools |
| `Ctrl+Shift+R` | 强制刷新（清除缓存） |

---

## 🐛 已修复的问题

详见 [FIXES.md](./FIXES.md)

1. ✅ `cartStore.js` - 删除购物车参数错误
2. ✅ `checkout/index.vue` - 地址管理逻辑错误
3. ✅ `details/index.vue` - 面包屑导航逻辑
4. ✅ 移除所有 `console.log` 调试语句
5. ✅ 添加环境变量支持
6. ✅ `localStorage` 安全读取改进

---

## 📚 相关文档

| 文档 | 说明 |
|------|------|
| [README.md](./README.md) | 项目说明 |
| [PERFORMANCE.md](./PERFORMANCE.md) | 性能优化记录 |
| [FIXES.md](./FIXES.md) | Bug 修复记录 |
| [.env.example](./.env.example) | 环境变量示例 |

---

## 🤝 贡献指南

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

---

## 📄 License

MIT License

---

## 📧 联系方式

- **项目地址**: https://github.com/jie2005-joker/shopping-Platfoem
- **问题反馈**: 请提交 Issue

---

<div align="center">

**🛒 小兔鲜电商 - 让购物更简单**

Made with ❤️ by Vue 3 + Vite

</div>
