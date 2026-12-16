/**
 * 个人资料配置
 * ------------------------------------------------------------
 * 全站内容集中在这里。修改后，首页与打印版简历会同步更新。
 * 内容根据易成杰提供的简历整理；联系方式、经历与项目请按实际情况维护。
 */

export const profile = {
  name: '易成杰',
  nameEn: 'Yi Chengjie',
  initials: 'YCJ',
  role: '全栈工程师',
  roleEn: 'Full-stack Developer',
  email: 'a1242603975@163.com',
  // 联系电话；如需修改，请同步更新 socials 中的 tel: 链接，并重新生成简历 PDF。
  phone: '18452421581',
  location: '湖南 · 岳阳',
  availability: '求职中',
  availabilityEn: 'Open to work',
  gradLine: '2027 届本科应届生',
  chipLine: '2027 届 · 全栈方向',
  responseTime: '收到消息后会尽快回复',

  hero: {
    kicker: "Hello, I'm",
    titleLine1: '从课堂到项目，',
    titleLine2Before: '把想法',
    titleHighlight: '做成',
    titleAfter: '产品。',
    description:
      '我是易成杰，湖南理工大学计算机科学与技术专业 2027 届本科生，求职方向为全栈工程师。做过课程设计、学科竞赛和校园活动，习惯把问题拆开、动手验证，也愿意在团队里主动补位。',
    primaryCta: '查看项目',
    secondaryCta: '查看简历',
    // 首屏代码卡片里的装饰性示例，可按自己的技术栈修改
    code: {
      file: 'yi-chengjie.ts',
      variable: 'yi',
      role: 'Full-stack Developer',
      stack: ['C/C++', 'Python', 'Vue 3'],
      base: 'Yueyang, Hunan',
      belief: 'Learn by building.',
      openTo: 'full-stack opportunities',
    },
  },

  stats: [
    { value: 3.5, precision: 1, suffix: '/4.0', label: '平均绩点', note: '专业排名前 25%' },
    { value: 25, suffix: '%', label: '专业排名', note: '190 人中的前 25%' },
    { value: 2, suffix: '段', label: '在校经历', note: '社团部长 / 竞赛主程序' },
    { value: 2027, suffix: '届', label: '本科应届生', note: '计算机科学与技术' },
  ],

  about: {
    paragraphs: [
      '我是易成杰，湖南理工大学计算机科学与技术专业 2027 届本科生，求职方向为全栈工程师。目前主要使用 C/C++、Python、MySQL 与 Node.js/Express，也能完成 HTML/CSS/JavaScript 的前端页面与后端接口开发。',
      '在校期间，我做过课程设计与学科竞赛项目；在湖南省大学生化学化工学科竞赛中担任主程序，负责数据处理、算法程序与演示程序；也曾在图书馆创客社担任主持部部长，负责主持人选拔、培训与排班，策划读书分享会和新生入馆教育等活动。',
      '我的项目经验还不算多，但遇到问题习惯先拆解再验证，沟通主动、能按节点交付；希望在开发岗位上持续积累，成长为可靠的全栈工程师。',
    ],
    quote: '遇到问题，先拆解，再验证。',
    principles: [
      {
        title: '先拆解，再动手',
        text: '面对一个陌生的需求，先拆成可以验证的小问题，再逐个查资料、写代码、做验证。',
      },
      {
        title: '先跑通，再优化',
        text: '先让功能完整可用，再回头打磨结构、体验和性能，不因为一开始就想做到完美而迟迟不动手。',
      },
      {
        title: '把过程留痕',
        text: '用 Git 管理每一次修改，把踩过的坑和解决方法记下来，方便复盘，也方便下一次少走弯路。',
      },
      {
        title: '多沟通，主动补位',
        text: '不确定的地方及时问，答应的事情按节点交付；团队需要的时候，愿意多走一步。',
      },
    ],
    focusAreas: ['全栈开发', 'Web 应用', 'AI Agent', '数据库'],
  },

  experience: [
    {
      organization: '湖南省大学生化学化工学科竞赛',
      role: '主程序',
      period: '2026.03 — 2026.06',
      location: '湖南',
      summary: '与团队一起完成「精细化工微通道反应器连续化合成虚拟仿真」参赛作品，负责程序部分。',
      highlights: [
        '负责参赛作品的数据处理与算法程序开发，完成竞赛演示程序的编写与调试。',
        '主导团队完成作品打磨与答辩准备，带领团队完善程序内容。',
      ],
      keywords: ['数据处理', '算法程序', '演示程序', '团队协作'],
    },
    {
      organization: '校图书馆创客社',
      role: '主持部部长',
      period: '2023.09 — 2025.09',
      location: '湖南 · 岳阳',
      summary: '负责主持人的选拔、培训与排班，并参与校园活动的策划与落地。',
      highlights: [
        '负责主持人选拔、培训与排班，累计组织校内活动多场。',
        '策划读书分享会、新生入馆教育等活动，对接场地、物料与宣传工作。',
      ],
      keywords: ['活动策划', '主持培训', '沟通协调', '宣传对接'],
    },
  ],

  projects: [
    {
      id: 'portfolio-site',
      name: '个人简历网站',
      nameEn: 'Personal Portfolio',
      category: '个人项目',
      year: '2026',
      role: '全栈开发',
      cover: 'website',
      summary:
        '用 Vue 3、Element Plus、Node.js/Express 与 MySQL 搭建的个人简历网站，包含在线简历、留言板和管理后台。',
      description:
        '这个网站本身：包含个人介绍、在校经历、三个项目、技能与联系方式，并增加了一个带角色权限的留言系统。游客可以直接留言，管理员登录后台审核、隐藏或删除；页面支持亮暗主题、项目详情弹窗和 A4 单页简历打印。',
      challenge:
        '项目起初是纯静态网站。要在求职作品里再往前一步，需要让访客真正留下信息，同时保证后台管理安全、数据持久化，并且不破坏原有静态页面的体验。',
      solution:
        '我负责需求梳理、内容整理与前后端联调，并借助 AI 编程助手完成 Vue 3 页面、Express API、MySQL 数据表和 Cookie + JWT 管理员鉴权的实现与调试：用 Express 提供留言查询、提交、审核、隐藏和删除接口，用 MySQL 保存留言并区分管理员与游客角色，同时加了输入校验、蜜罐字段和请求限流。',
      results: [
        '在简历网站中加入留言板和管理后台：游客可浏览、提交留言；管理员可审核、隐藏、删除',
        '使用 MySQL 保存留言与角色，接口加入输入校验、登录鉴权和请求限流',
        '保留亮暗主题、响应式布局、A4 单页简历与原有项目展示',
      ],
      tech: ['Vue 3', 'Element Plus', 'Node.js', 'Express', 'MySQL', 'RESTful API'],
      links: [],
    },
    {
      id: 'microchannel-sim',
      name: '微通道反应器虚拟仿真',
      nameEn: 'Microchannel Reactor Sim',
      category: '学科竞赛',
      year: '2026',
      role: '主程序',
      cover: 'contest',
      summary:
        '为「精细化工微通道反应器连续化合成虚拟仿真」竞赛作品做程序与演示，把数据处理、算法和展示串起来。',
      description:
        '第十六届湖南省大学生化学化工学科竞赛参赛作品，题目为「精细化工微通道反应器连续化合成虚拟仿真」。我在团队中担任主程序，负责数据处理与算法程序，以及竞赛演示程序的编写与调试。',
      challenge:
        '参赛作品既需要把数据处理和算法逻辑跑通，也需要一个能在答辩时清楚展示实验流程的演示程序；作为主程序，要同时兼顾程序实现、演示效果和团队配合。',
      solution:
        '我负责数据处理与算法程序开发，完成演示程序的编写、调试与联调；在作品打磨阶段，与团队一起检查程序内容、完善演示流程，并参与答辩准备。',
      results: [
        '完成数据处理与算法程序，以及可现场演示的竞赛程序；团队作品获湖南省大学生化学化工学科竞赛二等奖',
        '程序演示视频已发布在 Bilibili，可在线观看',
      ],
      tech: ['数据处理', '算法程序', '演示程序'],
      links: [
        {
          label: '观看程序演示',
          href: 'https://www.bilibili.com/video/BV1CSNy6LEbx/',
          external: true,
        },
      ],
    },
    {
      id: 'maker-club',
      name: '校图书馆创客社 · 活动策划',
      nameEn: 'Maker Club · Campus Events',
      category: '校园实践',
      year: '2023—2025',
      role: '主持部部长',
      cover: 'club',
      summary:
        '在图书馆创客社负责主持人的选拔、培训与排班，策划读书分享会、新生入馆教育等活动。',
      description:
        '在图书馆创客社担任主持部部长期间，负责主持人选拔、培训与排班，累计组织校内活动多场，并参与读书分享会、新生入馆教育等活动的策划与落地。',
      challenge:
        '一场校园活动需要把主持、场地、物料和宣传等环节配合好；作为主持部部长，既要让主持人队伍稳定运转，也要让活动从想法顺利推进到现场。',
      solution:
        '我负责主持人的选拔、培训与排班，也参与活动策划，对接场地、物料与宣传工作，和社团伙伴一起把活动落地。',
      results: [
        '负责主持人选拔、培训与排班，累计组织校内活动多场',
        '策划读书分享会、新生入馆教育等活动，完成场地、物料与宣传对接',
      ],
      tech: ['活动策划', '主持培训', '沟通协调', '宣传对接'],
      links: [],
    },
  ],

  skillGroups: [
    {
      id: 'languages',
      name: '编程语言',
      short: '语言',
      en: 'Languages',
      icon: 'Cpu',
      description: '课程与项目里主要使用的语言，仍在持续练习。',
      items: [
        { name: 'C / C++', note: '掌握指针、内存管理等基础，能完成课程设计与算法练习' },
        { name: 'Python', note: '用于数据处理、算法程序与脚本编写' },
        { name: 'Java', note: '课程学习基础，了解面向对象编程' },
        { name: 'JavaScript', note: '能完成 HTML / CSS / JavaScript 前端页面与基础交互' },
        { name: 'SQL', note: '能完成基础查询、表设计与数据操作' },
      ],
    },
    {
      id: 'web-data',
      name: 'Web 与数据库',
      short: 'Web',
      en: 'Web & Data',
      icon: 'Monitor',
      description: '把页面、接口和数据连起来的基本功。',
      items: [
        { name: 'HTML / CSS / JavaScript', note: '能制作前端页面、响应式布局与基础交互' },
        { name: 'Web 应用开发', note: '课程学习与个人项目实践，了解前后端基本流程' },
        { name: 'MySQL', note: '在留言系统中做了表结构设计、索引与联表查询' },
        { name: 'MSSQL', note: '课程与练习中使用过的基础操作' },
        { name: '接口调试', note: '使用 Postman 进行接口测试与联调' },
      ],
    },
    {
      id: 'backend',
      name: '后端与接口',
      short: '后端',
      en: 'Backend & API',
      icon: 'Connection',
      description: '在个人简历网站的留言系统里实际用过的服务端与接口能力。',
      items: [
        { name: 'Node.js / Express', note: '搭建留言 API 和静态资源服务，处理请求与错误' },
        { name: 'RESTful API', note: '实现留言查询、提交、审核、隐藏和删除接口' },
        { name: 'Cookie + JWT', note: '管理员登录鉴权，游客接口与后台接口按角色区分' },
        { name: '输入校验与限流', note: '服务端校验、蜜罐字段和基于 IP 的请求频率限制' },
        { name: '部署与运行', note: '用环境变量管理数据库和密钥，提供健康检查接口' },
      ],
    },
    {
      id: 'tools',
      name: '工具与工程',
      short: '工具',
      en: 'Tools & Workflow',
      icon: 'SetUp',
      description: '让开发过程更有序，而不是只靠「能跑就行」。',
      items: [
        { name: 'Git', note: '版本管理基础，能管理个人项目的提交与回退' },
        { name: 'VS Code / IDEA', note: '日常开发与调试工具' },
        { name: 'Postman', note: '接口测试与调试' },
        { name: 'Office', note: '文档、表格与演示文稿处理' },
        { name: 'AI Agent 工程', note: '了解 AI 辅助开发与 Agent 的基础使用' },
      ],
    },
    {
      id: 'practice',
      name: '项目实践',
      short: '实践',
      en: 'Project Practice',
      icon: 'Brush',
      description: '在个人项目里实际用过的前端与页面能力。',
      items: [
        { name: 'Vue 3', note: '在个人简历网站中使用组合式 API 完成页面' },
        { name: 'Vite', note: '项目构建与本地开发' },
        { name: 'Element Plus', note: '使用导航、弹窗、标签页等组件搭建界面' },
        { name: '响应式布局', note: '适配手机、平板与桌面端' },
        { name: '亮暗主题 / A4 打印', note: '基于 CSS 变量切换主题，并单独设计打印样式' },
      ],
    },
  ],

  skillsNote:
    '我还在持续补齐自己的技术栈。遇到不会的内容，先查文档、动手试，再把过程记下来；与其把名词堆得很满，我更愿意把用过的东西讲清楚。',

  toolbelt: ['VS Code', 'IDEA', 'Postman', 'Git', 'Node.js', 'Express', 'MySQL', 'MSSQL', 'Office', 'Vite'],

  education: [
    {
      school: '湖南理工大学',
      degree: '计算机科学与技术 · 本科',
      period: '2023.09 — 2027.06',
      location: '湖南 · 岳阳',
      note: '平均绩点 3.5/4.0，专业排名前 25%（190 人）。',
      courses: [
        'C/C++ 程序设计',
        '数据结构与算法',
        '数据库原理',
        '计算机网络',
        '操作系统',
        'Java 程序设计',
        'Python 程序设计',
        'Web 应用开发',
      ],
    },
  ],

  certifications: [
    { name: '大学英语四级（CET-4）', issuer: '全国大学英语四、六级考试', year: '已通过' },
    {
      name: '湖南省大学生化学化工学科竞赛 · 二等奖',
      issuer: '湖南省大学生化学化工学科竞赛',
      year: '2026',
    },
  ],

  learningNow: ['AI Agent', 'Web 应用开发', '数据结构与算法'],

  socials: [
    { label: '邮箱', href: 'mailto:a1242603975@163.com', external: false },
    { label: '电话', href: 'tel:18452421581', external: false },
    {
      label: '程序演示',
      href: 'https://www.bilibili.com/video/BV1CSNy6LEbx/',
      external: true,
    },
  ],

  resumeSummary:
    '计算机科学与技术专业 2027 届本科生，求职方向为全栈工程师；平均绩点 3.5/4.0，专业排名前 25%。熟悉 C/C++、Python、JavaScript 与 MySQL，能用 Vue 3、Node.js/Express 完成前端页面与后端接口开发；有学科竞赛、校园活动和个人项目经历，习惯先拆解问题再验证，希望在实际项目中持续积累工程经验。',

  footerNote: '保持学习，也保持行动。',
}

