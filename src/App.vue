<template>
  <div>
    <!-- <h1>这里是根组件</h1> -->
    <!-- 在此处放置“路由出口组件”，测试路由是否已被成功配置↓ -->
    <router-view></router-view>
     <!-- <el-icon>
      <Plus/>
     </el-icon> -->
  </div>
</template>

<script lang="ts" setup name="App">
import { onMounted } from 'vue';
import {requestLogin} from '@/api/user'
/* onMounted(() => {
  requestLogin({username:'admin',password:'111111'})
}); */
</script>

<style scoped>

</style>