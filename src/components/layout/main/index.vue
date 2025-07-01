<template>
  <div>
    <!-- <h3>这里是被用于展示内容的组件</h3> -->
    <!-- <router-view></router-view> -->
     <!-- 注：此处传递了插槽，通过全局组件“component”来渲染需要被渲染的组件↓ -->
     <router-view v-slot="{Component}">
        <transition name="fade">
            <!-- 在此处渲染一级路由组件——“布局组件”（layout）的子路由组件↓ -->
            <component :is="Component" v-if="isThisComponentWillBeShow"></component>
        </transition>
     </router-view>
  </div>
</template>

<script lang="ts" setup name="Main">
import {watch,ref,nextTick} from 'vue'
// 导入存放了与“Layout”组件有关的配置信息的“store”模块（仓库）↓
import useLayoutSettingStore from '@/store/modules/setting'
// 获取该仓库中的数据↓
let layoutSettingStore = useLayoutSettingStore()
// 定义一个响应式数据，它被用于控制“当前组件是否需要被渲染”↓
let isThisComponentWillBeShow = ref(true)
// 监听该仓库中被用于控制“页面是否被刷新”的数据是否发生了变化（如果发生了变化，则说明用户点击过“刷新按钮”）↓
watch(()=>layoutSettingStore.isThePageBeRefreshed,()=>{
    // console.log("页面被刷新了！")
    // 当用户点击“刷新按钮”时，将该响应式数据设置为“false”（即销毁通过全局组件“component”来渲染的“layout”组件的子路由组件），以便在下一次渲染时，该组件不会被渲染↓
    isThisComponentWillBeShow.value = false
    // 使用“nextTick”函数（以确保“DOM被更新完毕”），在下一次DOM被更新完毕后，再将该响应式数据设置为“true”，以便在下一次渲染时，通过全局组件“component”来渲染的“layout”组件的子路由组件可以被渲染↓
    nextTick(()=>{
        isThisComponentWillBeShow.value = true
    })
})
</script>
<script lang="ts">
export default {
    name:'Main'
}
</script>
<style scoped>
/* 在此处设置过渡动画中的“进入、激活、离开（结束）阶段”的样式↓（注：此处的“类名”相当于“vue2”中的“v-enter”（注意：在“vue2”中，第一个类名没有后缀“from”，到了“vue3”才为第一个类名添加了后缀“from”，以使得第一个类名中的后缀“from”和第三个类名中的后缀“to”前后对称，便于记忆）、“v-enter-active”、“v-enter-to”，只是把前缀“v”换成了“fade”↓） */
.fade-enter-from {
    opacity:0;
    /* 从0度开始旋转↓ */
    /* transform:rotate(0deg); */
    /* 缩放：从0倍放大到1倍↓ */
    transform:scale(0);
}
.fade-enter-active {
    /* transition:all 1s; */
    transition:all 0.3s;
}
.fade-enter-to {
    opacity:1;
    /* 旋转到第360度↓ */
    /* transform:rotate(360deg); */
    transform:scale(1);
}
</style>