<template>
  <div>
    <!-- 位于顶部导航栏左侧的页面结构↓ -->
      <!-- 控制是否隐藏页面左侧菜单栏的图标↓ -->
      <el-icon style="margin-right:10px;" @click="changeIcon">
        <!-- <Expand/> -->
         <!-- 通过全局组件“component”+三元表达式，根据三元表达式的判断结果来决定“component”组件在此时应该被渲染为“折叠”图标还是“展开”图标↓ -->
        <!-- <component :is="isTheMenuBeCollapsed?'Fold':'Expand'"/> -->
        <!-- <component :is="layoutSettingStore.isTheMenuBeCollapsed?'Fold':'Expand'"/> -->
        <component :is="layoutSettingStore.isTheMenuBeCollapsed?'Expand':'Fold'"/>
      </el-icon>
      <!-- 面包屑组件（注：属性“separator”的中文含义是“分隔符”，属性“separator-icon”的中文含义是“分隔符图标”）↓ -->
      <el-breadcrumb separator-icon="ArrowRight">
        <!-- 注：面包屑组件需要在此处根据匹配到的路由来动态地渲染对应的组件名称↓ -->
        <!-- <el-breadcrumb-item>权限管理</el-breadcrumb-item>
        <el-breadcrumb-item>用户管理</el-breadcrumb-item>↓ -->
        <!-- 注：此处通过“v-for”指令来遍历被匹配到的路由数组，并为每一个元素渲染一个面包屑组件（注：此处通过做判断来控制面包屑组件的显示与隐藏时只能使用“v-show”，不能使用“v-if”，原因是“在vue3中,v-if与v-for同时使用时，v-for的优先级更高”）↓ -->
        <el-breadcrumb-item v-for="(item,index) in route.matched" :key="item.path" v-show="item.meta.title" :to="item.path">
          <el-icon>
            <!-- 使用全局组件“component”，根据“路由元信息”中的“icon”字段为路由数组中的每一个元素渲染一个图标↓ -->
            <component :is="item.meta.icon"></component>
          </el-icon>
          <span style="margin:0px,2px;">{{item.meta.title}}</span>
        </el-breadcrumb-item>
        <!-- <el-button @click="handlerForOutputRouteIntoTheConsole">点击此按钮把被匹配到的路由输出到控制台</el-button> -->      
      </el-breadcrumb>
  </div>
</template>

<script lang="ts" setup name="Breadcrumb">
import {ref} from 'vue'
import {useRoute} from 'vue-router'
// 导入存放了与“Layout”组件有关的配置信息的“store”模块（仓库）↓
import useLayoutSettingStore from '@/store/modules/setting'
// 获取该仓库↓
const layoutSettingStore = useLayoutSettingStore()
// 获取当前路由↓
const route = useRoute()
// 定义一个布尔值类型的响应式变量，它被用于控制页面左侧菜单栏的显示与隐藏↓
// let isTheMenuBeCollapsed = ref(false)
/**
 * 函数“changeIcon”被用于“切换位于页面左侧导航菜单栏的显示与隐藏”
 */
function changeIcon () {
  console.log('切换图标')
  // isTheMenuBeCollapsed.value = !isTheMenuBeCollapsed.value
  // 注：由于导航菜单的折叠与否将会影响到导航菜单自身、顶部导航区域和内容显示区域的宽度，会涉及到“组件间通信”（而且是“爷（Layout）孙（breadcrumb）组件间通信”），用“props”来传递数据显然不合适，因此在此处我们需要把数据“isTheMenuBeCollapsed”放到仓库中，让这个数据被所有组件共享，通过修改仓库中的这个数据来间接地实现“组件间通信”↓
  layoutSettingStore.isTheMenuBeCollapsed = !layoutSettingStore.isTheMenuBeCollapsed
}
/**
 * 函数“handlerForOutputRouteIntoTheConsole”被用于把被匹配到的路由输出到控制台↓
 */
/* function handlerForOutputRouteIntoTheConsole () {
  console.log(route) // 此处输出的内容即为被匹配到的路由对象
  console.log(route.matched) // 此处输出的内容即为被匹配到的路由数组，其中的每一个元素都是一个对象，该对象的属性即为当前路由的详细信息（例如：组件名称、路径等）
} */
</script>
<script lang="ts">
export default {
    name:'Breadcrumb'
}
</script>

<style scoped>

</style>