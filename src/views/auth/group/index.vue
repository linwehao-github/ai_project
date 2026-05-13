<template>
    <PanelHead :route="route"></PanelHead>
    <div>
        <el-button icon="Plus" type="primary" @click="open(null)" size="small">新增</el-button>
    </div>

    <el-table :data="tableData.list" style="width: 100%;">
      <el-table-column label="id" prop="id" width="100"></el-table-column>
      <el-table-column label="昵称" prop="name" width="100"></el-table-column>
      <el-table-column label="菜单权限" prop="permissionName" width="500px"></el-table-column>
      <el-table-column label="操作">
        <template #default="scope">
          <el-button type="primary" @click="open(scope.row)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination-info">
        <el-pagination
        :background="false" v-model:current-page="paginationData.pageNum" 
        :page-size="paginationData.pageSize"
        :total="tableData.total" size="small"
        layout="total, prev, pager, next"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"></el-pagination>
    </div>
    

    <el-dialog title="添加权限" width="600" v-model="dialogFormVisable" :before-close="beforeClose">
      <el-form ref="formRef" label-position="left" label-width="100px" :model="form" :rules="rules">
        <el-form-item v-show="false" prop="id">
          <el-input v-model="form.id"/>
        </el-form-item>
        <el-form-item label="名称" prop="name">
          <el-input placeholder="请填写权限名称"  v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="权限" prop="permissions">
          <el-tree ref="treeRef" :data="permissionData" style="max-width: 600px;" 
            node-key="id" show-checkbox :default-checked-keys="defaultKeys" :default-expanded-keys="[2]"/>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
            <el-button type="primary" @click="confirm(formRef)"  >确认</el-button>
        </div>
      </template>
    </el-dialog>
</template>


<script setup>
    import { ref,reactive,onMounted, nextTick } from 'vue';
    import { userGetMenu,userSetmenu,menuList } from '@/api';
    import PanelHead from '@/components/panelHead.vue';
import { useRoute } from 'vue-router';

    onMounted(()=>{
        //菜单数据
        userGetMenu().then(({data})=>{
            console.log('group',data)
            permissionData.value = data.data
        })
        getListData()
    })


    const route = useRoute()
    const tableData = reactive({
        list:[],
        total:0
    })
    const paginationData = reactive({
        pageNum : 1,
        pageSize: 10 
    })
    const defaultKeys = [4,5]
    const treeRef = ref(null)
    const formRef = ref(null)
    const dialogFormVisable = ref(false)
    const form = reactive({
        name : '',
        permissions : '',
        id : ''

    })
    const permissionData = ref([])
    const rules = reactive({
        name : [{required:true, trigger: 'blur',message:'请输入权限名称'}]
    })


    const handleSizeChange = (val) =>{
        paginationData.pageSize = val 
        getListData()
    }
    const handleCurrentChange = (val)=>{
        paginationData.pageNum = val
        getListData()
    }
    const open = (rowData = {}) =>{
        dialogFormVisable.value = true
        // 弹窗打开form生成异步
        nextTick(()=>{
            if(rowData){
                Object.assign(form,{id:rowData.id, name:rowData.name})
                console.log('rowData.permission',rowData.permission)
                treeRef.value.setCheckedKeys(rowData.permission)
            }
        })
    }
    const getListData = ()=>{
        menuList(paginationData).then(({data})=>{
            // console.log('paginationData',paginationData)
            // console.log('getListData',data)
            const {list,total} = data.data
            tableData.list = list
            tableData.total = total 
            console.log('tableData',tableData)
        })
    }
    const confirm = async(formEl)=>{
        if(!formEl) return 
        await formEl.validate((valid, fields)=>{
            if(valid){
                const permissions = JSON.stringify(treeRef.value.getCheckedKeys())
                userSetmenu({name:form.name, permissions, id:form.id}).then(({data})=>{
                    // console.log('success',data)
                    beforeClose()
                    getListData()
                })
            }else{
                console.log('error submit',fields)
            }
        })

    }
    const beforeClose = () =>{
        dialogFormVisable.value = false
        formRef.value.resetFields()
        treeRef.value.setCheckedKeys(defaultKeys)
    }


</script>





<style scoped lang="less">

</style>
