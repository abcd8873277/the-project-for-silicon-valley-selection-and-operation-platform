// 通过“vue-router”插件来配置项目中的路由
import { createRouter, createWebHashHistory } from 'vue-router'
import {constantRoute} from '@/router/routes.ts' // 导入常量路由
// 创建路由器对象↓
let router = createRouter({
    // 配置路由的模式↓
    history: createWebHashHistory(), // 哈希模式
    // 这里是定义路由规则的地方↓
    routes: constantRoute,
    // 设置由“路由切换”导致页面发生滚动时，滚动条的行为↓
    scrollBehavior() {
        // 滚动条回到顶部↓
        return { left:0,top: 0 }
    }
})
// 导出router对象↓
export default router;