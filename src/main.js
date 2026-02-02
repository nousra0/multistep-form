import { createApp } from 'vue'
import App from './App.vue'
import VueTelInput from 'vue-tel-input'
import 'vue-tel-input/vue-tel-input.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import './assets/styles/main.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

const app = createApp(App)
app.use(VueTelInput)
app.mount('#app')
