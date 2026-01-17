<template>
  <div class="">
    home
    <div class="nav">
      <router-link to="/home/recommend">Recommend</router-link>
      <router-link to="/home/ranking">Ranking</router-link>

      <!-- 配合编程式路由 -->
      {{ $route.query }}
    </div>
    <router-view></router-view>

    <button @click="Logout">logout</button>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();
const Logout = () => {
  localStorage.removeItem("token");
};
</script>

<style scoped lang="scss">
</style>