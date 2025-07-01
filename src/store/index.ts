// 这个仓库是整个项目的大仓库
import {createPinia} from 'pinia'
// 创建一个pinia实例（即创建一个大仓库）↓
const pinia = createPinia()
// 注：由于在入口文件“main.ts”中需要导入pinia实例，所以在此处需要将创建的pinia实例导出↓
export default pinia