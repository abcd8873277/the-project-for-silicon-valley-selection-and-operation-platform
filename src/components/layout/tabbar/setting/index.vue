<template>
  <div>
    <el-button size="small" @click="refreshThisPage" icon="Refresh" circle></el-button>
    <el-button size="small" @click="switchDisplayModeBetweenNormalAndFullScreen" icon="FullScreen" circle></el-button>
    <!-- “el-popover”是“弹出框组件”（注：属性“placement”的含义是“弹出框出现的位置”，默认值为“底部”，可接受的值见ElementPlus的官方文档）↓ -->
    <el-popover placement="bottom" title="主题设置" :width="300" trigger="hover">
      <template #default>
        <el-form label-width="70px">
          <el-form-item label="主题颜色">
            <!-- 取色器组件（注：属性“predefine”表示“预定义的颜色”，“v-model”绑定的变量表示“用户当前选中的颜色”，“show-alpha”表示“是否支持透明度选择”）↓ -->
            <el-color-picker v-model="color" @change="setColorForTheme" size="small" show-alpha :predefine="predefineColors" />
          </el-form-item>
          <el-form-item label="暗黑模式">
            <!-- <el-switch v-model="hasTheDarkModeBeenActivated" size="small" active-text="开" inactive-text="关" /> -->
            <!-- 注：属性“inline-prompt”的意思是“内联提示”，被用于“把文字或图标显示在开关内部”↓ -->
            <el-switch v-model="hasTheDarkModeBeenActivated" @change="handlerForActivateDarkMode" size="small" inline-prompt active-icon="Moon" inactive-icon="Sunny" />
          </el-form-item>
        </el-form>
      </template>
      <template #reference>
        <el-button size="small" @click="" icon="Setting" circle></el-button>
      </template>
    </el-popover>
    <!-- <img src="../../../../../public/logo.png" style="width:24px;height:24px;margin:opx 10px"/> -->
    <!-- 注：使用上面的被注释的这一行代码时，终端窗口中会提示“Files in the public directory are served at the root path.
      Instead of /public/logo.png, use /logo.png.”为避免出现该提示，改用下面的这一行代码↓ -->
    <!-- <img src="../../../../../logo.png" style="width:24px;height:24px;margin:0px 10px;"/> -->
    <img :src="userStore.avatar" style="width:24px;height:24px;margin:0px 10px;border-radius:50%" />
    <!-- 退出登录时需要用到的下拉菜单↓ -->
    <el-dropdown>
      <span class="el-dropdown-link">
        <el-icon class="el-icon-right">
          <arrow-down />
        </el-icon>
        <!-- admin -->
        {{ userStore.username }}
      </span>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script lang="ts" setup name="Setting">
import { ref } from 'vue'
// 导入存放了与“Layout”组件有关的配置信息的“store”模块（仓库）↓
import useLayoutSettingStore from '@/store/modules/setting'
// 获取该仓库中的数据↓
let layoutSettingStore = useLayoutSettingStore()
// 导入与用户信息相关的仓库↓
import useUserStore from '@/store/modules/user'
// 获取该仓库中的数据并创建仓库实例对象↓
let userStore = useUserStore()
import { useRouter, useRoute } from 'vue-router'
// 获取路由器实例对象↓
let router = useRouter()
// 获取路由实例对象↓
let route = useRoute()
// 下面是“颜色选择器”组件需要用到的数据↓
const color = ref('rgba(255, 69, 0, 0.68)')
const predefineColors = ref([
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  'rgba(255, 69, 0, 0.68)',
  'rgb(255, 120, 0)',
  'hsv(51, 100, 98)',
  'hsva(120, 40, 94, 0.5)',
  'hsl(181, 100%, 37%)',
  'hsla(209, 100%, 56%, 0.73)',
  '#c7158577',
])
let hasTheDarkModeBeenActivated = ref<boolean>(false) // 定义一个变量来控制暗黑模式是否已被激活（注：在“暗黑模式”被激活时，该变量的值为“true”；反之，则为“false”）

/**
 *函数“refreshThisPage”被用于“刷新当前页面”
 */
function refreshThisPage() {
  layoutSettingStore.isThePageBeRefreshed = !layoutSettingStore.isThePageBeRefreshed
}
/**
 * 函数“switchDisplayModeBetweenNormalAndFullScreen”被用于“在正常显示模式与全屏显示模式之间切换”
 */
function switchDisplayModeBetweenNormalAndFullScreen() {
  console.log(document.fullscreenElement)
  // 注：属性“fullscreenElement”在DOM对象（document对象）上，它可以被用来判断“当前的显示模式是否为全屏”（当当前处于“全屏模式”时，该属性的值为“true”；当当前未处于“全屏模式”时，该属性的值为“null”（即“false”））↓
  let isTheDisplayModeInFullScreenNow = document.fullscreenElement
  if (!isTheDisplayModeInFullScreenNow) {
    // 进入全屏模式↓
    document.documentElement.requestFullscreen()
  } else {
    // 退出全屏模式↓
    document.exitFullscreen()
  }
}
/**
 * 函数“logout”被用于“退出登录”
 */
async function logout() {
  // 退出登录时需要做的三件事情：
  // 第一件事情：通过被用于“请求退出登录”的接口来向服务器发送请求（顺便告诉服务器“本次获取的token已到期，下次登录时需要重新传送token”等），以退出登录（由于目前使用的mock接口中无这个接口，所以在此处暂不做这件事）
  // 第二件事情：清除仓库中的“username”、“avatar”、“token”等与“用户”相关的数据↓
  // userStore.afunctionForHandleUserLogout()
  await userStore.afunctionForHandleUserLogout()
  // 第三件事情：跳转到登录页面↓
  router.push({ path: '/login', query: { redirect: route.path } })
}
/**
 * @description 处理“暗黑模式是否已被激活”的事件处理函数
 * @param value 暗黑模式是否已被激活（注：在“暗黑模式”被激活时，该参数的值为“true”；反之，则为“false”）
 */
function handlerForActivateDarkMode(value: boolean) {
  hasTheDarkModeBeenActivated.value = value
  // 注：以下内容是文心快码对“为什么通过document.documentElement可以访问到文档根节点”的解释：document.documentElement是浏览器提供的标准API，用于访问当前文档的根元素。它返回一个HTMLElement对象，表示文档的根元素（在HTML文档中通常是<html>元素）。↓
  let theRootNodeOfDocument = document.documentElement
  console.log(theRootNodeOfDocument) // 在控制台中打印出整个“html”元素
  // 根据暗黑模式的状态切换类样式
  if (value) {
    theRootNodeOfDocument.classList.add('dark');
  } else {
    theRootNodeOfDocument.classList.remove('dark');
  }
}
/**
 * @description 设置主题颜色
 */
function setColorForTheme() {
  console.log(color.value) // 在控制台中打印出用户当前选中的颜色（例如“rgba(157, 111, 94, 0.68)”）
  let theRootNodeOfDocument = document.documentElement
  // console.log(theRootNodeOfDocument.style) // 打印出根元素的样式对象：“CSSStyleDeclaration {accentColor: '', additiveSymbols: '', alignContent: '', alignItems: '', alignSelf: '', …}”
  theRootNodeOfDocument.style.setProperty('--el-color-primary', color.value) // 通过样式对象身上的“setProperty”方法来设置主题颜色（在本项目中，主题颜色主要用于按钮的背景色）（注：该方法接受三个参数，第一个参数是要设置的CSS属性名，第二个参数是该属性的值，第三个参数是优先级，此处不设置）
}
</script>
<script lang="ts">
export default {
  name: 'Setting'
}
</script>

<style scoped></style>