

<template>
    <PanelHead :route="route"></PanelHead>
    <div class="btns">
        <el-button icon="Plus" type="primary" @click="open(null)" size="small">新增</el-button>
        <el-popconfirm confirm-button-text="是" cancel-button-text="否" icon="InfoFilled" 
        icon-color="#626AEF" title="是否确认删除" @confirm="confirmEvent">
            <template #reference>
                <el-button icon="Delete" type="danger" size="small">删除</el-button>
            </template>
        </el-popconfirm>
    </div>
    <el-table :data="tableData.list" style="width: 100%" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55" ></el-table-column>
        <el-table-column label="id" prop="id" ></el-table-column>
        <el-table-column label="昵称" prop="name" ></el-table-column>
        <el-table-column label="头像" >
            <template #default="scope">
            <el-image style="width: 50px;height: 50px;" :src="scope.row.avatar"></el-image>
            </template>
        </el-table-column>
        <el-table-column prop="sex" label="性别" >
            <template #default="scope">
            {{ scope.row.sex === '1' ? '男' : '女' }}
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

    <el-dialog title="陪护师添加" width="600" v-model="dialogFormVisable" :before-close="beforeClose">
      <el-form ref="formRef" label-position="left" label-width="100px" :model="form" :rules="rules">
        <el-form-item v-show="false" prop="id">
          <el-input v-model="form.id"/>
        </el-form-item>
        <el-form-item label="昵称" prop="name">
          <el-input placeholder="请填写名称"  v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="头像" prop="avatar">
          <el-button v-if="!form.avatar" type="primary" @click=" dialogImgVisable = true">点击上传头像</el-button>
          <el-image v-else :src="form.avatar" style="width: 100px; height: 100px;"></el-image>
        </el-form-item>
        <el-form-item label="性别" prop="sex">
          <el-select v-model="form.sex" placeholder="请选择性别">
            <el-option label="男" value="1"></el-option>
            <el-option label="女" value="2"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input-number :min="18" :max="50" v-model="form.age" ></el-input-number>
        </el-form-item>
        <el-form-item label="手机号" prop="mobile">
          <el-input placeholder="请填写手机号"  v-model="form.mobile"></el-input>
        </el-form-item>
        <el-form-item label="是否生效" prop="mobile">
          <el-radio-group v-model="form.active">
            <el-radio :value="0">失效</el-radio>
            <el-radio :value="1">生效</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
            <el-button  @click="dialogFormVisable = false">取消</el-button>
            <el-button type="primary" @click="confirm(formRef)"  >确认</el-button>
        </div>
      </template>
    </el-dialog>
    <el-dialog title="选择图片" width="680" v-model="dialogImgVisable" :before-close="beforeClose">
        <div class="image-list">
            <div v-for="(item ,index) in fileList" :key="item.value" class="img-box" @click="selectIndex = index">
                <div v-if="selectIndex === index" class="select">
                    <el-icon color="#fff"><Check></Check>  </el-icon>
                </div>
                <el-image style="width: 148px;height: 148px;" :src="item.url"></el-image>
            </div>
        </div>
        <template #footer>
            <div class="dialog-footer">
                <el-button  @click="dialogImgVisable = false">取消</el-button>
                <el-button type="primary" @click="confirmImg">确认</el-button>
            </div>
        </template>
    </el-dialog>
</template>



<script setup>
    import { Companion, CompanionList, DeleteCompanion, photoList } from '@/api';
    import { nextTick, onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';

    onMounted(()=>{
        photoList().then(({data})=>{
            fileList.value = data.data
        })
        getListData()
    })


    const form = reactive({
        id : '',
        mobile :'',
        active:1,
        age : 28,
        avatar :'',
        name:'',
        sex : ''
    })
    const rules = reactive({
        name : [{required:true, trigger: 'blur',message:'请输入陪护师名称'}],
        avatar : [{required:true,message:'请选择头像'}],
        sex : [{required:true,trigger:'change',message:'请选择性别'}],
        mobile : [{required:true, trigger: 'blur',message:'请填写手机号11'}]
    })
    const paginationData = reactive({
        pageNum :1,
        pageSize:10
    })
    const tableData = reactive({
            list:[],
            total:0
    })
    const route = useRoute()
    const selectIndex = ref(0)
    const dialogFormVisable = ref(false)
    const dialogImgVisable = ref(false)
    const formRef = ref()
    const fileList = ref([])
    const selectTableData = ref([])




    const confirmEvent = () =>{
        //没有选择数据
        if(!selectTableData.value.length){
            return ElMessage.warning('请选择至少一项数据')
        }
        DeleteCompanion({id: selectTableData.value}).then(({data})=>{
            if(data.code === 10000){
                getListData()
            }
        })
    }
    const handleSelectionChange = (val) =>{
        selectTableData.value = val.map(item => ({id : item.id}))
    }
    const handleSizeChange = (val) =>{
        paginationData.pageSize = val 
        getListData()
    }
    const handleCurrentChange = (val)=>{
        paginationData.pageNum = val
        getListData()
    }
    const getListData = () =>{
        CompanionList(paginationData).then(({data})=>{
            const {list,total} = data.data
            tableData.list = list
            tableData.total = total
        })
    }
    const confirmImg = () =>{
        form.avatar = fileList.value[selectIndex.value].url
        dialogImgVisable.value = false
    }
    const confirm = async(formEl)=>{
        if(!formEl) return 
        await formEl.validate((valid, fields)=>{
            if(valid){
                Companion(form).then(({data})=>{
                    if(data.code === 10000){
                        ElMessage.success('成功')
                        beforeClose( )
                        getListData()
                    }else{
                        ElMessage.error(data.message)
                    }
                })
            }else{
                console.log('error submit',fields)
            }
        })
    }
    const beforeClose = ()=>{
        dialogFormVisable.value = false
        formRef.value.resetFields()
    }
    const open = (rowData={}) =>{
        dialogFormVisable.value = true
        nextTick(()=>{
            //如果是编辑
            if(rowData){
                Object.assign(form,rowData)
            }
        })
    }


</script>

<style lang="less" scoped>
    .btns{
        padding: 10px 0 10px 10px;
        background-color: #fff;
    }
    .image-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        .img-box {
            position: relative;
            .select {
            position: absolute;
            left: 0px;
            top: 0px;
            width: 24px;
            height: 24px;
            background-color: #67c23a;
            z-index: 999;
            display: flex;
            justify-content: center;
            align-items: center;
            }
        }
        .el-image {
            margin-right: 10px;
            margin-bottom: 10px;
        }
    }
</style>