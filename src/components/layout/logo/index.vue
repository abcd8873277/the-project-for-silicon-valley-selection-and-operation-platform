<template>
<div class="logo" v-if="!setting.isTheLogoBeHidden">
    <!-- 这里是logo组件 -->
    <!-- <img src="../../../../public/logo.png" alt=""/> -->
    <img :src="setting.logo" alt=""/>
    <!-- <p>硅谷甄选运营平台</p> -->
    <p>{{ setting.title }}</p>
</div>
</template>
<script setup lang="ts" name="Logo">
// 在此处导入设置“项目标题”和“logo图片”所需的配置文件↓
import setting from "@/setting"
</script>
<script lang="ts">
export default {
    name:'Logo'
}
</script>
<style lang="scss" scoped>
.logo {
    width:100%;
    height:$base-logo-in-left-menu-height;
    color:white;
    /* 开启弹性盒子布局，以让logo组件中的图片和文字在同一行上从左向右水平排列↓ */
    display:flex;
    align-items: center;
    // padding:20px;
    padding:10px;
    img {
        width:40px;
        height:40px;
    }
    p {
        font-size:$base-logo-in-left-menu-textsize;
        margin-left:10px;
    }
}
</style>