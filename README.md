<p align="center"><img src="assets/icons/favicon.svg" alt="FoodLegacy 标志" width="52"></p>

# FoodLegacy · 中国食品产业创业与传承研究

一个可直接运行、可部署到 GitHub Pages 的中文静态网站。系统研究中国食品产业机会、商业模式、供应链、品牌建设与家族企业传承，面向食品创业者、食品企业经营者、创业投资研究者，以及希望建立家族传承型食品企业的人。

最终部署地址：**https://yuxinrun.github.io/food-legacy/**

---

## 项目简介

本站不是设计方案或演示模板，而是一套完整落地的静态网站：独立首页、12 个核心研究栏目、6 个细分赛道深度研究页、8 个可真实运行的交互工具、原创 SVG 信息图、响应式布局、本地搜索、SEO 配置与 GitHub Pages 自动部署。

内容立场：区分**官方统计**与**研究判断**。所有评分均为研究判断，不冒充官方数据；法规页面提供官方核查入口与待验证标记，不提供未经核实的法律结论。

## 功能特点

- **独立首页**：Hero、产业趋势、六大赛道、机会比较图、产业链全景、创业路线图、研发/OEM/供应链专题、财务入口、家族传承专题、研究文章与法规入口。
- **12 个核心栏目**：行业全景、细分赛道、创业与选品、研发与产品、工厂与 OEM、供应链、品牌与包装、销售渠道、财务与投资模型、合规、企业管理、家族传承。
- **6 个赛道深度研究**：健康营养、地方特色、冷冻便捷、调味品、宠物食品、银发食品，每页均覆盖需求、人群、产品、竞争、供应链、毛利、门槛、风险、模式与长期空间。
- **8 个交互工具**：赛道评分、产品成本、毛利率、盈亏平衡、启动资金预算、OEM/自建工厂比较、项目评估清单、传承成熟度评估；输入变化后结果与图表即时更新。
- **原创视觉资产**：17 个本地 SVG 插画/信息图/图标，无外链图片、无第三方摄影作品，许可归属清晰。
- **交互与可访问性**：PC 导航、手机汉堡菜单、目录锚点、本地关键词搜索（Ctrl/Cmd + K）、阅读进度条、返回顶部、键盘焦点状态、减少动态效果偏好。
- **响应式**：1440 / 1024 / 768 / 390 / 375 / 320 px 均经过浏览器实测，无横向溢出。

## 技术架构

原生 HTML5 + CSS3 + Vanilla JavaScript，无框架、无构建工具、无 `node_modules`、无远程字体与图表库。静态服务器或 GitHub Pages 直接运行。

- `assets/css/style.css`：设计系统、组件与排版。
- `assets/css/responsive.css`：多断点响应式适配。
- `assets/js/data.js`：站点配置、导航、检索索引与赛道研究判断。
- `assets/js/main.js`：公共导航/页脚渲染、搜索、目录高亮、进度条、返回顶部。
- `assets/js/charts.js`：原生 SVG 趋势图、赛道比较图、雷达图。
- `assets/js/calculators.js`：八类计算器实时计算逻辑。

公共导航与页脚由 `main.js` 读取页面 `<meta name="site-root">` 后统一渲染，根目录页面使用 `./`，子目录页面使用 `../`，因此本地与 `/food-legacy/` 子路径均可正确加载。

## 目录结构

```text
food-legacy/
├── index.html                  首页
├── 404.html                    404 页面
├── robots.txt / sitemap.xml    SEO 配置
├── README.md                   项目说明（本文件）
├── ASSETS_SOURCES.md           素材来源与许可说明
├── LICENSE                     许可
├── assets/
│   ├── css/                    设计系统与响应式样式
│   ├── js/                     公共逻辑、图表与计算器
│   ├── images/                 原创 SVG 插画
│   ├── icons/                  图标与 favicon
│   └── svg/                    原创信息图与流程图
├── pages/                      12 个研究栏目 + tools.html
├── research/                   6 个赛道深度研究页
├── data/                       研究判断数据 JSON
├── docs/screenshots/           真实浏览器截图
└── .github/workflows/deploy.yml GitHub Pages 自动部署
```

## 本地运行

在项目**上级目录**启动静态服务器，才能复现 GitHub Pages 的 `/food-legacy/` 子路径：

```bash
cd /path/to/parent
python -m http.server 8000
```

