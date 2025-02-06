import { createApp } from "vue";
// 注：因为项目中不需要用到这个样式表文件，所以在此处把它注释↓
// import './style.css'
import App from "./App.vue";

createApp(App).mount("#app");
const aFunction = () => 
    {
    console.log("这里是一个未被格式化的箭头函数的示例");
}
aFunction();