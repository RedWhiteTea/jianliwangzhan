/**
 * 个人资料配置
 * ------------------------------------------------------------
 * 全站内容集中在这里。修改后，首页内容会同步更新。
 * 内容根据易成杰提供的简历整理；联系方式、经历与项目请按实际情况维护。
 */

export const profile = {
  name: '易成杰',
  nameEn: 'Yi Chengjie',
  initials: 'YCJ',
  role: '全栈开发实习生',
  roleEn: 'Full-stack Development Intern',
  email: 'a1242603975@163.com',
  // 联系电话；如需修改，请同步更新 socials 中的 tel: 链接。
  phone: '18452421581',
  // 求职城市（期望工作地点）；学校与社团经历仍保留各自的城市。
  location: '江苏 · 常州',
  availability: '寻找实习',
  availabilityEn: 'Open to internships',
  gradLine: '2027 届本科应届生',
  chipLine: '2027 届 · 全栈实习',
  internshipLine: '一周内到岗 · 可实习 3–4 个月',
  responseTime: '收到消息后会尽快回复',

  hero: {
    kicker: "Hello, I'm",
    titleLine1: '从课堂到项目，',
    titleLine2Before: '把想法',
    titleHighlight: '做成',
    titleAfter: '产品。',
    description:
      '我是易成杰，湖南理工大学计算机科学专业 2027 届本科生，正在寻找全栈开发实习机会，求职城市为常州。做过 Unity 虚拟仿真和全栈简历网站，也在社团与图书馆兼职里练习沟通和协作；习惯把问题拆开、动手验证，愿意在团队里主动补位。',
    primaryCta: '查看项目',
    // 首屏代码卡片里的装饰性示例，可按自己的技术栈修改
    code: {
      file: 'yi-chengjie.ts',
      variable: 'yi',
      role: 'Full-stack Intern',
      stack: ['C / C++', 'C# / Unity', 'Vue 3'],
      base: 'Changzhou, Jiangsu',
      belief: 'Learn by building.',
      openTo: 'full-stack internships',
    },
  },

  stats: [
    { value: 3.5, precision: 1, suffix: '/4.0', label: '平均绩点', note: '专业排名前 25%' },
    { value: 25, suffix: '%', label: '专业排名', note: '190 人中的前 25%' },
    { value: 3, suffix: '个', label: '项目实践', note: '全栈网站 / Unity 仿真 / 社团活动' },
    { value: 2027, suffix: '届', label: '本科应届生', note: '计算机科学' },
  ],

  about: {
    paragraphs: [
      '我是易成杰，湖南理工大学计算机科学专业 2027 届本科生，正在寻找全栈开发实习机会。熟悉 C/C++、C#、Python 与 MySQL，能用 Vue 3 + Express 5 完成全栈网站，也能基于 Unity 2022 + C# 做虚拟仿真。',
      '项目方面，我在微通道反应器连续化合成虚拟仿真实验中担任主程序，负责程序开发与多个功能模块，也参与数值保护与团队协作；个人简历网站则借助 AI 编程助手完成，覆盖 Vue 3 前端、Express 5 接口、MySQL 数据表和留言审核后台。',
      '在校期间，我在图书馆创客社从部员成长为部长，参与活动策划与执行，也做过图书馆兼职；这些经历让我更习惯沟通、协作和处理现场问题。我是常州本地人，希望在常州发展；遇到问题时，我习惯先拆解、再验证，愿意从基础做起，在团队里持续积累。',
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
    focusAreas: ['全栈开发', 'Unity 仿真', 'Web 应用', 'AI Agent'],
  },

  experience: [
    {
      organization: '校图书馆创客社',
      role: '主持部部长',
      period: '2023.09 — 2025.09',
      location: '湖南 · 岳阳',
      summary: '从部员成长为部长，参与社团活动策划与执行，也做过图书馆兼职。',
      highlights: [
        '从大一开始持续参与社团活动，大二时由部员升为部长。',
        '策划读书分享会、新生入馆教育等活动，对接场地、物料与宣传，并参与图书馆电子阅览区管理。',
        '图书馆兼职期间帮助同学处理图书馆使用问题、反馈电子阅览区问题，锻炼了沟通和抗压能力。',
      ],
      keywords: ['活动组织', '活动策划', '沟通协调', '图书馆电子区管理'],
    },
  ],

  projects: [
    {
      id: 'portfolio-site',
      name: '个人简历网站',
      nameEn: 'Personal Portfolio',
      category: '个人项目',
      year: '2026.12',
      role: '全栈开发（AI 辅助）',
      cover: 'website',
      summary:
        '借助 AI 编程助手，用 Vue 3 + Vite + Element Plus、Express 5 + MySQL 搭建的简历展示、留言板与管理后台。',
      description:
        '这个网站本身：包含简历展示、项目、技能与联系方式，并带有留言板和管理后台。游客可提交留言，管理员可以审核、隐藏、删除；接口采用 JWT、bcrypt、参数化 SQL、输入校验、蜜罐字段和 IP 限流，公开接口不返回邮箱。',
      challenge:
        '在原有简历展示之外补齐留言全栈功能：既要有留言提交、审核、隐藏、删除的完整闭环，也要处理登录鉴权、角色校验和数据持久化，同时不破坏原有的主题和响应式页面。',
      solution:
        '我负责需求梳理、内容组织与前后端联调，并借助 AI 编程助手完成实现：前端使用 Vue 3 + Vite + Element Plus，后端使用 Express 5 + MySQL，设计角色、管理员、留言 3 张表，提供 9 个 API 接口（含健康检查）；登录使用 bcrypt 哈希与 httpOnly Cookie 中的 JWT，服务端按用户 ID 回查角色并校验 admin，并结合参数化 SQL、输入校验、蜜罐字段和 IP 限流。',
      results: [
        '实现简历展示、留言板和管理后台，打通留言提交、审核、隐藏、删除闭环',
        '设计角色、管理员、留言 3 张表及外键、联合索引，提供 9 个 API 接口（含健康检查）',
        '用 Playwright + Edge 完成端到端检查，并整理 PM2 + Nginx / HTTPS 部署流程',
      ],
      tech: ['Vue 3', 'Vite', 'Element Plus', 'Express 5', 'MySQL', 'JWT'],
      links: [
        {
          label: '访问网站',
          href: 'http://120.27.243.82:3001/',
          external: true,
        },
        {
          label: '查看源码',
          href: 'https://github.com/RedWhiteTea/jianliwangzhan',
          external: true,
        },
      ],
    },
    {
      id: 'microchannel-sim',
      name: '微通道反应器连续化合成虚拟仿真实验',
      nameEn: 'Microchannel Reactor Simulation',
      category: '学科竞赛',
      year: '2026.03 — 2026.06',
      role: '主程序',
      cover: 'contest',
      summary:
        '基于 Unity 2022 + C# 开发微通道连续流反应虚拟仿真系统，负责程序与多个功能模块；团队作品获湖南省大学生化学化工学科竞赛二等奖。',
      description:
        '湖南省大学生化学化工学科竞赛参赛作品，题目为「微通道反应器连续化合成虚拟仿真实验」。系统基于 Unity 2022 + C# 开发，集成阿伦尼乌斯动力学、多级 CSTR 串联传质与能量平衡计算，支持多级反应单元配置与实时仿真；我在团队中担任主程序，负责程序开发。',
      challenge:
        '系统需要把动力学、传质和能量平衡计算与实时仿真衔接起来，同时支持多级反应单元配置和异常数值处理；作为主程序，还要兼顾功能实现、演示效果和团队协作。',
      solution:
        '我负责程序开发，完成反应编辑、环境调整、实时监控、物种管理等模块；实现开放式动力学参数编辑器，并加入 NaN/Infinity 检测、速率截断与温度限制等数值保护。与程序员队友一起完善 UI、动画设计和 512×256 纯代码实时折线图，参与作品打磨与答辩准备。',
      results: [
        '完成微通道连续流反应虚拟仿真系统的程序开发，支持多级反应单元配置与实时仿真',
        '团队作品获湖南省大学生化学化工学科竞赛二等奖',
        '演示视频发布在 Bilibili，可在线观看',
      ],
      tech: ['Unity 2022', 'C#', '数值仿真', '实时可视化'],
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
      year: '2023.09 — 2025.09',
      role: '主持部部长',
      cover: 'club',
      summary:
        '在图书馆创客社从部员成长为部长，参与活动策划与执行，也做过图书馆兼职。',
      description:
        '在图书馆创客社从大一开始参与活动，大二由部员升为部长；策划读书分享会、新生入馆教育等活动，对接场地、物料与宣传，并参与图书馆电子阅览区管理；图书馆兼职期间帮助同学处理使用问题、反馈电子阅览区问题。',
      challenge:
        '社团活动需要把策划、场地、物料和宣传串起来；从部员成长为部长，也要承担更多组织与沟通工作。',
      solution:
        '我参与读书分享会、新生入馆教育等活动的策划与执行，对接场地、物料与宣传工作；在图书馆兼职期间协助同学处理图书馆使用问题，并反馈电子阅览区问题。',
      results: [
        '从大一开始参与社团活动，大二由部员升为部长',
        '策划读书分享会、新生入馆教育等活动，完成场地、物料与宣传对接',
        '图书馆兼职期间帮助同学处理使用问题，锻炼了沟通与抗压能力',
      ],
      tech: ['活动组织', '活动策划', '沟通协调', '图书馆电子区管理'],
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
      description: '课程和项目里主要使用的语言，仍在持续练习。',
      items: [
        { name: 'C / C++', note: '掌握指针、内存管理等基础，能完成课程设计与算法练习' },
        { name: 'C#', note: '在 Unity 2022 虚拟仿真项目中完成功能模块与数值保护' },
        { name: 'Python', note: '用于数据处理、算法程序与脚本编写' },
      ],
    },
    {
      id: 'frontend',
      name: '前端开发',
      short: '前端',
      en: 'Frontend',
      icon: 'Monitor',
      description: '页面、交互与组件层面的实践。',
      items: [
        { name: 'HTML / CSS / JavaScript', note: '能完成响应式页面、基础交互与表单' },
        { name: 'Vue 3', note: '在个人简历网站中使用组合式 API 完成页面与组件' },
        { name: 'Vite', note: '项目构建与本地开发' },
        { name: 'Element Plus', note: '使用表单、弹窗、标签页等组件搭建界面' },
        { name: '响应式布局 / 主题', note: '适配手机与桌面，并支持亮暗主题' },
      ],
    },
    {
      id: 'data-backend',
      name: '数据库与后端',
      short: '数据',
      en: 'Database & Backend',
      icon: 'Connection',
      description: '在个人简历网站的留言系统里实际用过的服务端与数据能力。',
      items: [
        { name: 'MySQL', note: '在留言系统中完成表结构设计、索引与联表查询' },
        { name: 'MSSQL', note: '课程与练习中使用过的基础操作' },
        { name: 'Node.js / Express 5', note: '搭建留言 API 和静态资源服务，处理请求与错误' },
        { name: 'RESTful API', note: '实现留言查询、提交、审核、隐藏和删除等 9 个接口' },
        { name: 'Cookie + JWT / 权限校验', note: 'httpOnly Cookie 携带 JWT，服务端回查角色并校验 admin；配合输入校验、蜜罐和 IP 限流' },
      ],
    },
    {
      id: 'tools',
      name: '引擎与工具',
      short: '工具',
      en: 'Engine & Tools',
      icon: 'SetUp',
      description: '开发、仿真与接口调试用到的工具。',
      items: [
        { name: 'Unity 2022', note: '在微通道虚拟仿真项目中实现多级反应单元配置与实时仿真' },
        { name: 'Visual Studio', note: 'Unity / C# 开发与调试' },
        { name: 'Cursor', note: '结合 AI 辅助开发，完成代码阅读、修改与调试' },
        { name: 'Git', note: '版本管理基础，能管理个人项目的提交与回退' },
        { name: 'VS Code / IDEA', note: '日常开发与调试工具' },
        { name: 'Postman', note: '接口测试与调试' },
      ],
    },
    {
      id: 'other',
      name: '其他技能',
      short: '其他',
      en: 'Other',
      icon: 'Brush',
      description: '文档表达与 AI 工具使用。',
      items: [
        { name: 'Office', note: '文档、表格与演示文稿处理' },
        { name: 'AI Agent 工程', note: '了解 AI 辅助开发与 Agent 的基础使用' },
      ],
    },
  ],

  skillsNote:
    '我还在持续补齐自己的技术栈。遇到不会的内容，先查文档、动手试，再把过程记下来；与其把名词堆得很满，我更愿意把用过的东西讲清楚。',

  toolbelt: ['Unity 2022', 'Visual Studio', 'Cursor', 'Git', 'VS Code / IDEA', 'Postman', 'MySQL', 'Node.js', 'Vite', 'Office'],

  education: [
    {
      school: '湖南理工大学',
      degree: '计算机科学 · 本科',
      period: '2023.09 — 2027.06',
      location: '湖南 · 岳阳',
      note: '平均绩点 3.5/4.0，专业排名前 25%（190 人）。',
      courses: [
        'C/C++ 程序设计',
        '数据结构与算法',
        '数据库原理',
        '计算机网络',
        '操作系统',
        'Java',
        'Python',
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

  learningNow: ['AI Agent 工程', 'Unity / C#', 'Web 应用开发'],

  socials: [
    { label: '邮箱', href: 'mailto:a1242603975@163.com', external: false },
    { label: '电话', href: 'tel:18452421581', external: false },
    {
      label: 'GitHub',
      href: 'https://github.com/RedWhiteTea/jianliwangzhan',
      external: true,
    },
    {
      label: '程序演示',
      href: 'https://www.bilibili.com/video/BV1CSNy6LEbx/',
      external: true,
    },
  ],

  footerNote: '保持学习，也保持行动。',
}

export const sections = {
  about: {
    index: '01',
    eyebrow: 'About me',
    title: '把课堂所学，\n变成动手的能力。',
    lead: '我是易成杰，一名正在找全栈开发实习的 2027 届计算机科学专业本科生。比起堆砌名词，我更愿意把做过的事讲清楚。',
  },
  experience: {
    index: '02',
    eyebrow: 'Campus',
    title: '在校园里，\n把每件事做扎实。',
    lead: '从社团活动到图书馆兼职，我在不同的场景里练习沟通、协作，也练习把一件事从头做到尾。',
  },
  projects: {
    index: '03',
    eyebrow: 'Selected work',
    title: '把想法做成作品，\n也把过程讲清楚。',
    lead: '从 Unity 虚拟仿真、全栈简历网站到社团活动，关于问题、取舍和结果。点击卡片，可以看到更完整的过程。',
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
    lead: '我目前正在寻找常州的全栈开发实习机会，一周内可以到岗，可实习 3–4 个月；也乐于聊聊项目、技术学习和成长。欢迎联系我。',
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
  title: '易成杰 — 全栈开发实习生 · 2027 届',
  description:
    '易成杰，湖南理工大学计算机科学专业 2027 届本科生，正在寻找常州的全栈开发实习机会。做过 Unity 2022 虚拟仿真和全栈简历网站，熟悉 Vue 3、Express 5、MySQL 与 C#；一周内到岗，可实习 3–4 个月。',
}
