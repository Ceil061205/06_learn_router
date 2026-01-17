import { createApp } from 'vue'
import router from './router'
import App from './App.vue'

// localStorage.setItem('token', 'xxx-yyy-zzz');

const app = createApp(App)
app.use(router)
app.mount('#app')