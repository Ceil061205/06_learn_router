import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router';
// import Home from '../views/home.vue';
// import About from '@/views/About.vue';

// 懒加载,webpackChunkName: "home" 这是给打包后的文件命名
const Home = () => import(/* webpackChunkName: "home" */ '../views/home.vue');
const About = () => import(/* webpackChunkName: "about" */ '@/views/About.vue');

const router = createRouter({
  history: createWebHashHistory(),
  // history: createWebHistory(),
  routes: [
    // name是独一无二的标识符,可以通过name来跳转路由
    // meta可以存放路由的元信息
    {path: '/', redirect: '/home'},
    {
      path: '/home', component: Home, name: 'home', meta: { title: '首页' },
      // 嵌套路由
      children: [
        { path: '/home', redirect: '/home/recommend' },
        { path: 'recommend', component: () => import('@/views/HomeRecommend.vue') },
        { path: 'ranking', component: () => import('@/views/HomeRanking.vue') }
      ]
    },
    { path: '/about', component: About, name: 'about', meta: { title: '关于' } },
    // 动态路由匹配, 例如: /user/123
    { path: '/user/:id', component: () => import('@/views/User.vue') },
    // 404 页面 /:pathMatch(.*)后面如果加*,取出来是一个数组
    { path: '/:pathMatch(.*)', component: () => import('@/views/NotFound.vue') },
    { path: '/order', component: () => import('@/views/Order.vue') },
    { path: '/login', component: () => import('@/views/Login.vue') },
  ]
})

// 1.动态添加路由
let isAdmin = true; // 模拟是否有权限
if (isAdmin) {
  // 一级路由
  router.addRoute({ path: '/admin', component: () => import('@/views/Admin.vue') });
  // 二级路由
  router.addRoute('home', { path: 'vip', component: () => import('@/views/HomeVip.vue') });
}
// 获取所有的路由对象
// console.log(router.getRoutes());


// 2.路由导航守卫
router.beforeEach((to, from) => {
  // if ( to.path !== '/login') {
  //   return '/login' // 重定向到登录页
  // }
  // // 3. 其他情况：已登录 或 访问的是登录页 → 放行（默认return true可以省略）
  // // 返回undefined 表示进行默认的导航行为 
  // // 返回false 表示取消当前的导航行为
  // return true
  
  const token = localStorage.getItem('token');
  if ( to.path === '/order' && !token ) {
    // 未登录且访问的不是登录页
    return '/login'; // 重定向到登录页
  } else {
    // 已登录 或 访问的是登录页
    return true; // 放行
  }
})

export default router;