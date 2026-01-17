<template>
  <div class="">
    login page
    <button @click="Login">login</button>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
const router = useRouter();
const Login = () => {
  // 设置认证token到本地存储
  localStorage.setItem("token", "xxx-yyy-zzz");
  // 跳转到首页
  // window.location.href = "/";
  router.push("/order");
};
</script>

<style scoped lang="scss">
</style>