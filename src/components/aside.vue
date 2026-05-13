<template>
  <el-menu :style="{width: !isCollapse ?'230px':'64px'}"
    active-text-color="#ffd04b" background-color="#545c64" class="aside-container"
    text-color="#fff" @open="handleOpen" @close="handleClose" 
    :collapse="isCollapse"  @select="handleSelect" :default-active="active">
    <p class="logo-ip">{{isCollapse ? 'lin': "lin的陪诊" }}</p>
    <TreeMeun :index="1" :menuData="menuData"></TreeMeun>
  </el-menu>
</template>

<script setup>
import TreeMeun from './treeMeun.vue';
import { useRouter } from 'vue-router';
import { reactive,computed } from 'vue'
import { useStore } from 'vuex';  

const router = useRouter()
// const menuData = reactive(router.options.routes[0].children)
const menuData = computed(()=>store.state.menu.routerList)
const store = useStore()
const isCollapse =  computed( () => store.state.menu.isCollapse )
const active = computed(()=>store.state.menu.menuActive)

// console.log(router,'router')

const handleOpen = (key, keyPath) => { }
const handleClose = (key, keyPath) => { }
const handleSelect = (index, indexPath) =>{}


</script>


<style lang="less" scoped>
.aside-container {
  height: 100%;

  .logo-ip {
    font-size: 20px;
    text-align: center;
    height: 50px;
    line-height: 50px;
    color: #fff;
  }
}
</style>
