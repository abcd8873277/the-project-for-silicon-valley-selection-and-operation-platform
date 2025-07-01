// 这个文件是一个仓库，里面存放的内容是与“Layout”组件有关的配置信息↓
import { defineStore } from "pinia";
let useLayoutSettingStore = defineStore("layoutSettingStore", {
  state: () => {
    return {
      // 数据“isTheMenuBeCollapsed”被用于控制“位于页面左侧的导航菜单是否已被折叠”↓
      isTheMenuBeCollapsed: false,
      // 数据“isThePageBeRefreshed”被用于控制“页面是否已被刷新”↓
      isThePageBeRefreshed: false,
    }
  },
  actions: {},
  getters: {},

})
export default useLayoutSettingStore;