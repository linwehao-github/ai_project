<template>
    <el-row class="login-container" justify="center" :align="'middle'">
        <el-card style="max-width: 480px">
            <template #header>
                <div class="card-header">
                    <img :src="imgUrl" alt="">
                </div>
            </template>
            <div class="jump-link">
                <el-link type="primary" @click="handleChange">{{formType ? '返回登陆' : '注册账号'}}</el-link>
            </div>
            <el-form ref="loginFormRef" :rules="rules"  :model="loginform" style="max-width: 600px;" class="demo-ruleForm">
                <el-form-item  prop="userName">
                  <el-input placeholder="手机号" v-model="loginform.userName" prefix-icon="UserFilled"></el-input>
                </el-form-item>
                <el-form-item  prop="passWord">
                  <el-input placeholder="密码" type="password" v-model="loginform.passWord" prefix-icon="Lock"></el-input>
                </el-form-item>
                <el-form-item v-if="formType"  prop="validCode">
                  <el-input placeholder="验证码" v-model="loginform.validCode" prefix-icon="Lock">
                    <template #append>
                        <span @click="countdownChange">{{ countdown.validTest }}</span>
                    </template>
                  </el-input>
                </el-form-item>
                <el-form-item >
                  <el-button type="primary" :style="{width:'100%'}" @click="submitForm(loginFormRef)">
                    {{ formType ? '注册账号':'登录 ' }}
                  </el-button>
                </el-form-item>
            </el-form>
        </el-card>
    </el-row>
</template>

<script setup>

import { ref,reactive, computed, toRaw } from 'vue';
import { getCode,userauthentication,login,menuPermissions } from '@/api';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
// import { ElMessage } from 'element-plus';
// import img from '@/assets/login-head.png'
const imgUrl = new URL('@/assets/login-head.png',import.meta.url).href
let timer = null
const loginFormRef = ref()
const loginform = reactive({
    userName:'',
    passWord:'',
    validCode:''
})
const countdown = reactive({
    validTest:'获取验证码',
    time:30
})
const formType = ref(0)
const router = useRouter()
const store = useStore()
const routerList = computed(()=>store.state.menu.routerList)



const validateUser = (rule,value, callback)=>{
    //不能为空
    if(value === ''){
        callback(new Error('请输入账号'))
    }else{
        const commonRegex = /^(?:(?:\+|00)86)?1[3-9]\d{9}$/
        commonRegex.test(value) ? callback(): callback(new Error('手机号格式不对,请输入正确的手机号'))
    }
}
const validatePass = (rule,value, callback)=>{
    //不能为空
    if(value === ''){
        callback(new Error('请输入密码'))
    }else{
        const commonRegex = /^[a-zA-Z0-9_-]{4,16}$/
        commonRegex.test(value) ? callback(): callback(new Error('密码格式不对,请输入正确的密码'))
    }
}
const rules = reactive({
    userName : [{validator:validateUser, trigger: 'blur'}],
    passWord : [{validator:validatePass, trigger: 'blur'}]
})




const submitForm = async (formEl)=>{
    if (!formEl) return
    await formEl.validate((valid,fields) => {
        if(valid){
            // console.log(loginform,'submit!')
            //注册页面
            if (formType.value){
                userauthentication(loginform).then(({data}) => {
                    if(data.code === 10000){
                        ElMessage.success('注册成功，请登录')
                        formType.value = 0
                    }
                })
            }else{
                //登录页面
                login(loginform).then(({data}) => {
                    if(data.code === 10000){
                        ElMessage.success('登录成功')
                        console.log('登录成功',data)
                        localStorage.setItem('pz_token',data.data.token)
                        localStorage.setItem('pz_userInfo', JSON.stringify(data.data.userInfo) )
                        menuPermissions().then(({ data })=>{
                            console.log('menuPermissions',data)
                            store.commit('dynamicMenu',data.data)
                            console.log('routerList',routerList)
                            toRaw(routerList.value).forEach(item => {
                                router.addRoute('main',item)
                            });
                            router.push('/')
                        })
                    }
                })
            }
        }else{
            console.log('error submit!',fields)
        }
    })
}
//点击切换登录和注册
const handleChange =() =>{
    formType.value = formType.value ? 0:1
}
let flag = false
const countdownChange = () =>{
    if(flag){ return }
    const commonRegex = /^(?:(?:\+|00)86)?1[3-9]\d{9}$/
    if (!loginform.userName || !commonRegex.test(loginform.userName)) {
        ElMessage.error('请检查手机号是否正确')
        return 
    }
    flag = true
    timer = setInterval(()=>{
        if (countdown.time <= 1) {
            clearInterval(timer);
            countdown.time = 30
            countdown.validTest = `获取验证码`
            flag = false
        }else{
            countdown.time -= 1
            countdown.validTest = `剩余${countdown.time}s`}
    },500)
    getCode({ tel :loginform.userName }).then( ( {data } )=>{
        if(data.code === 10000){
            ElMessage.success('发送成功')
        }
        console.log(data)
    } )
}

</script>

<style  lang="less" scoped>
:deep(.el-card__header) {
    padding: 10px;
    border: 5px solid red !important;
    
  }
  .login-container {
    height: 100%;
    .card-header{
      background-color: #899fe1;
      img {
        width: 430px;
      }
    }
    .jump-link {
      text-align: right;
      margin-bottom: 10px;
    }
  }
</style>