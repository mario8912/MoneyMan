import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/styles/custom.scss'
import 'bootstrap/js/dist/offcanvas'
import 'bootstrap/js/dist/dropdown'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
