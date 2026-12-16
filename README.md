# 易成杰的个人简历网站

此项目只用于个人前端技术展示

页面用 Vue 3 和 Vite 写，UI 组件用的是 Element Plus，路由是 Vue Router。支持亮 / 暗主题、项目筛选和详情弹窗、移动端布局，另外有一个 A4 单页的简历打印版。想看实际效果可以直接看截图：

![首页](docs/preview-home.png)

![项目区](docs/preview-projects.png)

![打印版简历](docs/preview-resume.png)


## 环境

需要 Node 20.19+ 或 22.12+

## 资料的储存位置

个人资料、教育、在校经历、项目、技能和联系方式都集中在 `src/data/profile.js`

- 项目在 `projects` 数组里，顺序就是页面上的顺序。每个项目有 `name`、`category`、`cover`、`summary`、`challenge`、`solution`、`results`、`tech`、`links` 这些字段；`links` 会显示在详情弹窗里。
- `cover` 现在有三套：`website` 用 `src/assets/project-website.jpg`，`contest` 用 `src/assets/project-contest.jpg`，`club` 是 `ProjectVisual.vue` 里用 CSS 画的。
- 改电话或邮箱时，记得把 `socials` 里对应的 `tel:` 和 `mailto:` 一起改掉。
- `index.html` 里的 `<title>`、描述和 Open Graph 信息是写死的，改完 `profile.js` 里的 `siteMeta` 后也顺手改一下。
- 关于卡片和毕业卡片上的「2023 — 2027」「B.S. / 2027」是固定文字；毕业年份如果变了，要一起改。


## 文件结构和位置

```text
个人简历网站/
├── docs/                                  截图和当前 PDF
│   ├── preview-home.png
│   ├── preview-projects.png
│   ├── preview-resume.png
│   └── 易成杰-简历.pdf
├── public/
├── src/
│   ├── assets/
│   │   ├── project-website.jpg
│   │   └── project-contest.jpg
│   ├── components/
│   │   ├── ProjectVisual.vue               三个项目封面
│   │   └── sections/                       首屏、关于、在校经历、项目、技能、教育、联系
│   ├── data/
│   │   └── profile.js                      所有内容
│   ├── router/
│   ├── styles/
│   │   ├── tokens.css                      颜色、字体、圆角等设计变量
│   │   └── element.css                     Element Plus 的主题覆盖
│   ├── views/
│   │   └── ResumeView.vue                  打印版简历
│   ├── App.vue
│   └── main.js
├── dist/                                   构建产物
├── index.html
├── package.json
└── vite.config.js
```

- `src/data/profile.js`：所有内容
- `src/styles/tokens.css`：颜色、字体、圆角这些设计变量
- `src/styles/element.css`：Element Plus 的主题覆盖
- `src/components/sections/`：首屏、关于、在校经历、项目、技能、教育、联系
- `src/components/ProjectVisual.vue`：三个项目封面
- `src/views/ResumeView.vue`：打印版简历
- `docs/`：README 用的截图和当前 PDF
- `dist/`：构建产物

## 别的什么

-使用了Deepseek Harness辅助制作，大肥鱼很好用

-这个网站按理说应该会线上部署一个月，因为我没什么钱只租得起一个月