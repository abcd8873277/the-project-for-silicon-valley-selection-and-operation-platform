<template>
  <div class="tabbar">
    <!-- <h1>这里是位于页面顶部的导航栏组件（Tabbar）</h1> -->
    <!-- <div class="leftSideOfTabbar">123</div>  -->
    <div class="leftSideOfTabbar">
      <!-- 位于顶部导航栏左侧的页面结构↓ -->
      <!-- 控制是否隐藏页面左侧菜单栏的图标↓ -->
      <!-- <el-icon style="margin-right:10px">
        <Expand/>
      </el-icon> -->
      <!-- 面包屑组件（注：属性“separator”的中文含义是“分隔符”，属性“separator-icon”的中文含义是“分隔符图标”）↓ -->
      <!-- <el-breadcrumb separator-icon="ArrowRight">
        <el-breadcrumb-item>权限管理</el-breadcrumb-item>
        <el-breadcrumb-item>用户管理</el-breadcrumb-item>        
      </el-breadcrumb> -->
      <Breadcrumb/>
    </div> 
    <!-- <div class="RightSideOfTabbar">456</div>  -->
    <div class="RightSideOfTabbar">
      <!-- <el-button  size="small" @click="" icon="Refresh" circle></el-button>
      <el-button  size="small" @click="" icon="FullScreen" circle></el-button>
      <el-button  size="small" @click="" icon="Setting" circle></el-button>
      <img src="../../../../public/logo.png" style="width:24px;height:24px;margin:opx 10px"/> -->
      <!-- 退出登录时需要用到的下拉菜单↓ -->
      <!-- <el-dropdown>
        <span class="el-dropdown-link">
          <el-icon class="el-icon-right">
            <arrow-down/>
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown> -->
      <Setting/>
    </div> 
  </div>
</template>

<script lang="ts" setup name="Tabbar">
import Breadcrumb from "@/components/layout/tabbar/breadcrumb/index.vue";
import Setting from "@/components/layout/tabbar/setting/index.vue";
</script>
<script lang="ts">
export default {
    name:'Tabbar'
}
</script>

<style lang="scss" scoped>
.tabbar{
    width:100%;
    height:100%;
    /* 注：为使得类名为“leftSideOfTabbar”和“RightSideOfTabbar”的元素能在水平方向上分别居左和居右排列，需要开启弹性盒子布局↓ */
    display:flex;
    // justify-content:spacebetween;
    justify-content:space-between;
    /* 向右的线性渐变↓ */
    // background-image:linear-gredient(to right,rgb(232,223,223),rgb(201,178,178),rgb(197,165,165));
    // 注意：此处用的是“linear-gradient”而不是“linear-gredient”（因为前者才是正确的单词拼写）↑↓
    // background-image:linear-gradient(to right,rgb(232,223,223),rgb(201,178,178),rgb(197,165,165));
    .leftSideOfTabbar{
      display:flex;
    // justify-content:space-between;
    align-items:center;
    margin-left:20px;
      div {
        display:flex;
    align-items:center;
    margin-left:20px;
      }
    }
    /* 注：此处添加“div”字样的原因是：在教学视频中，老师没有把“./breadcrumb/index.vue”中的模板中的元素放置到一个被作为根元素的“div”元素中。
    虽然这个项目是用“vue3”来写的项目，但是我仍然沿用并遵循了“vue2”中“根元素只能有一个”的规则，把这些元素放置到了同一个“div”元素中。因此，下面
    的样式实际上是对“类名”为“leftSideOfTabbar”的元素的子元素“div”及位于这个div中的内容生效（下面在“.RightSideOfTabbar”的后面加“div”字样的原因与此相同）↓ */
  //   .leftSideOfTabbar div{
  //   /* 注：同样地，为使得“控制是否隐藏页面左侧菜单栏的图标”和“面包屑组件”能在水平方向上分别居左和居右排列，需要开启弹性盒子布局↓ */
  //   display:flex;
  //   // justify-content:space-between;
  //   align-items:center;
  //   margin-left:20px;
  // }
  .RightSideOfTabbar{
    display:flex;
    align-items:center;
    margin-right:20px;
    div {
      display:flex;
    align-items:center;
    margin-left:20px;
    }
  }
  // .RightSideOfTabbar div{
  //   display:flex;
  //   align-items:center;
  //   margin-right:20px;
  // }
}
</style>