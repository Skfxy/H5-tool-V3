# Quark H5 V3

## 1. 项目概述

**Quark H5 V3** 是一个可视化 H5 页面编辑器（类易企秀/百度H5），使用 Vue 3 + Koa 2 + MongoDB 重建。

**目录结构**:

````
quark-h5-v3/
├── client/     # Vue 3 前端（Vite + Pinia + Element Plus）
├── server/     # Koa 后端（自研 MVC 框架 + Mongoose）
├── docs/       # 文档
└── package.json
````

## 2. 快速命令

```bash
cd d:\quark-h5-v3

# 安装依赖
npm install

# 启动前端（端口 5173）
npm run dev:client

# 启动后端（端口 4000，需 MongoDB）
npm run dev:server

# 构建前端
npm run build:client

# 生产启动
npm run start
```

## 3. 后端架构

**核心文件**:

- `server/app.js` - 入口
- `server/core/loader.js` - 自动加载器（扫描 controller/model/middleware）
- `server/core/index.js` - Koa 启动
- `server/router.js` - 路由定义

**Controller**: auth, user, page, image, psd, cooperation, htmlToCanvas  
**Model**: user, page, image, psd  
**Middleware**: handlerError, auth

**API 路由**:

| 路径               | 方法 | 说明     |
| ------------------ | ---- | -------- |
| /api/auth/login    | POST | 登录     |
| /api/auth/register | POST | 注册     |
| /api/page/list     | GET  | 页面列表 |
| /api/page/save     | POST | 保存页面 |
| /api/image/upload  | POST | 上传图片 |

## 4. 前端架构

**技术栈**: Vue 3.4+, Pinia 2, Vue Router 4, Element Plus 2, Vite 5, SCSS

**核心文件**:

- `client/src/main.js` - 入口
- `client/src/router/index.js` - 路由（Login/Layout/Home/Editor）
- `client/src/stores/editor.js` - 编辑器状态（项目/页面/元素/撤销重做）
- `client/src/stores/user.js` - 用户状态
- `client/src/views/editor/Index.vue` - 编辑器主页面
- `client/src/plugins/index.js` - 组件库（7个 qk-* 组件）

**组件库**: qk-text, qk-image, qk-button, qk-rectangle-border, qk-image-carousel, qk-iframe, qk-bg-music

## 5. 关键约定

1. 组件名前缀 `qk-`（如 `qk-text`）
2. 元素样式统一存于 `commonStyle` 对象（30+ 属性）
3. 页面和元素必须有 `uuid`
4. 历史记录限制 100 步
5. 数据模型：Project → Pages[] → Elements[]
6. 后端用 CommonJS，前端用 ESM
7. CSS 使用 SCSS，变量定义在 `variables.scss`
8. API 响应格式：`{ status, body, msg, code }`
9. JWT 认证用 `Bearer Token`
10. 错误处理统一通过 `handlerError` 中间件

## 6. 本地开发及验证流程

````
修改代码 → 保存 → Vite 热更新（前端）
修改代码 → 保存 → nodemon 自动重启（后端）
````

**验证步骤**:

1. 启动 MongoDB（端口 27017）
2. 启动后端：`npm run dev:server`
3. 启动前端：`npm run dev:client`
4. 访问 `http://localhost:5173/#/login`
5. 注册/登录测试

## 7. 质量检查

```bash
# 前端构建
npm run build:client

# 后端 lint（需配置）
# npm run lint
```

## 8. 参考项目约定

- 原项目：`d:\H5-construction-tool`（Vue 2）
- Vue 2 → Vue 3 迁移：Options API → Composition API
- Vuex → Pinia：state/ref, getters/computed, actions/async
- Element UI → Element Plus：组件名不变，API 略有差异

## 9. 文档导航

- `docs/todolist.md` - 开发进度追踪

