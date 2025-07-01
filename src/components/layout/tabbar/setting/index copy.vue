<template>
  <el-button  size="small" @click="refreshThisPage" icon="Refresh" circle></el-button>
    <el-button  size="small" @click="switchDisplayModeBetweenNormalAndFullScreen" icon="FullScreen" circle></el-button>
    <el-button  size="small" @click="" icon="Setting" circle></el-button>
    <!-- <img src="../../../../../public/logo.png" style="width:24px;height:24px;margin:opx 10px"/> -->
    <!-- 注：使用上面的被注释的这一行代码时，终端窗口中会提示“Files in the public directory are served at the root path.
    Instead of /public/logo.png, use /logo.png.”为避免出现该提示，改用下面的这一行代码↓ -->
    <!-- <img src="../../../../../logo.png" style="width:24px;height:24px;margin:0px 10px;"/> -->
    <img :src="userStore.avatar" style="width:24px;height:24px;margin:0px 10px;border-radius:50%"/>
  <!-- 退出登录时需要用到的下拉菜单↓ -->
  <el-dropdown>
      <span class="el-dropdown-link">
        <el-icon class="el-icon-right">
          <arrow-down/>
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
</template>

<script lang="ts" setup name="Setting">
// 导入存放了与“Layout”组件有关的配置信息的“store”模块（仓库）↓
import useLayoutSettingStore from '@/store/modules/setting'
// 获取该仓库中的数据↓
let layoutSettingStore = useLayoutSettingStore()
// 导入与用户信息相关的仓库↓
import useUserStore from '@/store/modules/user'
// 获取该仓库中的数据并创建仓库实例对象↓
let userStore = useUserStore()
import {useRouter,useRoute} from 'vue-router'
// 获取路由器实例对象↓
let router = useRouter()
// 获取路由实例对象↓
let route = useRoute()
/**
 *函数“refreshThisPage”被用于“刷新当前页面”
 */
function refreshThisPage () {
  layoutSettingStore.isThePageBeRefreshed = !layoutSettingStore.isThePageBeRefreshed
}
/**
 * 函数“switchDisplayModeBetweenNormalAndFullScreen”被用于“在正常显示模式与全屏显示模式之间切换”
 */
function switchDisplayModeBetweenNormalAndFullScreen () {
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
async function logout () {
  // 退出登录时需要做的三件事情：
  // 第一件事情：通过被用于“请求退出登录”的接口来向服务器发送请求（顺便告诉服务器“本次获取的token已到期，下次登录时需要重新传送token”等），以退出登录（由于目前使用的mock接口中无这个接口，所以在此处暂不做这件事）
  // 第二件事情：清除仓库中的“username”、“avatar”、“token”等与“用户”相关的数据↓
  // userStore.afunctionForHandleUserLogout()
  await userStore.afunctionForHandleUserLogout()
  // 第三件事情：跳转到登录页面↓
  router.push({path:'/login',query:{redirect:route.path}})
}
</script>
<script lang="ts">
export default {
    name:'Setting'
}
</script>

<style scoped>

</style>