export const sections = {
  about: {
    index: '01',
    eyebrow: 'About me',
    title: '把课堂所学，\n变成动手的能力。',
    lead: '我是易成杰，一名正在求职的 2027 届计算机专业本科生。比起堆砌名词，我更愿意把做过的事讲清楚。',
  },
  experience: {
    index: '02',
    eyebrow: 'Campus',
    title: '在校园里，\n把每件事做扎实。',
    lead: '从社团活动到学科竞赛，我在不同的角色里练习沟通、协作，也练习把一件事从头做到尾。',
  },
  projects: {
    index: '03',
    eyebrow: 'Selected work',
    title: '把想法做成作品，\n也把过程讲清楚。',
    lead: '从学科竞赛到个人简历网站，关于问题、取舍和结果。点击卡片，可以看到更完整的过程。',
  },
  skills: {
    index: '04',
    eyebrow: 'Toolkit',
    title: '工具会更新，\n判断力会留下。',
    lead: '下面是我在课程、竞赛和项目里实际接触过的技术和方法；我还在持续补齐，不把「会用」说成「精通」。',
  },
  education: {
    index: '05',
    eyebrow: 'Education',
    title: '保持学习，\n也保持好奇。',
    lead: '学历与证书只是阶段性的记录，真正重要的是把学到的东西用起来，并保持继续学习的劲头。',
  },
  guestbook: {
    index: '06',
    eyebrow: 'Guestbook',
    title: '留一句话，\n我们再认识一点。',
    lead: '招聘、项目交流，或者只是路过打个招呼，都欢迎在这里留言。留言审核通过后会展示在下方。',
  },
  contact: {
    index: '07',
    eyebrow: 'Say hello',
    title: '下一段旅程，\n一起走吧？',
    lead: '我目前正在寻找全栈开发方向的工作机会，也乐于聊聊项目、技术学习和成长。欢迎联系我。',
  },
}

export const navItems = [
  { id: 'about', label: '关于', en: 'About' },
  { id: 'experience', label: '经历', en: 'Campus' },
  { id: 'projects', label: '项目', en: 'Projects' },
  { id: 'skills', label: '技能', en: 'Skills' },
  { id: 'guestbook', label: '留言', en: 'Guestbook' },
  { id: 'contact', label: '联系', en: 'Contact' },
]

export const siteMeta = {
  title: '易成杰 — 全栈工程师 · 2027 届',
  description:
    '易成杰，湖南理工大学计算机科学与技术专业 2027 届本科生，求职方向为全栈工程师。熟悉 Vue 3、Node.js/Express 与 MySQL，做过个人简历网站、留言系统和学科竞赛项目。',
}
