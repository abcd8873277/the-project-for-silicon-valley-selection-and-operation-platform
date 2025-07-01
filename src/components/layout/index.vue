<template>
  <div class="layoutContainer">
    <!-- <h1>这里是一级路由组件——布局组件（Layout）</h1> -->
    <!-- 左侧菜单↓ -->
     <!-- 根据“导航菜单是否被折叠”来决定是否追加类名“collapsed”↓ -->
     <div class="leftSideMenu" :class="{collapsed:layoutSettingStore.isTheMenuBeCollapsed?true:false}">
     <!-- <div class="leftSideMenu"> -->
        <!-- Logo组件↓ -->
        <Logo/>
        <!-- 菜单展示区↓ -->
        <!-- ElementPlus提供的滚动条组件↓ -->
        <el-scrollbar style="height:400px;" class="scrollbar">
            <!-- 菜单组件↓ -->
            <!-- <el-menu background-color="#001529" text-color="white"> -->
            <!-- <el-menu background-color="#001529" text-color="white" mode="horizontal"> -->
            <!-- <el-menu :default-active="$route.path" background-color="#001529" text-color="white" active-text-color="skyblue"> -->
            <!-- <el-menu :default-active="$route.path" background-color="#001529" text-color="white" active-text-color="skyblue" :collapse="useLayoutSettingStore.isTheMenuBeCollapsed?true:false"> -->
            <el-menu :default-active="$route.path" background-color="#001529" text-color="white" active-text-color="skyblue" :collapse="layoutSettingStore.isTheMenuBeCollapsed?true:false">
            <!-- <el-menu :default-active="$route.path" background-color="#001529" text-color="white" collapse active-text-color="skyblue"> -->
                <!-- <el-menu-item index="1">首页</el-menu-item> -->
                <!-- <el-menu-item index="2">数据大屏</el-menu-item> -->
                <!-- 带有被折叠的项目的菜单↓ -->
                <!-- <el-sub-menu index="3"> -->
                    <!-- 为“el-sub-menu”组件传递插槽（这个插槽被用于显示“带有被折叠的项目的菜单”的“标题”）↓ -->
                    <!-- <template #title> -->
                        <!-- <span>权限管理</span> -->
                    <!-- </template> -->
                    <!-- <el-menu-item index="3-1">用户管理</el-menu-item> -->
                    <!-- <el-menu-item index="3-2">菜单管理</el-menu-item> -->
                    <!-- <el-menu-item index="3-3">角色管理</el-menu-item> -->
                <!-- </el-sub-menu> -->
                <Menu :menuList="userStore.routesDisplayInMenu"></Menu>
            </el-menu>
        </el-scrollbar>
     </div>
    <!-- 顶部导航区域↓ -->
     <div class="topNavigationRegion" :class="{collapsed:layoutSettingStore.isTheMenuBeCollapsed?true:false}">
        <Tabbar/>
     </div>
    <!-- 内容显示区域↓ -->
    <div class="main" :class="{collapsed:layoutSettingStore.isTheMenuBeCollapsed?true:false}">
        <!-- <p style="height:10000px;background-color:red;">这里是一个段落</p> -->
        <!-- <router-view></router-view> -->
        <!-- 注：把“router-view”组件不写在此处，而是把它封装到组件“Main”中的好处之一是“可以添加过渡动画”↓ -->
        <Main/>
    </div>
  </div>
</template>

<script lang="ts" setup name="Layout">
import Logo from '@/components/layout/logo/index.vue'
import Menu from '@/components/layout/menu/index.vue'
// 导入“Main”组件（它被用于展示内容，里面存放了二级路由组件的“渲染出口标签”——“router-view”）↓
import Main from '@/components/layout/main/index.vue'
// 导入位于页面顶部的导航栏组件↓
import Tabbar from '@/components/layout/tabbar/index.vue'
// 获取与“用户”相关的仓库（即“useUserStore”）↓
import useUserStore from '@/store/modules/user'
let userStore = useUserStore()
// 导入路由对象↓
import { useRoute } from 'vue-router'
// 获取当前路由对象↓
let $route = useRoute()
console.log($route.path)
// 导入存放了与“Layout”组件有关的配置信息的“store”模块（仓库）↓
import useLayoutSettingStore from '@/store/modules/setting'
// 获取与“Layout”组件有关的配置信息的仓库（即“useLayoutSettingStore”）↓
let layoutSettingStore = useLayoutSettingStore()
</script>
<script lang="ts">
export default {
    name:'Layout'
}
</script>

