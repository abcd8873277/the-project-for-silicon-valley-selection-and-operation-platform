// 此文件被用于让用户配置本项目中的logo组件中的图片和文字
export default {
    title:'硅谷甄选运营平台', // 在此处配置本项目的标题文字（也就是显示在logo组件中的文字）
    // logo:'/public/logo.png', // 在此处配置本项目的logo图片的所在路径
    // 注：在此处，代码不能向上面的这一行代码中这样写，而要改用下面的这一行代码，原因是：用上面的这一行代码时，页面中的logo图片将不能被显示出来，且终端窗口中会提示“Files in the public directory are served at the root path.Instead of /public/logo.png, use /logo.png.”（这句话的中文含义：公共目录中的文件将在根路径下提供。请使用“/logo.png”来替代“/public/logo.png”）↓
    logo:'/logo.png',
    isTheLogoBeHidden:false, // 在此处配置是否隐藏logo组件，true为隐藏，false为显示（默认显示）
}