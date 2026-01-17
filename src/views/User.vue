<template>
  <div class="">
    <!-- 在末班中获取动态路由参数 -->
     <h2>{{ $route.params.id }}</h2>
    user
  </div>
</template>

<script setup>
import { useRoute, onBeforeRouteUpdate } from 'vue-router';

// 获取route跳转id
// 想要每次路由变化都获取最新的参数,需要路由守卫或者监听$route
onBeforeRouteUpdate((to, from) => {
  // 每次路由变化都会执行，获取最新的参数id
  // 这里的to是即将要进入的路由对象，from是离开的路由对象
  console.log(to.params.id);
});
</script>

<style scoped lang="scss">
</style>