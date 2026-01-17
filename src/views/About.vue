<template>
  <div class="">
    about
    <button @click="goBack">返回</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
function goBack() {
  // router.back();
  // router.forward();
  router.go(-1); // 后退一页，1表示前进一页
}
</script>

<style scoped lang="scss">
</style>