<style lang="scss" scoped>
.layoutContainer {
    /* 与浏览器视口的宽度和高度相等↓ */
    width:100%;
    height:100vh;
    // background:red;
    .leftSideMenu {
        color:white;
        width:$base-menu-width;
        height:100vh;
        // background:cyan;
        background:$base-menu-backgroundcolor;
        /* 注：文心快码解释了CSS样式规则中“transition:all 0.3s”的第一个值含义及可接受值：
           1. 第一个值的含义：在CSS样式规则transition:all 0.3s中，第一个值all指定了哪些CSS属性将参与过渡效果。具体来说：
           all：表示所有可过渡属性都将应用这个过渡效果。可过渡属性通常包括那些其值在一定时间内可以平滑变化的属性，如width、height、background-color等。
           2. 可接受的值：除了all之外，transition-property（即过渡效果中的第一个值）还可以接受以下类型的值：
           a.单个属性名：如background-color、width、height等，仅指定该属性应用过渡效果。
           b.多个属性名，用逗号分隔：如background-color, width，表示background-color和width两个属性都将应用过渡效果。
           c.none：表示不应用任何过渡效果。
           3.示例解释：在您提供的Vue组件样式中，“.leftSideMenu类”应用了“transition:all 0.3s;”，这意味着当类名为“leftSideMenu”的元素上的任何可过渡属性发生变化时（如width在.collapsed类被添加或移除时发生变化），这些变化将在0.3秒内平滑过渡。
           4. 结论：transition:all 0.3s中的第一个值all表示所有可过渡属性都将应用过渡效果。它可接受的值包括all、单个属性名、多个属性名（逗号分隔）以及none。↓ */
        transition:all 0.3s;
        .scrollbar {
            width:100%;
            // 注：“滚动条滚动区域的高度”需要通过计算得出（因为“滚动条滚动区域的高度”要和“左侧菜单中的Logo组件所在区域的高度”互补，二者相加后就是“浏览器视口的高度”（即“100vh”））↓
            height:calc(100vh - $base-logo-in-left-menu-height);
            .el-menu{
                // 清除“el-menu”组件提供的默认样式中的“右侧边框”↓
                border-right:none;
            }
        }
        &.collapsed {
            // width:50px;
            width:$base-menu-min-width;
        }
    }
    .topNavigationRegion {
        // 注：“顶部导航区域的宽度”需要通过计算得出（因为“顶部导航区域的宽度”要和“左侧菜单的宽度”互补，二者相加后就是“浏览器的视口宽度”（即“100%”））↓
        width:calc(100% - $base-menu-width);
        height:$base-topNavigationRegion-height;
        // background:cyan;
        top:0px;
        left:$base-menu-width;
        position:fixed;
        transition: all 0.3s;
        &.collapsed {
            // width:calc(100% - $base-menu-min-width);
            width:calc(100vw - $base-menu-min-width);
            // 注：折叠菜单时，顶部导航区域的“left”属性值要和被折叠后的菜单的宽度相等，这样做后点击扩展图标后，顶部导航区域才能被伸展出去，到达指定位置↓
            left:$base-menu-min-width;
        }
    }
    .main {
        position:absolute;
        width:calc(100% - $base-menu-width);
        height:calc(100vh - $base-topNavigationRegion-height);
        // background:yellow-green;
        // background-color:yellow-green;
        left:$base-menu-width;
        top:$base-topNavigationRegion-height;
        padding:20px;
        // 是否出现滚动条：自适应↓
        overflow:auto;
        transition: all 0.3s;
        &.collapsed {
            width:calc(100% - $base-menu-min-width);
            // 注：折叠菜单时，显示内容的主区域的“left”属性值要和被折叠后的菜单的宽度相等，这样做后点击扩展图标后，显示内容的主区域才能被伸展出去，到达指定位置↓
            left:$base-menu-min-width;
        }
    }
}
</style>