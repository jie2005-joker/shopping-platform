import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/views/Layout/home.vue'),
      children: [
        {
          path: '',
          component: () => import('@/views/Home/index.vue'),
          meta: { title: '首页' }
        },
        {
          path: 'category/:id',
          component: () => import('@/views/Category/index.vue'),
          meta: { title: '分类' }
        },
        {
          path: 'category/sub/:id',
          component: () => import('@/views/subCategory/index.vue'),
          meta: { title: '子分类' }
        },
        {
          path: 'details/:id',
          component: () => import('@/views/details/index.vue'),
          meta: { title: '商品详情' }
        },
        {
          path: 'cartList',
          component: () => import('@/views/cartList/index.vue'),
          meta: { title: '购物车' }
        },
        {
          path: 'checkout',
          component: () => import('@/views/checkout/index.vue'),
          meta: { title: '结算页' }
        },
        {
          path: 'pay',
          component: () => import('@/views/pay/index.vue'),
          meta: { title: '支付' }
        },
        {
          path: 'paycallback',
          component: () => import('@/views/pay/payCallBack.vue'),
          meta: { title: '支付回调' }
        },
        {
          path: 'member',
          redirect: '/member/user',
          component: () => import('@/views/member/index.vue'),
          meta: { title: '个人中心' },
          children: [
            {
              path: 'user',
              component: () => import('@/views/member/component/userInfo.vue'),
              meta: { title: '用户信息' }
            },
            {
              path: 'order',
              component: () => import('@/views/member/component/userOrder.vue'),
              meta: { title: '我的订单' }
            }
          ]
        }
      ]
    },
    {
      path: '/login',
      component: () => import('@/views/Login/index.vue'),
      meta: { title: '登录' }
    }
  ],
  scrollBehavior: (to, from, savedPosition) => {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// 全局路由守卫 - 设置页面标题
router.beforeEach((to, from, next) => {
  const title = to.meta.title || '小兔鲜电商'
  document.title = `${title} - 小兔鲜电商`
  next()
})

export default router
