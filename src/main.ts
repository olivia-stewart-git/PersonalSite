import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/global.css'
import { useClickEffect } from './composables/useClickEffect'

const app = createApp(App)
app.use(router)
app.mount('#app')

const { install } = useClickEffect()
install()
