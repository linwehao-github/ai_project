<template>
    <PanelHead :route="route"></PanelHead>

    <el-table :data="tableData.list" style="width: 100%;">
      <el-table-column label="id" prop="id" width="100"></el-table-column>
      <el-table-column label="昵称" prop="name" width="100"></el-table-column>
      <el-table-column label="所属组别" prop="permissions_id" >
        <template #default="scope">
          {{ permissionName(scope.row.permissions_id) }}
        </template>
      </el-table-column>
      <el-table-column label="手机号" prop="mobile"></el-table-column>
      <el-table-column label="状态" prop="active">
        <template #default="scope">
          <el-tag :type="scope.row.active ? 'success' : 'danger'">{{ scope.row.active ? '正常' : '失效' }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" >
        <template #default="scope">
            <div class="flex-box">
                <el-icon> <Clock> </Clock> </el-icon>
                <span style="margin-left: 10px;">{{ scope.row.create_time }}</span>
            </div>
        </template>
      </el-table-column> 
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
        <el-form-item label="手机号" prop="mobile">
          <el-input  v-model="form.mobile" disabled></el-input>
        </el-form-item>
        <el-form-item label="昵称" prop="name">
          <el-input  v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="菜单权限" prop="permissions_id">
            <el-select v-model="form.permissions_id" placeholder="请选择菜单权限" style="width: 240px;">
              <el-option
                v-for="item in options"
                :key="item.id"
                :label="item.name"
                :value="item.id"></el-option>
            </el-select>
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
import { authAdmin,menuSelectList,updateUser } from '@/api';
import { onMounted, reactive, ref} from 'vue';
import dayjs from 'dayjs';
import { useRoute } from 'vue-router';



    const route = useRoute()
    console.log('admin-route',route)
    const paginationData = reactive({
        pageNum :1,
        pageSize:10
    })
    const tableData = reactive({
            list:[],
            total:0
        })
    const formRef = ref()
    const options = ref([])
    const dialogFormVisable = ref(false)
    const form = reactive({
        name:'',
        permissions_id:''
    })
    const rules = reactive({
        name : [{required:true, trigger: 'blur',message:'请输入昵称'}],
        permissions_id :[{required:true, trigger: 'blur',message:'请选择菜单权限'}]
    })


    onMounted(()=>{
        getListData()
        menuSelectList().then(({data})=>{
            // console.log('menuSelectList',data)
            options.value = data.data
        })
    })


    //请求列表
    const getListData = () =>{
         authAdmin(paginationData).then(({data})=>{
            console.log(data,'authAdmin')
            const {list,total} = data.data
            list.forEach(item => {
                item.create_time = dayjs(item.create_time).format('YYYY-MM-DD')
            });
            tableData.list = list
            tableData.total = total
        })
    }
    const confirm = async (formEl)=>{
        if(!formEl) return 
        await formEl.validate((valid, fields)=>{
            if(valid){
                const {name,permissions_id} = form
                updateUser({name,permissions_id}).then(({ data })=>{
                    if(data.code === 10000) {
                        dialogFormVisable.value = false
                        getListData()
                        console.log('admin-updateUser',data)
                    }
                })
                
            }else{
                console.log('error submit',fields)
            }
        })

    }
    const beforeClose = ()=>{
        dialogFormVisable.value = false
    }
    const permissionName = (id) =>{
        const data = options.value.find(el => el.id === id)
        return data?data.name : '超级管理员'
    }
    const open = (rowData)=>{
        // console.log('admin-rowdata',rowData)
        dialogFormVisable.value = true
        Object.assign(form,{mobile:rowData.mobile,  name:rowData.name , permissions_id:rowData.permissions_id})
    }
    const handleSizeChange = (val) =>{
        paginationData.pageSize = val 
        getListData()
    }
    const handleCurrentChange = (val)=>{
        paginationData.pageNum = val
        getListData()
    }


</script>

<style scoped>
    .flex-box{
        display: flex;
        align-items: center;
    }
</style>