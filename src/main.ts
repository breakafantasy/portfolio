import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { reveal } from './directives/reveal'

const app = createApp(App)
// 全局注册 v-reveal 滚动入场指令
app.directive('reveal', reveal)
app.mount('#app')
