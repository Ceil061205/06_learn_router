<template>
  <div class="">
    <div class="nav">
      <!-- 使用replace切换不会记录到历史中,前后切不回去 -->
      <!-- <router-link :to="{ path: '/home' }" replace>Home</router-link> -->
      <router-link to="/home" replace>Home</router-link>
      <router-link to="/about" replace>About</router-link>
      <router-link to="/user/123" replace>User1</router-link>
      <router-link to="/user/456" replace>User2</router-link>
      <router-link to="/order" replace>Order</router-link>

      <span @click="homeSpanClick">首页</span>
      <button @click="aboutSpanClick">关于</button>
    </div>
    <router-view />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
function homeSpanClick() {
  // router.push({ name: 'home' });

  // 一般用路径来跳转
  router.push({
    path: '/home',
    query: {
      name: '张三'
    }
  });
}
function aboutSpanClick() {
  router.push('/about');
}
</script>

<style>
  /* 这个class是默认加上的,也可以自己写 */
  .router-link-active {
    color: red;
    font-weight: bold;
  }
</style>