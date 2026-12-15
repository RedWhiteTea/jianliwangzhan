import { createApp } from 'vue'

import '@fontsource-variable/manrope'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/element.css'

import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'

createApp(App).use(router).directive('reveal', reveal).mount('#app')
