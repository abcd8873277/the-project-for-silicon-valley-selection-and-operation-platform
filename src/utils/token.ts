// 这个文件被用于封装在本地存储中存取数据的方法
// 在本地存储中储存数据的方法↓
export const SET_TOKEN = (token:string) => {
    localStorage.setItem('TOKEN',token)
}
// 从本地存储中获取数据的方法↓
export const GET_TOKEN = () => {
    // 注：由于该方法是被用于让外部获取在本地存储中被存储的数据，所以此处务必要使用关键字“return”来返回数据↓
    return localStorage.getItem('TOKEN')
}
// 删除本地存储中的数据的方法↓
export const REMOVE_TOKEN = () => {
    localStorage.removeItem('TOKEN')
}