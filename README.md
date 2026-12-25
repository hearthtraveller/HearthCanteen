# HearthCanteen · 信大食堂订餐

软件工程课程设计。使用 Nuxt 4、Vue 3 和 TypeScript 开发单体应用，页面和服务端在同一个项目中运行。SQLite 由 Node.js 内置的 `node:sqlite` 访问。

当前首页提供两个窗口的示例菜单，可以筛选窗口、查看菜品和价格。示例数据不代表实际供餐情况。登录、预约、备餐、核销和评价尚未接入。

## 本地运行

在本目录使用 Node.js 22.18 以上的 22.x 版本或 Node.js 24 LTS，以及随附的 npm。

```sh
npm install
npm run dev
```

打开终端显示的地址，默认是 [http://localhost:3000](http://localhost:3000)。整个项目只需启动一个服务。首次读取菜单时自动创建本地数据库，无需单独安装数据库软件。

## 目录

| 路径 | 职责 |
| --- | --- |
| `app/pages/` | 页面、请求状态和筛选交互 |
| `app/components/` | 可复用的 Vue 组件 |
| `app/assets/`、`public/` | 样式和静态资源 |
| `server/api/` | 处理同一应用内的 HTTP 请求 |
| `server/services/` | 业务逻辑 |
| `server/database/` | 初始化数据库、执行 SQL |
| `shared/types/` | 页面与服务端共用的数据类型 |
| `tests/` | Node.js 自动化测试 |

首页通过 `GET /api/menu` 读取菜单。服务端查询套餐和所属窗口，按窗口分组后返回。价格以整数分存储，页面换算为元。后续添加业务时，权限和订单规则放在服务端，Vue 组件负责展示和交互。

## 数据与检查

数据库位于项目目录下的 `.data/hearth.sqlite`，当前只初始化窗口表和套餐表。版本号用 SQLite 的 `user_version` 记录。再次启动不会重复插入示例数据。数据库文件已加入 Git 忽略列表。Node.js 22 可能会输出 SQLite 实验性功能提示。

| 命令 | 用途 |
| --- | --- |
| `npm test` | 运行菜单与数据库测试，使用内存库及临时文件，可在安装项目依赖前运行 |
| `npm run typecheck` | 检查 Vue 和 TypeScript 类型 |
| `npm run build` | 构建应用 |
| `npm run preview` | 本地预览构建结果 |

第一次安装依赖后，保留 npm 生成的 `package-lock.json` 并随代码提交，其他环境即可通过 `npm ci` 安装相同版本。
