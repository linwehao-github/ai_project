<template>
    <PanelHead :route="route"></PanelHead>
    <div class="form">
        <el-form :inline="true" :model="searchForm" >
          <el-form-item  prop="out_trade_no">
            <el-input placeholder="订单号" v-model="searchForm.out_trade_no"></el-input>
          </el-form-item>
          <el-form-item >
            <el-button type="primary" @click="onsubmit">查询</el-button>
          </el-form-item>
        </el-form>
    </div>
    <el-table :data="tableData.list">
      <el-table-column label="订单号" prop="out_trade_no" width="150" fixed="left"></el-table-column>
      <el-table-column label="就诊医院" prop="hospital_name"></el-table-column>
      <el-table-column label="陪朕服务" prop="service_name"></el-table-column>
      <el-table-column label="陪护师头像" prop="hospital_name">
        <template #default="scope">
            <el-image :src="scope.row.companion.avatar" style="width: 40px;height: 40px;"></el-image>
        </template>
      </el-table-column> 
      <el-table-column label="陪护师手机号" width="120">
        <template #default="scope">
            {{ scope.row.companion.mobile }}
        </template>
      </el-table-column>
      <el-table-column label="总价" prop="price"></el-table-column>
      <el-table-column label="已付" prop="paidPrice"></el-table-column>
      <el-table-column label="下单时间" width="120">
        <template #default="scope">
            {{ dayjs(scope.row.order_start_time).format('YYYY-MM-DD') }}
        </template>
      </el-table-column>
      <el-table-column label="订单状态">
        <template #default="scope">
            <el-tag :type="statusMap(scope.row.trade_state)">{{  scope.row.trade_state }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="接单状态" prop="service_state"></el-table-column>
      <el-table-column label="联系人手机号" prop="tel" width="120"></el-table-column>
      <el-table-column label="操作" width="100" fixed="right">
        <template #default="scope">
            <el-popconfirm v-if="scope.row.trade_state==='待服务'" confirm-button-text="是" cancel-button-text="否" icon="InfoFilled" 
                icon-color="#626AEF" title="是否确认删除" @confirm="confirmEvent(scope.row.out_trade_no)">
                <template #reference>
                    <el-button icon="Delete" type="primary" size="small" link>服务完成</el-button>
                </template>
            </el-popconfirm>
            <el-button v-else type="primary" link disabled>暂无服务</el-button>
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
</template>

<script setup>
import { adminOrder, updateOrder } from '@/api';
import { onMounted, reactive,ref } from 'vue';
import { useRoute } from 'vue-router';
import dayjs from 'dayjs';

    onMounted(()=>{
        getListData()
    })

    const route = useRoute()
    const searchForm = reactive({
        out_trade_no:''
    })
    const paginationData = reactive({
        pageNum :1,
        pageSize:10
    })
    const tableData = reactive({
            list:[],
            total:0
    })
    const statusMap = (key) =>{
        const obj = {
            '已取消':'info',
            '待支付':'warning',
            '已完成':'success'
        }
    }

    const onsubmit = () =>{
        getListData(searchForm)
    }
    const confirmEvent = () =>{
        updateOrder({id}).then(({data})=>{
            if(data.code===10000){
                getListData()
            }
        })
    }
    const handleSizeChange = (val) =>{
        paginationData.pageSize = val 
        getListData()
    }
    const handleCurrentChange = (val)=>{
        paginationData.pageNum = val
        getListData()
    }
    const getListData = (params={}) =>{
        adminOrder({...paginationData,...params}).then(({data})=>{
            const {list,total} = data.data
            tableData.list = list
            tableData.total = total
        })
    }


</script>


<style lang="less" scoped>
    .form{
        display: flex;
        justify-content: flex-end;
        padding: 10px 0 10px 10px;
        background-color: #fff;
    }
</style>