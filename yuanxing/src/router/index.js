import Vue from 'vue'
import VueRouter from 'vue-router'
import lanhu_yixiangdanliebiao from '../views/lanhu_yixiangdanliebiao/index.vue'
import lanhu_xiangqingye from '../views/lanhu_xiangqingye/index.vue'
import lanhu_gerenzhongxin from '../views/lanhu_gerenzhongxin/index.vue'
import lanhu_denglu from '../views/lanhu_denglu/index.vue'
import lanhu_mulu from '../views/lanhu_mulu/index.vue'

Vue.use(VueRouter)

const routes = [
    {
    path: '/',
    redirect: "/lanhu_yixiangdanliebiao"
  },
  {
    path: '/lanhu_yixiangdanliebiao',
    name: 'lanhu_yixiangdanliebiao',
    component: lanhu_yixiangdanliebiao
  },
  {
    path: '/lanhu_xiangqingye',
    name: 'lanhu_xiangqingye',
    component: lanhu_xiangqingye
  },
  {
    path: '/lanhu_gerenzhongxin',
    name: 'lanhu_gerenzhongxin',
    component: lanhu_gerenzhongxin
  },
  {
    path: '/lanhu_denglu',
    name: 'lanhu_denglu',
    component: lanhu_denglu
  },
  {
    path: '/lanhu_mulu',
    name: 'lanhu_mulu',
    component: lanhu_mulu
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
