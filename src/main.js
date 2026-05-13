import { createApp, onMounted } from 'vue'
import './style.css'
import App from './App.vue'
import router  from './route'
import store from './store'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import PanelHead from '@/components/panelHead.vue'


//刷新后的动态路由添加
const localData =  localStorage.getItem('pz_v3pz')
if(localData){
  store.commit('dynamicMenu',JSON.parse(localData).menu.routerList)
  store.state.menu.routerList.forEach(item =>{
    router.addRoute('main',item)
  })
}

router.beforeEach( (to)=>{
  const token = localStorage.getItem('pz_token')
  console.log('main.js',token)
  if(!token && to.path !== '/login'){
    return '/login'
  }else if(token && to.path === '/login'){
    return '/'
    // next('/')
  }else{
    return true
  }
} )
const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}


//路由挂载
app.component('PanelHead',PanelHead)
app.use(router)
//store 挂载
app.use(store)
app.mount("#app")

// createApp(App).mount('#app')
