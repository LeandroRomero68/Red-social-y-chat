import './style.css';
import { createApp } from "vue";
import router from './router/router.js';
import App from './App.vue';
import '@fortawesome/fontawesome-free/css/all.min.css'

const app = createApp(App);

app.use(router);

app.mount ('#app');