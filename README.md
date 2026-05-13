# DIDI 陪诊 · 后台管理系统

基于 **Vue 3 + Vite + Element Plus** 构建的陪诊服务后台管理系统，提供用户认证、权限管理、陪护师管理及订单管理等功能。

## 技术栈

- **框架**: Vue 3 (Composition API + `<script setup>`)
- **构建工具**: Vite 7
- **UI 组件库**: Element Plus 2
- **路由**: Vue Router 4 (Hash 模式)
- **状态管理**: Vuex 4 + vuex-persistedstate
- **HTTP 请求**: Axios
- **CSS 预处理**: Less
- **日期处理**: dayjs

## 功能模块

- **登录/注册** — 验证码登录、用户认证
- **动态路由** — 根据后端返回的菜单权限动态注册路由
- **控制台** — 系统数据统计与实时数据概览
- **权限管理**
  - 账号管理 — 管理员编辑、权限分配
  - 菜单管理 — 菜单规则配置
- **DIDI 陪诊**
  - 陪护管理 — 陪护师创建、编辑、状态控制
  - 订单管理 — 订单查看、状态流转

## 项目结构

```
src/
├── api/             # API 接口
├── assets/          # 静态资源
├── components/      # 公共组件（侧边栏、导航栏、面包屑）
├── route/           # 路由配置
├── store/           # Vuex 状态管理
├── utils/           # 工具函数（Axios 封装）
├── views/           # 页面视图
│   ├── ai/          # AI 模块
│   ├── auth/        # 权限管理
│   ├── dashboard/   # 控制台
│   ├── login/       # 登录
│   └── vppz/        # 陪诊业务
├── App.vue
├── main.js
└── style.css
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 开发环境

- Node.js >= 18
- 推荐 VS Code + Volar 插件
