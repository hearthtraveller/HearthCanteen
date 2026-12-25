# HearthCanteen · 信大食堂订餐

软件工程课程设计。师生和窗口员工通过浏览器访问同一个 Nuxt 4 应用。Vue 3 页面和服务端业务模块都使用 TypeScript，随项目一起构建和部署。Node.js 通过内置的 `node:sqlite` 读写主机上的 SQLite 文件。

当前可以查看两个窗口的示例菜单，按窗口筛选套餐并查看价格。登录、分时预约、取消、备餐、核销、心愿和评价仍在设计阶段。费用支付只规划金额展示，收款沿用窗口现有设备。

## 本地运行

使用 Node.js 22.18 及以上的 22.x 版本或 Node.js 24 LTS，并安装 pnpm 10。在仓库根目录执行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的地址，默认是 [http://localhost:3000](http://localhost:3000)。只需启动一个应用，首次读取菜单时自动建库。仓库使用 `pnpm-lock.yaml` 固定依赖版本。

## 菜单查询如何运行

首页通过 `GET /api/menu` 请求菜单。处理函数调用 `readMenuRows` 查询套餐和所属窗口，再把结果传给 `groupByWindow` 分组。页面收到全部窗口的数据后，在本地切换筛选条件。

| 位置 | 职责 |
| --- | --- |
| [app/pages/](app/pages/) | 页面、请求状态和窗口筛选 |
| [app/components/](app/components/) | 展示套餐名称、说明和价格 |
| [server/api/](server/api/) | 接收请求、调用应用内的函数并返回结果 |
| [server/services/](server/services/) | 处理业务规则，当前负责按窗口整理菜单 |
| [server/database/](server/database/) | 初始化数据库、维护连接和执行 SQL |
| [shared/types/](shared/types/) | 定义页面和服务端共用的菜单数据类型 |
| [tests/](tests/) | 使用内存库和临时文件运行自动化测试 |

后续各模块在同一应用中通过函数调用协作。菜单查询和预约登记共用余量计算，取消订单单独核对操作权限和订单状态。各窗口的权限检查也将由服务端执行。

## 数据与部署

数据库默认位于启动目录下的 `.data/hearth.sqlite`。当前版本只创建 `canteen_windows`（食堂窗口）和 `meals`（套餐）两张表。套餐通过 `window_id` 关联窗口，`price_cents` 以整数分存储，页面按元显示。首次初始化写入两个窗口和六款套餐，并将 SQLite 的 `user_version` 设为 1。重新启动会保留已有数据。

实践三的完整设计共九张表。后续还需扩展窗口和套餐字段，增加用户、窗口授权、取餐时段、订单、心愿、评价和订单操作记录七张表。

| 命令 | 用途 |
| --- | --- |
| `pnpm test` | 检查菜单分组、空菜单、数据约束及重新打开数据库后的数据保留情况 |
| `pnpm typecheck` | 检查 Vue 和 TypeScript 类型，包含 Node.js 测试文件 |
| `pnpm build` | 构建页面及服务端，输出至 `.output/` |
| `pnpm preview` | 在本地预览构建结果 |

在单台主机上部署时，将构建出的整个 `.output/` 目录放入应用目录。从应用目录运行 `node .output/server/index.mjs`，让所有终端访问同一服务。升级前先停服并备份 `.data/`，更新时只替换 `.output/`。保持启动目录不变，以便继续使用原有数据库。
