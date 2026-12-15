# 易成杰的个人简历网站

我是易成杰，湖南理工大学计算机科学与技术专业 2027 届本科生，正在找全栈开发方向的工作。这个网站是我的在线简历，也是我目前做得最完整的一个前端项目，所以也把它放进了项目经历里。

页面用 Vue 3 和 Vite 写，UI 组件用的是 Element Plus，路由是 Vue Router。支持亮 / 暗主题、项目筛选和详情弹窗、移动端布局，另外有一个 A4 单页的简历打印版。想看实际效果可以直接看截图：

![首页](docs/preview-home.png)

![项目区](docs/preview-projects.png)

![打印版简历](docs/preview-resume.png)

项目区现在有 3 个卡片：这个网站本身、微通道反应器虚拟仿真（学科竞赛作品）、校图书馆创客社 · 活动策划（校园实践）。社团这段在「在校经历」里也保留着。竞赛项目的详情里放了我 B 站演示视频的链接；网站这个项目里也写清楚了哪些部分是我做的、哪些借助了 AI 编程助手。按我的要求，网站和打印版简历都没有放证件照，首屏用的是 YCJ 字母徽标。

## 怎么跑

需要 Node 20.19+ 或 22.12+（我这边是 Node 24）。

```bash
npm install
npm run dev       # 本地开发，默认 http://127.0.0.1:5173
npm run build     # 构建到 dist/
npm run preview   # 预览构建结果，默认 http://127.0.0.1:4173
```

## 改内容

个人资料、教育、在校经历、项目、技能和联系方式都集中在 `src/data/profile.js`，改完保存就能看到更新。

- 项目在 `projects` 数组里，顺序就是页面上的顺序。每个项目有 `name`、`category`、`cover`、`summary`、`challenge`、`solution`、`results`、`tech`、`links` 这些字段；`links` 会显示在详情弹窗里。
- `cover` 现在有三套：`website` 用 `src/assets/project-website.jpg`，`contest` 用 `src/assets/project-contest.jpg`，`club` 是 `ProjectVisual.vue` 里用 CSS 画的。
- 改电话或邮箱时，记得把 `socials` 里对应的 `tel:` 和 `mailto:` 一起改掉。
- `index.html` 里的 `<title>`、描述和 Open Graph 信息是写死的，改完 `profile.js` 里的 `siteMeta` 后也顺手改一下。
- 关于卡片和毕业卡片上的「2023 — 2027」「B.S. / 2027」是固定文字；毕业年份如果变了，要一起改。

## 打印版简历

打开 `/resume`，点右上角的「打印 / 保存 PDF」。在浏览器打印设置里选 A4、缩放 100%、边距默认，最好把浏览器自带的页眉页脚关掉。现在的内容正好是一页 A4，直接导出的文件在 [docs/resume-yi-chengjie.pdf](docs/resume-yi-chengjie.pdf)。

如果之后经历或项目变多，内容可能会流到第二页。想保持一页的话，可以调 `src/views/ResumeView.vue` 底部的 `@page` 和 `@media print` 里的字号、间距，或者少放一点内容。

## 部署

`npm run build` 后把 `dist/` 上传到服务器就行。项目用的是 history 路由，直接打开 `/resume` 需要服务器回退到 `index.html`，Nginx 里加一句：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

Vercel 和 Netlify 也能用 rewrite / redirects 做同样的回退。网站没有后端，联系区只用了 `mailto:`、`tel:` 和复制邮箱，不收集访客数据。

## 文件在哪

- `src/data/profile.js`：所有内容
- `src/styles/tokens.css`：颜色、字体、圆角这些设计变量
- `src/styles/element.css`：Element Plus 的主题覆盖
- `src/components/sections/`：首屏、关于、在校经历、项目、技能、教育、联系
- `src/components/ProjectVisual.vue`：三个项目封面
- `src/views/ResumeView.vue`：打印版简历
- `docs/`：README 用的截图和当前 PDF
- `dist/`：构建产物

## 检查和待办

开发时用 Playwright 在 320、375、390、768、1024、1280、1440 这几个宽度下跑过，检查了主题切换、项目筛选、详情弹窗、电话 / 邮箱链接和打印单页，没发现横向溢出；项目里没有另外写自动化测试。

- [ ] 还没有正式部署到线上
- [ ] 最终使用的手机号还没确认，确认后把页面、`socials` 和 PDF 里的号码统一一下

Element Plus 的图标和组件是自动按需引入的，字体用的是 Fontsource 打包在本地的 Manrope 和 Instrument Serif，没有依赖外部 CDN。