浏览器打开：

```text
http://localhost:8000/food-legacy/
```

也可以直接在本项目目录启动服务器并访问 `http://localhost:8000/`（页面使用相对路径，两种方式都可运行）：

```bash
cd food-legacy
python -m http.server 8000
```

## 部署到 GitHub Pages

1. 在 GitHub 创建仓库，名称必须为 `food-legacy`（不要使用其他名称，否则最终地址与 canonical URL 不一致）。
2. 将本目录所有文件上传到仓库 `main` 分支。可用两种方式：

   ```bash
   git init
   git add .
   git commit -m "Initial FoodLegacy site"
   git remote add origin https://github.com/yuxinrun/food-legacy.git
   git push -u origin main
   ```

   或在 GitHub 网页端使用 “Add file → Upload files” 上传全部文件。
3. 进入仓库 **Settings → Pages → Build and deployment**，Source 选择 **GitHub Actions**。
4. 仓库已包含 `.github/workflows/deploy.yml`；`main` 分支 push 后会自动部署，无需额外构建命令。
5. 在仓库 **Actions** 页确认 “Deploy FoodLegacy to GitHub Pages” 运行成功，绿色完成状态会显示部署地址。
6. 打开 **https://yuxinrun.github.io/food-legacy/** 确认首页、图片、计算器与内部链接正常。

注意：仓库根目录就是网站根目录，不要把文件上传到额外的子文件夹中；部署配置中的 `path: .` 保证不会错误部署到根域名路径。

## 真实网页截图

以下截图均由本机真实 Chrome 无头浏览器访问本地静态服务器后生成，未使用设计稿或虚构图片。截图时间为 2026-12-09。

### 首页（PC，1440 × 900）

![首页 PC 截图](docs/screenshots/home-desktop.png)

### 首页（手机，390 × 844）

![首页手机 390 截图](docs/screenshots/home-mobile-390.png)

### 首页（手机，375 × 812）

![首页手机 375 截图](docs/screenshots/home-mobile-375.png)

### 赛道研究页面（1440 × 900）

![赛道研究页面截图](docs/screenshots/sectors-page.png)

### 财务计算器（1440 × 900 视口）

![财务计算器截图](docs/screenshots/finance-calculators.png)

### 家族企业传承页面（1440 × 900）

![家族传承页面截图](docs/screenshots/legacy-page.png)

若需人工重新截图：启动本地服务器后，用 Chrome 打开对应页面，按 F12 进入开发者工具，点击设备切换图标选择 Desktop 1440×900 或 Mobile 390×844，再使用开发者工具的 “Capture screenshot” 保存到 `docs/screenshots/`。截图文件是静态资源，不会被 GitHub Pages 当作网站路由。

## 测试结果摘要

| 检查项 | 结果 |
| --- | --- |
| HTML 页面 | 21 个页面全部生成并可访问 |
| 本地链接与资源 | 扫描 257 个 `href`/`src`，无失效本地路径 |
| SVG 素材 | 17 个本地 SVG，无外链图片 |
| JavaScript 控制台 | Chrome 实测无 error |
| 计算器 | 8 个工具均有真实计算逻辑；修改输入后结果、雷达图与分项进度同步更新 |
| 站内搜索 | 输入“冷链”返回供应链与冷冻食品赛道结果 |
| 响应式 | 1440 / 320 视口实测无横向溢出；390、375 截图已附 |
| SEO | 每页独立 title、description、canonical、Open Graph；sitemap 20 条，robots.txt 已配置 |
| GitHub Pages 路径 | 本地以 `/food-legacy/` 子路径访问通过 |

## 数据与免责声明

- 官方资料入口：国家统计局、工业和信息化部、国家市场监督管理总局、国家卫生健康委员会、农业农村部、中国政府网、国家标准全文公开系统。
- 所有赛道评分、趋势强度与机会判断均为研究判断，不是官方统计、行业排名或投资建议。
- 计算器默认值为**假设数据**，仅用于演示计算逻辑。
- 本站不替代法律、税务或生产经营专业意见。正式生产经营前，请向属地市场监管部门核实最新要求，并记录核查日期。
- 宠物食品适用宠物饲料相关管理规定，与人类食品监管体系不同；保健食品、特殊医学用途配方食品、婴幼儿食品等特殊类别须单独核查。
