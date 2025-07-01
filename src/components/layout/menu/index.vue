<template>
  <!-- 注：B站网友说去掉最外层的div元素，则可以去除菜单被折叠后，菜单项上显示的箭头（已测，可行）↓ -->
  <!-- <h1>这里是根据项目中的路由表生成的菜单</h1> -->
  <!-- <p>{{ menuList }}</p> -->
  <!-- <div>
  </div> -->
  <template v-for="(item, index) in menuList" :key="item.path">
    <!-- 菜单项中没有子项（即没有二级路由（子路由））时的情况↓ -->
    <template v-if="!item.children">
      <el-menu-item v-if="!item.meta.hidden" :index="item.path" @click="goToThisRoute">
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <template #title>
          <!-- 注：（此处有坑）把图标放到插槽中会导致折叠导航菜单时菜单项中的标题文字和图标被一起折叠↓，因此需要把图标放到插槽的外面↑ -->
          <!-- <el-icon> -->
            <!-- 注：此处使用了“vue框架”提供的全局组件“component”来完成“根据路由元信息中的图标名称来动态地生成菜单图标”这个功能（从“语义化”的角度来看，因为单词“is”有“是某个东西”的含义，所以可以说：在此处，属性“is”的值决定了全局组件“component”将扮演一个什么样的组件）↓ -->
            <!-- <component :is="item.meta.icon"></component> -->
          <!-- </el-icon> -->
          <!-- <span>这里是导航菜单中，位于每一个菜单项中标题文字前面的图标的占位区域&nbsp;</span> -->
          <!-- <span>{{ item.path }}</span> -->
          <span>{{ item.meta.title }}</span>
        </template>
      </el-menu-item>
    </template>
    <!-- 注：当二级路由（子路由）有且只有一个时，此处仍然使用“el-menu-item”组件来展示它（因为此时没有必要使用“el-sub-menu”组件去做折叠）↓ -->
    <template v-if="item.children && item.children.length == 1">
      <el-menu-item v-if="!item.children[0].meta.hidden" :index="item.children[0].path" @click="goToThisRoute">
        <el-icon>
          <component :is="item.children[0].meta.icon"></component>
        </el-icon>
        <template #title>
          <!-- <el-icon>
            <component :is="item.children[0].meta.icon"></component>
          </el-icon> -->
          <span>{{ item.children[0].meta.title }}</span>
        </template>
      </el-menu-item>
    </template>
    <!-- 菜单项中有子项（子路由（二级路由）），且其个数大于1时的情况↓ -->
    <el-sub-menu :index="item.path" v-if="item.children && item.children.length > 1">
      <template #title>
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <span>{{ item.meta.title }}</span>
      </template>
      <!-- 递归调用“Menu”组件，把“子路由所在数组”作为传递给它的数据，通过它来生成层级更深的菜单项↓ -->
      <Menu :menuList="item.children"></Menu>
    </el-sub-menu>
  </template>
</template>

<script lang="ts" setup name="Menu">
// 获取父组件传递过来的包含目前项目中所有的需要被使用到的路由规则的数组↓
const props = defineProps(['menuList'])
import { useRouter } from 'vue-router'
// 获取路由器对象↓
let router = useRouter()
/**
 *函数“goToThisRoute”是用来实现点击菜单项时，跳转到对应的路由的函数，它会注入“组件实例”（VueComponent，VC）作为参数，以便在其中获取到点击的菜单项对应的路由路径，进而实现跳转的功能。
 */
const goToThisRoute = (vc: any) => {
  console.log(vc) // Proxy {index: '/home', indexPath: ComputedRefImpl, active: ComputedRefImpl}（此处打印出了点击的菜单项对应的路由路径等信息）
  console.log(vc.index) // /home（此处打印出了点击的菜单项对应的路由路径）
  console.log(router) // 此处打印出了路由器对象：{currentRoute: RefImpl, listening: true, addRoute: ƒ, removeRoute: ƒ, hasRoute: ƒ, ...}
  // 使用“编程式路由导航”，调用路由器的“push”方法，实现跳转↓
  router.push(vc.index)
}
</script>
<!-- 注：1.老师说在此处需要使用“选项式API”为Menu组件定义名称，否则它无法被递归调用；2.两个“script”标签被同时使用时，它们使用的编程语言必须一致，否则浏览器会报错↓ -->
<script lang="ts">
export default {
  name: 'Menu',
}
</script>
<style scoped></style>