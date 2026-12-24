import { EngineType, TemplateDefinition } from "./types";

export const TEMPLATE_REGISTRY: TemplateDefinition[] = [
  // ============================================================================
  // DAILY PLANNERS (7 pSEO Long-Tail Templates)
  // ============================================================================
  {
    slug: "15-minute-intervals",
    engine: "daily-planner",
    defaultPaper: "a4",
    defaultTheme: "charcoal",
    defaultFont: "sans",
    dailyDefaults: {
      startHour: 6,
      endHour: 21,
      intervalMinutes: 15,
      use24Hour: true,
      showPriorities: true,
      showTodos: true,
      notesStyle: "dot",
      showWellnessBar: true,
      adhdMode: false,
      samplePriorities: {
        en: [
          "Ship Q4 landing page technical audit",
          "45-min focused deep work without Slack",
          "Evening mobility & 20-page reading",
        ],
        zh: [
          "完成核心项目技术方案评审",
          "45 分钟无打扰深度编码时段",
          "晚上拉伸 20 分钟 + 阅读 20 页",
        ],
      },
      sampleTodos: {
        en: [
          "Reply to client brief before 11:00",
          "Review PR #42 & merge deploy",
          "Pick up parcel & groceries",
        ],
        zh: [
          "11:00 前回复关键邮件",
          "完成代码审查并同步上线记录",
          "下班顺路取快递并采购食材",
        ],
      },
      sampleSlots: {
        en: {
          "07:00": "Morning walk & hydration",
          "08:30": "Inbox triage (15m cap)",
          "09:00": "Deep Work Block #1",
          "12:30": "Lunch break (away from screen)",
          "14:00": "Design sync & feedback",
        },
        zh: {
          "07:00": "晨间唤醒与补水",
          "08:30": "集中处理消息（限时15分）",
          "09:00": "深度工作时间块 #1",
          "12:30": "午休离屏放松",
          "14:00": "跨团队同步与评审",
        },
      },
    },
    relatedSlugs: [
      "30-minute-time-blocking",
      "5am-to-9pm-hourly",
      "adhd-focus-timebox",
      "work-from-home-daily",
    ],
    locales: {
      en: {
        cardTitle: "15-Minute Interval Planner",
        cardSummary: "High-precision 15-min split timeline for surgical time-blocking.",
        badge: "15-Min Precision",
        metaTitle: "Free 15-Minute Interval Daily Planner Printable (PDF, A4 & US Letter)",
        metaDescription:
          "Customize and download a free 15-minute interval daily planner PDF. Split two-column time slots fit cleanly on one A4 or US Letter page with zero sign-up.",
        h1: "15-Minute Interval Daily Planner Printable",
        subtitle:
          "Designed for high-density time blocking, Pomodoro sprints, and billable client tracking — automatically laid out across crisp dual columns on a single page.",
        sheetDefaultTitle: "15-Minute Daily Time-Block",
        guideTitle: "Why Use a 15-Minute Interval Daily Schedule?",
        guideParagraphs: [
          "Standard hourly planners leave huge gaps when your day is filled with 15-minute standups, 45-minute coding sprints, or back-to-back client calls. Breaking the day into quarter-hour slots reveals hidden pockets of time and stops 10-minute errands from expanding into wasted hours.",
          "To keep 60+ time slots comfortable to write in on a single sheet of paper, PaperFlow automatically arranges 15-minute schedules into balanced Morning and Afternoon columns with bold hour anchors and subtle quarter-hour dividers.",
        ],
        tips: [
          {
            title: "Batch Micro-Tasks",
            body: "Group quick emails, Slack replies, and admin chores into one dedicated 15-minute or 30-minute batch rather than scattering them.",
          },
          {
            title: "Leave Buffer Slots",
            body: "Keep one blank 15-minute buffer block between major meetings so a single overrun never derails your entire afternoon.",
          },
          {
            title: "Pair with Top 3 Priorities",
            body: "Fill out your Top 3 Priorities before assigning time blocks so urgent small tasks do not crowd out meaningful work.",
          },
        ],
        faqs: [
          {
            question: "Do all 15-minute slots fit on a single printed page?",
            answer:
              "Yes. PaperFlow splits high-density 15-minute intervals into a crisp two-column timeline so every single row fits cleanly on one A4 or US Letter page without overflowing.",
          },
          {
            question: "Can I change the start and end hours before downloading?",
            answer:
              "Yes. Use the Start and End controls in Sheet Settings to tailor the day anywhere from 5:00 AM through 11:00 PM.",
          },
          {
            question: "Is this template compatible with iPad GoodNotes?",
            answer:
              "Yes. Click Download PDF to save a high-resolution single-page PDF sized for A4 or US Letter, then open it directly in GoodNotes or Notability.",
          },
        ],
      },
      zh: {
        cardTitle: "15 分钟高密度日程表",
        cardSummary: "双栏精细刻钟时间轴，适合高强度时间块管理与番茄钟冲刺。",
        badge: "15 分钟刻度",
        metaTitle: "免费 15 分钟时间块每日日程表可打印模板 (PDF, A4 / Letter)",
        metaDescription:
          "在线定制并免费导出 15 分钟高密度每日计划表 PDF。自动采用双栏不拥挤排版，精确适配单页 A4 或美标 Letter 打印与 iPad 手写，免登录下载。",
        h1: "15 分钟高密度时间块日程表",
        subtitle:
          "专为精细化时间块（Time-Blocking）、短会密集日与高专注冲刺打造，智能双栏排版确保单页 A4 依然清晰好写。",
        sheetDefaultTitle: "15 分钟精细日程表",
        guideTitle: "为什么需要精确到 15 分钟的日程表？",
        guideParagraphs: [
          "传统的整点日程表在面对 15 分钟站会、45 分钟深度冲刺或碎片化事务时往往显得过于粗糙。将一天拆分为刻钟刻度，能让你直观感知真实时间流逝，避免“10 分钟的小事拖成一小时”的帕金森陷阱。",
          "为了让超过 60 个时间格在单张纸上依然拥有充足的手写空间，PaperFlow 会自动将 15 分钟模式切换为清晰的双栏时间轴，整点加粗、刻钟浅线降噪。",
        ],
        tips: [
          {
            title: "打包处理微任务",
            body: "把回消息、审批和报销集中塞进一个 30 分钟的刻钟组里，减少上下文切换损耗。",
          },
          {
            title: "刻意保留缓冲格",
            body: "在两场重要会议之间空出一格 15 分钟缓冲，防止前序拖堂击穿整下午计划。",
          },
          {
            title: "先定三件要事再填时间",
            body: "每天先写好右上角的「今日三件要事」，再反推时间块，避免被琐事填满日程。",
          },
        ],
        faqs: [
          {
            question: "15 分钟一行，打印出来会不会溢出到第二页？",
            answer:
              "不会。PaperFlow 锁定了严格的单页纸张比例，并在刻钟模式下自动分栏排布，保证 100% 落在单页 A4 或 Letter 内。",
          },
          {
            question: "可以先把每天固定的早会或作息打字填好再打印吗？",
            answer:
              "可以。直接点击纸张上任意时间格即可输入文字，固定日程预先填好，留给变化任务的格保持空白即可。",
          },
          {
            question: "支持导出后放进 iPad GoodNotes 书写吗？",
            answer:
              "完全支持。点击「直接下载 PDF」即可获得无水印高清单页 PDF，直接隔空投送至 iPad 即可流畅笔写。",
          },
        ],
      },
    },
  },

  {
    slug: "30-minute-time-blocking",
    engine: "daily-planner",
    defaultPaper: "a4",
    defaultTheme: "sage",
    defaultFont: "sans",
    dailyDefaults: {
      startHour: 6,
      endHour: 22,
      intervalMinutes: 30,
      use24Hour: true,
      showPriorities: true,
      showTodos: true,
      notesStyle: "dot",
      showWellnessBar: true,
      adhdMode: false,
      samplePriorities: {
        en: [
          "Finalize product spec & share doc",
          "90-minute uninterrupted build session",
          "30-minute evening strength workout",
        ],
        zh: [
          "完成产品需求终稿并同步团队",
          "90 分钟无打扰核心开发时段",
          "傍晚 30 分钟力量训练",
        ],
      },
      sampleTodos: {
        en: [
          "Confirm dentist appointment",
          "Water balcony plants",
          "Prep tomorrow's top 3 priorities",
        ],
        zh: [
          "确认牙科复诊预约时间",
          "给阳台绿植浇水",
          "睡前列出明日三件要事",
        ],
      },
      sampleSlots: {
        en: {
          "07:00": "Morning routine & coffee",
          "08:30": "Deep Work: Core project",
          "12:00": "Lunch & short sunlight walk",
          "14:00": "Meetings & async reviews",
          "18:30": "Workout & dinner",
        },
        zh: {
          "07:00": "晨间洗漱与咖啡阅读",
          "08:30": "深度专注：推进核心模块",
          "12:00": "午餐与户外散步晒太阳",
          "14:00": "沟通对齐与异步评审",
          "18:30": "运动健身与晚餐",
        },
      },
    },
    relatedSlugs: [
      "15-minute-intervals",
      "5am-to-9pm-hourly",
      "work-from-home-daily",
      "minimalist-aesthetic-daily",
    ],
    locales: {
      en: {
        cardTitle: "30-Minute Time-Blocking Sheet",
        cardSummary: "Balanced half-hour blocks with Top 3 priorities, action checklist & dot notes.",
        badge: "Most Popular",
        metaTitle: "Free 30-Minute Time Blocking Daily Planner Printable PDF",
        metaDescription:
          "Design your ideal 30-minute time blocking schedule online. Includes Top 3 Priorities, Action Checklist, Dot-Grid Notes, and instant A4/Letter PDF download.",
        h1: "30-Minute Time-Blocking Daily Planner",
        subtitle:
          "The gold-standard rhythm inspired by Cal Newport's time-blocking method: spacious enough for handwriting, structured enough to protect deep focus.",
        sheetDefaultTitle: "Daily Time-Block Planner",
        guideTitle: "Mastering the 30-Minute Time-Blocking Method",
        guideParagraphs: [
          "Half-hour intervals hit the sweet spot between rigid micro-management and vague to-do lists. Instead of asking 'What should I do next?', every 30-minute block gives your attention an explicit home.",
          "Combine the left timeline with the right-hand Action Checklist: keep small 5-minute chores in the checklist, and block out 60- or 90-minute spans on the timeline exclusively for meaningful output.",
        ],
        tips: [
          {
            title: "Draw Bracket Arrows",
            body: "When printing blank, draw a vertical bracket across two or three 30-minute rows to visually claim a 90-minute deep work block.",
          },
          {
            title: "Use Dot Grid for Brain Dumps",
            body: "Whenever an unrelated idea pops up mid-block, jot it down in the dot-grid Notes box instead of switching browser tabs.",
          },
          {
            title: "Reset at 5 PM",
            body: "Use the final work block of the day to close open loops and draft tomorrow's Top 3 Priorities.",
          },
        ],
        faqs: [
          {
            question: "What makes 30-minute blocks better than a standard to-do list?",
            answer:
              "A to-do list ignores how long tasks actually take. Placing tasks onto a 30-minute calendar forces realistic time estimation and prevents overcommitting.",
          },
          {
            question: "Can I hide the hydration bar or switch to lined notes?",
            answer:
              "Yes. Every module on the right side — Top 3 Priorities, Checklist, Notes grid style, and Hydration bar — can be toggled in one click.",
          },
        ],
      },
      zh: {
        cardTitle: "30 分钟经典时间块日程表",
        cardSummary: "最平衡的半小时节奏，搭配三件要事、待办清单与点阵笔记区。",
        badge: "最受欢迎",
        metaTitle: "免费 30 分钟时间块每日计划表可打印 PDF (A4 / 美标 Letter)",
        metaDescription:
          "灵感源自《深度工作》的 30 分钟时间块计划表，集成今日三件要事、行动清单、点阵笔记与饮水记录，支持网页预填或空白导出高清 PDF。",
        h1: "30 分钟经典时间块每日计划表",
        subtitle:
          "借鉴 Cal Newport 时间块管理法：半小时颗粒度兼具从容书写空间与日程约束力，把注意力真正留给高价值产出。",
        sheetDefaultTitle: "每日时间块计划表",
        guideTitle: "如何用好 30 分钟时间块工作法？",
        guideParagraphs: [
          "单纯写待办清单（To-Do List）最大的问题在于只管“要做什么”，却不管“需要多久、什么时候做”。半小时一格的节奏既不会像 15 分钟那样令人焦虑，又能准确框定每项任务的边界。",
          "建议把耗时 5 分钟的小杂事放进右侧「行动待办清单」，而在左侧时间轴上直接用括号连续圈出 2~3 格（60~90 分钟），专心攻克当天的「三件要事」。",
        ],
        tips: [
          {
            title: "用大括号合并专注块",
            body: "纸面手写时，顺手把连续两三行用竖线或括号连起来，形成极具仪式感的 90 分钟深度工作区。",
          },
          {
            title: "点阵区用作杂念暂存箱",
            body: "工作途中突然冒出无关念头，先快速记进右下角点阵区，等当前时间块结束再处理，守住心流。",
          },
          {
            title: "下班前 10 分钟规划次日",
            body: "每天收尾前把明天的时间块大致排好，次日早上无需消耗意志力做决策就能直接启动。",
          },
        ],
        faqs: [
          {
            question: "30 分钟一格相比普通待办清单有什么优势？",
            answer:
              "时间轴会强制你面对时间有限的现实，避免一次性列出 20 个不可能完成的任务而产生挫败感。",
          },
          {
            question: "如果不想要底部的饮水记录或想换横线笔记怎么办？",
            answer:
              "在左侧「纸张与版式参数」面板中，可随时一键关闭饮水精力栏，或将笔记区在点阵、横线、全留白之间自由切换。",
          },
        ],
      },
    },
  },

  {
    slug: "5am-to-9pm-hourly",
    engine: "daily-planner",
    defaultPaper: "letter",
    defaultTheme: "sage",
    defaultFont: "serif",
    dailyDefaults: {
      startHour: 5,
      endHour: 21,
      intervalMinutes: 60,
      use24Hour: false,
      showPriorities: true,
      showTodos: true,
      notesStyle: "lined",
      showWellnessBar: true,
      adhdMode: false,
      samplePriorities: {
        en: [
          "6 AM morning run & sunlight",
          "Complete quarterly roadmap draft",
          "Tech-free family dinner at 6:30 PM",
        ],
        zh: [
          "早 6 点晨跑与户外晒太阳",
          "完成季度路线图核心初稿",
          "晚 6:30 无手机陪伴晚餐",
        ],
      },
      sampleTodos: {
        en: [
          "Stretch & foam roll 10 mins",
          "Send invoice & update tracker",
          "Set out running gear for tomorrow",
        ],
        zh: [
          "拉伸放松 10 分钟",
          "核对并发送本月结算单",
          "睡前准备好明早跑鞋与衣物",
        ],
      },
    },
    relatedSlugs: [
      "30-minute-time-blocking",
      "minimalist-aesthetic-daily",
      "student-study-schedule",
      "30-day-habit-grid",
    ],
    locales: {
      en: {
        cardTitle: "5 AM to 9 PM Hourly Planner",
        cardSummary: "Generous 1-hour rows tailored for early risers & calm structured days.",
        badge: "Early Bird · 12h",
        metaTitle: "Free Hourly Planner Template 5AM to 9PM Printable PDF",
        metaDescription:
          "Clean hourly daily planner from 5 AM to 9 PM with spacious writing lines, Top 3 Priorities, lined notes, and 12-hour AM/PM clock formatting.",
        h1: "5 AM to 9 PM Hourly Daily Planner Printable",
        subtitle:
          "Built for early risers whose day starts well before 8 AM — spacious hourly lines with editorial serif typography and zero visual noise.",
        sheetDefaultTitle: "5 AM – 9 PM Daily Plan",
        guideTitle: "Designed for Early Risers & Calm Workflows",
        guideParagraphs: [
          "Most store-bought planners awkwardly begin at 8:00 AM or 9:00 AM, leaving early risers squeezing morning workouts, journaling, and quiet creative hours into the top margin.",
          "With generous full-hour spacing from 5:00 AM through 9:00 PM, each row gives you plenty of room for multi-line handwriting or detailed checklists without feeling cramped.",
        ],
        tips: [
          {
            title: "Protect the 5–8 AM Golden Window",
            body: "Use the first three rows exclusively for personal health, reading, or creative work before the rest of the world wakes up.",
          },
          {
            title: "Switch Between 12h and 24h",
            body: "Prefer 05:00–21:00 military time? Flip the Clock Format switch in Sheet Settings anytime.",
          },
        ],
        faqs: [
          {
            question: "Can I extend the schedule past 9 PM?",
            answer:
              "Yes. Adjust the End hour dropdown up to 23:00 (11 PM) in the settings panel and the sheet rescales automatically.",
          },
          {
            question: "Does it print cleanly in US Letter size?",
            answer:
              "Yes. This template defaults to US Letter (8.5×11\") and can be toggled to international A4 in one click.",
          },
        ],
      },
      zh: {
        cardTitle: "5AM - 9PM 早起整点日程表",
        cardSummary: "专为早起自律人群打造的宽敞整点行距，搭配优雅书刊衬线字体。",
        badge: "早起整点 · 12小时制",
        metaTitle: "免费 5AM 至 9PM 早起整点每日计划表可打印 PDF",
        metaDescription:
          "针对 5 点早起人群定制的整点日程表模板，宽敞书写行距搭配 12 小时制标记、三件要事与横线笔记区，支持一键导出高清 PDF。",
        h1: "5 AM – 9 PM 早起整点每日计划表",
        subtitle:
          "市面大多数日程表都从早上 8 点才开始——这张模板专为 5 点到 7 点开启黄金晨间时光的早起者设计。",
        sheetDefaultTitle: "早起每日整点计划",
        guideTitle: "守住清晨 5:00 – 8:00 的黄金心流窗口",
        guideParagraphs: [
          "对于早起者而言，一天中最清醒、最不被打扰的 2~3 小时往往发生在早上 8 点之前。普通模板缺少早间刻度，只能勉强挤在页眉空白处。",
          "整点排版不仅赋予每一行更宽敞的纵深（方便多行书写细节），配合书刊衬线字体与鼠尾草绿配色，能带来沉静而有秩序的早间开启仪式。",
        ],
        tips: [
          {
            title: "晨间三小时零通知",
            body: "将 5:00–8:00 留给运动、阅读或个人重要项目，在消息轰炸开始前先赢下一天。",
          },
          {
            title: "自由切换 24 小时制",
            body: "如果你更习惯 05:00–21:00 的表示方式，可在左侧栏一键切换时间制式。",
          },
        ],
        faqs: [
          {
            question: "如果我晚上要安排到 10 点或 11 点可以修改吗？",
            answer:
              "可以，在左侧将「结束时间」调至 22:00 或 23:00 即可实时更新整张纸张排版。",
          },
          {
            question: "为什么默认是 Letter 尺寸？国内打印怎么切 A4？",
            answer:
              "海外早起模板常用美标 Letter，国内家用打印机请直接在左侧「纸张规格」点选 A4 (210×297mm) 即可。",
          },
        ],
      },
    },
  },

  {
    slug: "adhd-focus-timebox",
    engine: "daily-planner",
    defaultPaper: "a4",
    defaultTheme: "terracotta",
    defaultFont: "sans",
    dailyDefaults: {
      startHour: 8,
      endHour: 20,
      intervalMinutes: 30,
      use24Hour: false,
      showPriorities: true,
      showTodos: true,
      notesStyle: "dot",
      showWellnessBar: true,
      adhdMode: true,
      samplePriorities: {
        en: [
          "ONE Must-Do: Finish & send client deck",
          "15-min tidy desk reset",
          "Take meds & drink full glass of water",
        ],
        zh: [
          "今日唯一必杀技：完成并发送方案",
          "15 分钟桌面快速归位整理",
          "按时吃药/补充维他命并喝一大杯水",
        ],
      },
      sampleTodos: {
        en: [
          "Start 10-min timer (just begin!)",
          "Put phone in another room",
          "Eat real protein lunch at 12:30",
        ],
        zh: [
          "先开 10 分钟计时器（允许自己只做一点）",
          "把手机放到视线之外的房间",
          "12:30 记得吃正餐别饿过头",
        ],
      },
    },
    relatedSlugs: [
      "30-minute-time-blocking",
      "15-minute-intervals",
      "30-day-habit-grid",
      "water-sleep-wellness-log",
    ],
    locales: {
      en: {
        cardTitle: "ADHD Focus Timebox Planner",
        cardSummary: "Color-zoned Morning/Afternoon/Evening blocks + Dopamine Reward box.",
        badge: "ADHD-Friendly",
        metaTitle: "Free ADHD Daily Planner & Visual Timebox Printable PDF",
        metaDescription:
          "Neurodivergent-friendly ADHD daily planner printable with Morning/Afternoon/Evening color zones, low-overwhelm Top 3 box, brain dump grid, and Dopamine Reward slot.",
        h1: "ADHD Focus & Visual Timebox Daily Planner",
        subtitle:
          "Reduce time blindness and decision fatigue with soft Morning / Afternoon / Evening visual anchors, a single Brain Dump parking lot, and a dedicated Dopamine Reward box.",
        sheetDefaultTitle: "ADHD Focus Timebox",
        guideTitle: "Why Visual Timeboxing Helps ADHD Brains Thrive",
        guideParagraphs: [
          "Long undifferentiated grids of 30 blank lines trigger instant overwhelm for neurodivergent minds. By grouping hours into warm Morning, Afternoon, and Evening color zones, your brain perceives time spatially rather than as an intimidating wall of text.",
          "Instead of chasing 15 impossible to-dos, this layout highlights at most 3 anchors and gives you a dedicated Brain Dump space so shiny distractions don't derail what you're doing right now.",
        ],
        tips: [
          {
            title: "Use the Dopamine Reward Box",
            body: "Write a concrete guilt-free reward (gaming session, iced matcha, episode of a show) at the bottom right to give your brain a clear finish line.",
          },
          {
            title: "Externalize Time Blindness",
            body: "Keep the printed sheet physically propped next to your keyboard so time zones remain in peripheral vision.",
          },
        ],
        faqs: [
          {
            question: "What does the ADHD Focus Zones toggle actually change?",
            answer:
              "It adds soft visual color anchors for Morning, Afternoon, and Evening periods along the timeline and activates a Dopamine Win / Reward box on the sheet.",
          },
          {
            question: "Is this free to print every day?",
            answer:
              "100% free with zero watermarks or email gates. Bookmark this page and print fresh sheets whenever you need a reset.",
          },
        ],
      },
      zh: {
        cardTitle: "ADHD 视觉时间盒计划表",
        cardSummary: "早/中/晚柔和色块分区对抗时间盲区，内置脑内杂念停车位与多巴胺奖励框。",
        badge: "ADHD 友好",
        metaTitle: "免费 ADHD 专注时间盒每日计划表可打印 PDF (防走神低干扰版)",
        metaDescription:
          "专为 ADHD 及易分心人群设计的视觉时间盒计划纸：通过上午/下午/晚间色区缓解时间盲区，配合杂念暂存点阵与多巴胺奖励机制，免登录下载 PDF。",
        h1: "ADHD 视觉专注时间盒计划表",
        subtitle:
          "用柔和的「上午 / 下午 / 晚间」视觉色块打破密密麻麻的表格压迫感，外加「杂念暂存区」与「完成奖励框」，温柔启动每一天。",
        sheetDefaultTitle: "ADHD 专注时间盒",
        guideTitle: "为什么视觉分区能有效改善「时间盲区」？",
        guideParagraphs: [
          "面对一长串毫无区分的空白横线，大脑极易产生启动瘫痪（Task Paralysis）。将时间轴明确划分为上午、下午、晚间三大温和色区，能把抽象的时间流转化为直观的空间位置感。",
          "右栏刻意限制最多只列 3 件核心任务，并用「多巴胺奖励栏」替代枯燥的打卡惩罚，帮大脑建立看得见的终点线。",
        ],
        tips: [
          {
            title: "先定一个「够小」的启动步",
            body: "在行动清单第一条只写“打开文档看 5 分钟”，跨过启动阻力比规划完美日程重要十倍。",
          },
          {
            title: "善用多巴胺奖励框",
            body: "早上就写好做完要事后的奖励（比如喝杯冰拿铁、安心打两把游戏），让正向激励具象化。",
          },
        ],
        faqs: [
          {
            question: "开启「ADHD 视觉时间盒」开关后会有什么变化？",
            answer:
              "纸张左侧时间轴会自动出现早/中/晚渐变色标分区，且右侧底部会替换为专属的「今日小确幸 / 完成奖励」激励卡片。",
          },
          {
            question: "需要注册账号才能每天打印吗？",
            answer:
              "完全不需要，零水印、零弹窗，建议收藏本页每天花 2 分钟打印或导出到平板使用。",
          },
        ],
      },
    },
  },

  {
    slug: "student-study-schedule",
    engine: "daily-planner",
    defaultPaper: "a4",
    defaultTheme: "nordic",
    defaultFont: "sans",
    dailyDefaults: {
      startHour: 7,
      endHour: 23,
      intervalMinutes: 30,
      use24Hour: true,
      showPriorities: true,
      showTodos: true,
      notesStyle: "lined",
      showWellnessBar: true,
      adhdMode: false,
      samplePriorities: {
        en: [
          "Finish Algorithms Problem Set #4",
          "Review Biology Lecture 8 flashcards",
          "30-min mock quiz under exam timer",
        ],
        zh: [
          "刷完高数/专业课第四章习题集",
          "复盘上午重点课堂笔记并整理错题",
          "晚间限时 30 分钟模拟小测",
        ],
      },
      sampleTodos: {
        en: [
          "Submit lab report before 17:00",
          "Download past exam PDFs",
          "Pack chargers & headphones",
        ],
        zh: [
          "17:00 前提交实验报告",
          "整理近三年真题打印版",
          "书包里塞好降噪耳机与水杯",
        ],
      },
    },
    relatedSlugs: [
      "15-minute-intervals",
      "30-minute-time-blocking",
      "reading-learning-streak",
      "100-day-goal-challenge",
    ],
    locales: {
      en: {
        cardTitle: "Student Study Schedule",
        cardSummary: "7:00–23:00 class + self-study grid with lined summary notes.",
        badge: "Exam & Study",
        metaTitle: "Free Student Daily Study Schedule Printable PDF (7 AM – 11 PM)",
        metaDescription:
          "Printable daily study planner for college and high school students. Covers 7:00 to 23:00 classes, library review blocks, assignment checklist, and ruled recall notes.",
        h1: "Student Daily Study & Class Schedule Printable",
        subtitle:
          "Built around real campus and exam-prep hours (07:00–23:00) so morning lectures, afternoon study sprints, and evening review all live on one clean sheet.",
        sheetDefaultTitle: "Daily Study Schedule",
        guideTitle: "Structure Classes & Active Recall on One Page",
        guideParagraphs: [
          "Students rarely stop studying at 5 PM. This template spans 07:00 to 23:00 in clean 30-minute blocks, giving you space to prefill fixed lectures on screen before printing blank review slots for the library.",
          "Use the ruled Notes & Brain Dump section at the bottom right for active-recall summaries: write three key concepts you learned today before closing your books.",
        ],
        tips: [
          {
            title: "Prefill Your Fixed Class Schedule Once",
            body: "Click the lecture time slots to type your recurring classes, download the master PDF, and reuse it for the entire semester.",
          },
          {
            title: "Schedule Active Recall, Not Passive Reading",
            body: "Label blocks with concrete outputs like 'Solve 15 practice problems' instead of vague 'Study Chemistry'.",
          },
        ],
        faqs: [
          {
            question: "Can I save a template with my weekly classes pre-typed?",
            answer:
              "Yes! Type your Monday or Tuesday fixed classes directly onto the slots, then click Download PDF to save your reusable semester base sheet.",
          },
          {
            question: "Is Nordic Blue printer-friendly in black & white?",
            answer:
              "Yes, all palettes maintain strong contrast even when printed on monochrome dorm or library laser printers.",
          },
        ],
      },
      zh: {
        cardTitle: "学生备考与自习日程表",
        cardSummary: "覆盖 07:00-23:00 校园与自习全时段，内置横线错题总结区。",
        badge: "考研 / 学习",
        metaTitle: "免费学生每日学习与备考计划表可打印 PDF (07:00 - 23:00)",
        metaDescription:
          "专为大学生、考研考公与高中备考党设计的每日自习计划表，覆盖早 7 点至晚 11 点全时段，支持提前在网页端填入固定课表再导出打印。",
        h1: "学生每日课程与备考自习计划表",
        subtitle:
          "从早读 07:00 一直延伸到晚自习 23:00，支持提前在网页预填固定课表并保留自习空白格，一套搞定一整个学期的打印母版。",
        sheetDefaultTitle: "每日学习备考计划",
        guideTitle: "如何用单页模板拉满图书馆学习效率？",
        guideParagraphs: [
          "学生群体的作息从早八一直持续到夜间十一点，普通职场日程表往往不够用。本模板以北欧雾蓝低干扰色调覆盖 07:00–23:00 全周期。",
          "右下角默认配备横线笔记区，强烈建议每天合上书前，用 3 分钟在横线区默写今天最核心的 3 个公式或知识框架（主动回忆法）。",
        ],
        tips: [
          {
            title: "制作可复用的「学期母版」",
            body: "先在时间轴上把固定上课时段打字填好，导出 PDF 存进电脑，每周直接拿这份母版打印去图书馆手填自习内容。",
          },
          {
            title: "把「看书」改成可衡量的产出",
            body: "别只写“复习英语”，换成“精读两篇阅读 + 复盘生词”，完成打勾时成就感完全不同。",
          },
        ],
        faqs: [
          {
            question: "学校打印店只有黑白打印机，导出后清楚吗？",
            answer:
              "非常清晰。PaperFlow 所有线条对比度均针对激光黑白打印调校过，即便黑白印刷也能清晰区分小时与半小时分隔。",
          },
          {
            question: "支持调整成 15 分钟颗粒度做刷题计时吗？",
            answer:
              "支持，在左侧参数栏点击「15 分钟」即可切换，如果时段跨度太长建议调为 08:00–22:00 以保持最佳单页字号。",
          },
        ],
      },
    },
  },

  {
    slug: "work-from-home-daily",
    engine: "daily-planner",
    defaultPaper: "a4",
    defaultTheme: "charcoal",
    defaultFont: "mono",
    dailyDefaults: {
      startHour: 8,
      endHour: 19,
      intervalMinutes: 30,
      use24Hour: true,
      showPriorities: true,
      showTodos: true,
      notesStyle: "dot",
      showWellnessBar: true,
      adhdMode: false,
      samplePriorities: {
        en: [
          "Ship sprint feature PR before 16:00",
          "1-on-1 prep notes for manager sync",
          "Hard shutdown at 18:30 (walk outside)",
        ],
        zh: [
          "16:00 前提交本迭代核心功能 PR",
          "整理周会 1-on-1 同步议题清单",
          "18:30 准时合电脑下班并出门散步",
        ],
      },
    },
    relatedSlugs: [
      "30-minute-time-blocking",
      "15-minute-intervals",
      "adhd-focus-timebox",
      "water-sleep-wellness-log",
    ],
    locales: {
      en: {
        cardTitle: "Work From Home Daily Sheet",
        cardSummary: "8:00–19:00 crisp mono layout with clear work-shutdown boundaries.",
        badge: "Remote Work",
        metaTitle: "Free Work From Home Daily Planner Printable PDF (Remote Schedule)",
        metaDescription:
          "Stay structured working remotely with our 8 AM – 7 PM printable daily planner. Includes deep work blocks, hydration tracker, and monospace clarity.",
        h1: "Work From Home Daily Routine Printable",
        subtitle:
          "When your bedroom is three steps from your desk, clear physical time boundaries keep remote work focused — and ensure you actually log off on time.",
        sheetDefaultTitle: "Remote Work Daily Log",
        guideTitle: "Draw a Clear Line Between Deep Work & Logging Off",
        guideParagraphs: [
          "Remote work easily blurs into endless half-focused hours. Ending the grid deliberately at 19:00 acts as a visual contract with yourself: protect peak focus hours during the day, and close the laptop cleanly in the evening.",
          "The built-in Hydration & Energy bar reminds home-office workers to actually step away for water and stretch between Zoom calls.",
        ],
        tips: [
          {
            title: "Schedule Your Fake Commute",
            body: "Block 08:30–09:00 for coffee and planning, and 18:30–19:00 for a walk outside to mark the end of the workday.",
          },
          {
            title: "Keep It Physical Beside Your Monitor",
            body: "A paper sheet beside your mechanical keyboard prevents alt-tabbing into distracting browser productivity apps.",
          },
        ],
        faqs: [
          {
            question: "Why does this template default to Monospace typography?",
            answer:
              "Monospace numerals align cleanly along the timeline and give engineers, designers, and makers a crisp technical notebook aesthetic — and you can switch to Sans or Serif anytime.",
          },
        ],
      },
      zh: {
        cardTitle: "远程 / 居家办公日程纸",
        cardSummary: "08:00-19:00 等宽极客排版，明确高效产出与准时下班边界。",
        badge: "居家办公",
        metaTitle: "免费远程居家办公每日工作计划表可打印 PDF",
        metaDescription:
          "专为远程办公、自由职业者与程序员打造的 08:00-19:00 居家日程纸，极简等宽数字排版，兼具深度工作规划与饮水休息提醒。",
        h1: "远程与居家办公每日计划表",
        subtitle:
          "当书桌离床只有三步远时，一张实体桌面计划纸能帮你清晰划出工作与生活的边界，白天高效交付、晚上安心断联。",
        sheetDefaultTitle: "居家办公每日记录",
        guideTitle: "用物理桌面纸张守住居家办公的节奏感",
        guideParagraphs: [
          "居家办公最大的隐形消耗不是偷懒，而是“一直坐在电脑前却不知何时算下班”。故意将时间轴收尾在 19:00，就是给自己立下一份清晰的收工契约。",
          "配合等宽字体带来的极客笔记本质感与底部 8 杯水打卡图标，提醒自己在连轴在线会议间隙记得起身喝水走动。",
        ],
        tips: [
          {
            title: "设置「虚拟通勤」时间块",
            body: "早上 08:30 喝水列计划当成上班仪式，傍晚 18:30 准时出门散步 20 分钟完成下班切换。",
          },
          {
            title: "把计划放在键盘旁而非屏幕里",
            body: "减少在电脑上切窗口看日程的频率，每次切屏都是注意力流失的开始。",
          },
        ],
        faqs: [
          {
            question: "为什么这个模板默认使用等宽（Mono）字体？",
            answer:
              "等宽字体在时间数字纵向对齐时极具工程师手账美学，当然你也可以在左侧一秒切回现代无衬线或衬线体。",
          },
        ],
      },
    },
  },

  {
    slug: "minimalist-aesthetic-daily",
    engine: "daily-planner",
    defaultPaper: "a4",
    defaultTheme: "rose",
    defaultFont: "serif",
    dailyDefaults: {
      startHour: 8,
      endHour: 21,
      intervalMinutes: 60,
      use24Hour: false,
      showPriorities: true,
      showTodos: false,
      notesStyle: "blank",
      showWellnessBar: false,
      adhdMode: false,
    },
    relatedSlugs: [
      "5am-to-9pm-hourly",
      "30-minute-time-blocking",
      "reading-learning-streak",
      "30-day-habit-grid",
    ],
    locales: {
      en: {
        cardTitle: "Minimalist Aesthetic Daily",
        cardSummary: "Spacious Muji-inspired serif layout with open blank canvas notes.",
        badge: "Aesthetic · Calm",
        metaTitle: "Minimalist Aesthetic Daily Planner Printable PDF (Free Muji Style)",
        metaDescription:
          "Download an aesthetic, undated minimalist daily planner PDF. Features editorial serif typography, generous whitespace, Top 3 Priorities, and open blank canvas notes.",
        h1: "Minimalist Aesthetic Daily Planner Printable",
        subtitle:
          "Inspired by Japanese stationery: generous breathing room, calm editorial typography, and an unlined blank box for sketching, journaling, or freeform notes.",
        sheetDefaultTitle: "Today's Quiet Plan",
        guideTitle: "Less Clutter, More Breathing Room on the Page",
        guideParagraphs: [
          "Not every day needs 15 checkboxes, water counters, and progress bars. When you feel overwhelmed by over-engineered planners, returning to an open minimalist sheet restores calm.",
          "With the Action Checklist and Wellness Bar turned off by default, the right column becomes a generous open canvas for mind maps, quick sketches, or thoughtful journaling.",
        ],
        tips: [
          {
            title: "Great for Bullet Journaling",
            body: "Print two sheets back-to-back or resize to A5 in your printer dialog to slip straight into a traveler's notebook.",
          },
          {
            title: "Try Sage or Charcoal Ink",
            body: "Dusty Rose looks warm on cream stationery paper, while Charcoal gives timeless high-contrast elegance.",
          },
        ],
        faqs: [
          {
            question: "Can I add the checklist or dot grid back if I change my mind?",
            answer:
              "Yes! Every section is live-customizable in the Sheet Settings sidebar without losing any text you already typed.",
          },
        ],
      },
      zh: {
        cardTitle: "极简无日期美学日程纸",
        cardSummary: "日式文具质感大留白设计，衬线体搭配自由手绘留白笔记框。",
        badge: "极简留白",
        metaTitle: "极简美学无日期每日手账计划纸可打印 PDF (Muji 风)",
        metaDescription:
          "充满呼吸感的极简主义每日计划纸 PDF 模板：优雅衬线排版、无日期自由填、右侧大面积纯白手绘与随笔空间，免费打印。",
        h1: "极简无日期美学每日手账纸",
        subtitle:
          "致敬日式高端纸品美学：去掉繁杂打卡图标，把呼吸感与大面积留白还给文字、思维导图与手写涂鸦。",
        sheetDefaultTitle: "今日留白手账",
        guideTitle: "少即是多：一张让人愿意提笔的计划纸",
        guideParagraphs: [
          "并不是每一天都需要塞满密密麻麻的复选框。当你被复杂的工具搞得透不过气时，一张克制、温柔、留白充足的计划纸反而能让人静下心来。",
          "本模板默认关闭了待办框和饮水栏，只保留整点主线、三件要事和右侧一整块纯白自由画布，非常适合写日记、画草图或做轻度日程。",
        ],
        tips: [
          {
            title: "配合米黄色打印纸质感翻倍",
            body: "用 100g 以上的道林纸或微黄手账纸打印烟粉玫瑰或鼠尾草绿，完全就是精品买手店里的纸品质感。",
          },
          {
            title: "打印设置缩放为 A5",
            body: "导出 A4 PDF 后在系统打印面板选择「每张纸打印 2 页」，裁开就能直接夹进活页手账本。",
          },
        ],
        faqs: [
          {
            question: "如果之后又想要回待办清单或点阵底纹怎么办？",
            answer:
              "随时在左侧面板开启「右侧待办清单」或把笔记区改为「点阵」即可，无需重新挑选模板。",
          },
        ],
      },
    },
  },

  // ============================================================================
  // HABIT TRACKERS (7 pSEO Long-Tail Templates)
  // ============================================================================
  {
    slug: "30-day-habit-grid",
    engine: "habit-tracker",
    defaultPaper: "a4",
    defaultTheme: "sage",
    defaultFont: "sans",
    habitDefaults: {
      layoutMode: "30-day",
      habitCount: 10,
      checkShape: "circle",
      showStreakGoal: true,
      showReflection: true,
      presetHabits: {
        en: [
          "Wake up before 7:00 AM",
          "Drink 2L of water",
          "30 min exercise / walk",
          "Read 20 pages",
          "No screens 45m before bed",
          "10 min mindfulness / journal",
          "Protein-rich breakfast",
          "Zero impulse spending",
          "Tidy desk for 5 mins",
          "In bed by 11:00 PM",
        ],
        zh: [
          "早上 7:00 前起床",
          "饮水满 2000ml",
          "户外运动或快走 30 分钟",
          "每日阅读 20 页",
          "睡前 45 分钟远离手机屏幕",
          "冥想或日记复盘 10 分钟",
          "好好吃一顿高蛋白早餐",
          "无冲动消费 / 记账一笔",
          "睡前 5 分钟整理书桌",
          "23:00 前上床准备入睡",
        ],
      },
      presetGoals: ["25", "28", "20", "25", "22", "20", "26", "25", "28", "24"],
    },
    relatedSlugs: [
      "75-hard-challenge-checklist",
      "100-day-goal-challenge",
      "water-sleep-wellness-log",
      "reading-learning-streak",
    ],
    locales: {
      en: {
        cardTitle: "30-Day Habit Grid",
        cardSummary: "Classic 1–30 day matrix for up to 14 daily habits with goal column.",
        badge: "30-Day Matrix",
        metaTitle: "Free 30-Day Habit Tracker Printable PDF (Monthly Grid & Goal Column)",
        metaDescription:
          "Customize and download a crisp 30-day habit tracker PDF. Adjust row count, choose circle/square/star marks, prefill habits or print blank, A4 & US Letter.",
        h1: "30-Day Monthly Habit Tracker Printable",
        subtitle:
          "Build unbreakable momentum with Jerry Seinfeld's 'don't break the chain' method — clean 30-day geometric grids with target columns and monthly reflection.",
        sheetDefaultTitle: "30-Day Habit Tracker",
        guideTitle: "Why Paper Habit Grids Beat Phone Apps",
        guideParagraphs: [
          "Phone habit trackers hide behind notifications and lock screens. Pinning a physical 30-day grid onto your fridge, wardrobe, or desk keeps your daily commitments in constant peripheral sight.",
          "Include realistic Goal targets (like 22/30 days instead of 30/30) so missing a single busy Tuesday never tricks you into abandoning the whole month.",
        ],
        tips: [
          {
            title: "Start with 4–6 Keystone Habits",
            body: "Use the Habit Rows slider to reduce rows if you are just starting out — fewer habits mean higher consistency.",
          },
          {
            title: "Use Half-Shaded Circles for Partial Wins",
            body: "Choose Circle checkmarks so you can shade half a circle on low-energy days (e.g., walked 10 mins instead of 30).",
          },
        ],
        faqs: [
          {
            question: "Can I type my own habits before exporting the PDF?",
            answer:
              "Yes. Click any habit line to edit it, or click Clear to Blank in the sidebar if you prefer handwriting everything after printing.",
          },
          {
            question: "Can I change the circle marks to squares or stars?",
            answer:
              "Yes. Switch between Circle, Square, and Star shapes anytime in Sheet Settings.",
          },
        ],
      },
      zh: {
        cardTitle: "30 天月度习惯打卡表",
        cardSummary: "经典 1–30 天横向矩阵，支持目标天数设定与月末复盘。",
        badge: "30 天矩阵",
        metaTitle: "免费 30 天月度习惯打卡表可打印 PDF (支持预填习惯)",
        metaDescription:
          "极简风 30 天习惯打卡表格 PDF 生成器，支持自定义习惯行数、切换圆圈/方框/星星打卡图形，可预先打字填入习惯或清空空白打印，适配 A4/Letter。",
        h1: "30 天月度习惯矩阵打卡表",
        subtitle:
          "把「不要打断链条」挂在书桌前或冰箱上：1–30 天清晰网格搭配目标天数列与底部复盘框，让坚持变成看得见的成就感。",
        sheetDefaultTitle: "30 天习惯打卡表",
        guideTitle: "为什么实体打卡纸比手机 App 更容易坚持？",
        guideParagraphs: [
          "手机里的打卡软件往往打开顺手就刷起短视频，或者因为消息太多被遗忘在角落。把一张漂亮的 30 天打卡纸贴在桌角或门后，每次路过都是温和的提醒，亲手涂满一个圆圈的物理反馈远超屏幕点击。",
          "建议在右侧「目标」列写上 22 或 25 天而非苛刻的 30 天，允许偶尔因突发加班缺席一天，只要总体达标依然是胜利。",
        ],
        tips: [
          {
            title: "新手从 5~6 个核心习惯开始",
            body: "可在左侧用「习惯行数」滑块减少行数，留出更宽裕舒适的行高，避免一次定 12 个目标导致崩溃。",
          },
          {
            title: "用斜线涂半格记录「最低完成」",
            body: "状态差时哪怕只读了 5 分钟，也可以涂半个圆圈或半个方框，保护连续感不被彻底打断。",
          },
        ],
        faqs: [
          {
            question: "打印出来后发现想改里面的习惯名字怎么办？",
            answer:
              "网页端可以直接点击每一行修改习惯名称后再下载；如果你想每月手写更换新习惯，点一下左侧「清空为空白纸」再打印即可。",
          },
          {
            question: "圆圈、方框和星星三种图形怎么选？",
            answer:
              "在左侧「打卡框图形」一键切换，圆圈适合手涂实心、方框适合打勾、星星则特别适合奖励激励。",
          },
        ],
      },
    },
  },

  {
    slug: "75-hard-challenge-checklist",
    engine: "habit-tracker",
    defaultPaper: "a4",
    defaultTheme: "charcoal",
    defaultFont: "mono",
    habitDefaults: {
      layoutMode: "75-hard",
      habitCount: 6,
      checkShape: "square",
      showStreakGoal: true,
      showReflection: true,
      presetHabits: { en: [], zh: [] },
      presetRules: {
        en: [
          "Two 45-min workouts (1 must be outdoors)",
          "Follow a structured diet (zero cheat meals / alcohol)",
          "Drink 1 gallon (3.8L) of water daily",
          "Read 10 pages of non-fiction",
          "Take a daily progress photo",
        ],
        zh: [
          "每天两次 45 分钟训练（至少 1 次在户外）",
          "严格执行健康饮食（零欺骗餐、零酒精）",
          "每日饮水 3.8 升（1 加仑）",
          "每天阅读 10 页非虚构类书籍",
          "每天拍摄一张体型/状态记录照",
        ],
      },
    },
    relatedSlugs: [
      "100-day-goal-challenge",
      "30-day-habit-grid",
      "water-sleep-wellness-log",
      "5am-to-9pm-hourly",
    ],
    locales: {
      en: {
        cardTitle: "75 Hard Challenge Tracker",
        cardSummary: "Dedicated 5 daily non-negotiable rules + numbered Day 1–75 grid.",
        badge: "75 Hard",
        metaTitle: "Free 75 Hard Challenge Printable Checklist PDF (Day 1 to 75 Grid)",
        metaDescription:
          "Download a crisp single-page 75 Hard Challenge printable PDF with editable daily core rules, numbered Day 1–75 milestone boxes, and completion notes.",
        h1: "75 Hard Challenge Printable Checklist",
        subtitle:
          "Every rule in plain sight plus all 75 numbered days on one sharp sheet — edit the core rules for 75 Soft or your own discipline challenge.",
        sheetDefaultTitle: "75 HARD CHALLENGE",
        guideTitle: "Track All 75 Days Without Losing Sight of Day 1",
        guideParagraphs: [
          "The 75 Hard mental toughness program requires completing five core habits every single day for 75 consecutive days. Putting all 75 numbered checkboxes on a single sheet turns an abstract two-and-a-half-month climb into a tangible countdown.",
          "Doing 75 Soft or a custom fitness sprint? Click any of the five Daily Non-Negotiables at the top of the sheet to customize the rules to match your version.",
        ],
        tips: [
          {
            title: "Adapt Freely for 75 Soft",
            body: "Click the editable rule banner to adjust water volume or workout duration if you are running the 75 Soft variation.",
          },
          {
            title: "Cross Off Only Before Sleep",
            body: "Keep a bold black marker beside the sheet and cross off the day number only after all five rules are complete.",
          },
        ],
        faqs: [
          {
            question: "Can I customize the 5 daily rules on this 75 Hard sheet?",
            answer:
              "Yes! Every rule in the top Daily Non-Negotiables box is editable right on the sheet before you export your PDF.",
          },
          {
            question: "Can I also use this interactively on screen?",
            answer:
              "Yes, clicking any Day 1–75 tile marks it checked so you can track digitally and export updated PDF snapshots.",
          },
        ],
      },
      zh: {
        cardTitle: "75 Hard 自律挑战打卡表",
        cardSummary: "顶部 5 条每日铁律可编辑 + 1–75 天编号里程碑全览格。",
        badge: "75 天挑战",
        metaTitle: "免费 75 Hard 自律挑战打卡表可打印 PDF (1-75 天全览格)",
        metaDescription:
          "硬核自律风 75 Hard 挑战打卡表 PDF：内置可自由修改的 5 项每日必做铁律（兼容 75 Soft 轻享版）与第 1–75 天全数字方格，单页高清导出。",
        h1: "75 Hard 自律挑战单页打卡表",
        subtitle:
          "顶部清晰列出 5 条每日核心铁律，下方 1 到 75 天编号方格一目了然；点击顶部文字即可修改为适合自己的 75 Soft 版本。",
        sheetDefaultTitle: "75 HARD 自律挑战",
        guideTitle: "把两个半月的硬核坚持压缩进一张纸的视觉冲击",
        guideParagraphs: [
          "风靡海外的 75 Hard 挑战要求连续 75 天每天完成两次运动、控饮食、喝足水、阅读和拍照记录。将 1 到 75 天全部印在同一张纸上，每天划掉一个数字都能带来极强的视觉推进力。",
          "如果你在尝试强度更温和的 75 Soft 或备考冲刺挑战，只需直接点击顶部的 5 条规则文字，就能改成自己的版本后导出打印。",
        ],
        tips: [
          {
            title: "睡前统一划掉当天数字",
            body: "在旁边放一支粗头马克笔，只有当天全部 5 条规则都达成后，才能享受划掉格子数字的仪式感。",
          },
          {
            title: "适配 75 Soft 温和版",
            body: "可以直接把规则里的“两次 45 分钟训练”点开改为“每日运动 45 分钟 + 饮食规律”，灵活适配个人节奏。",
          },
        ],
        faqs: [
          {
            question: "顶部的 5 条挑战规则可以改成中文或我自己的目标吗？",
            answer:
              "可以，直接点击纸张顶部规则框即可自由修改任何一行内容，也可以清空后打印手写。",
          },
        ],
      },
    },
  },

  {
    slug: "100-day-goal-challenge",
    engine: "habit-tracker",
    defaultPaper: "a4",
    defaultTheme: "terracotta",
    defaultFont: "sans",
    habitDefaults: {
      layoutMode: "100-day",
      habitCount: 5,
      checkShape: "square",
      showStreakGoal: true,
      showReflection: true,
      presetHabits: { en: [], zh: [] },
    },
    relatedSlugs: [
      "75-hard-challenge-checklist",
      "30-day-habit-grid",
      "reading-learning-streak",
      "student-study-schedule",
    ],
    locales: {
      en: {
        cardTitle: "100-Day Goal Challenge Grid",
        cardSummary: "Architectural 10×10 numbered grid with 25/50/75/100 milestone markers.",
        badge: "100-Day Sprint",
        metaTitle: "Free 100-Day Challenge Tracker Printable PDF (10×10 Milestone Grid)",
        metaDescription:
          "Download a clean 100-day goal challenge printable PDF. Features a 10×10 numbered grid with 25/50/75/100 milestone accents, commitment statement, and reflection box.",
        h1: "100-Day Project & Goal Challenge Grid",
        subtitle:
          "Ideal for #100DaysOfCode, daily writing, language immersion, fitness transformation, or exam countdowns — one bold 10×10 grid from Day 1 to Day 100.",
        sheetDefaultTitle: "100-DAY CHALLENGE",
        guideTitle: "The Magic of Crossing Day 25, 50, and 75",
        guideParagraphs: [
          "A single 100-day sprint is long enough to genuinely transform a skill — whether shipping side projects, logging 100 workouts, or writing 500 words a day — yet short enough to visualize on one piece of paper.",
          "Our 10×10 architectural grid highlights the 25th, 50th, 75th, and 100th tiles so you always have a near-term quarterly milestone within reach.",
        ],
        tips: [
          {
            title: "Write a Concrete Minimum Bar",
            body: "In the 100-Day Commitment banner, define the smallest acceptable daily rep (e.g., '20 mins of code or 1 commit').",
          },
          {
            title: "Celebrate Each 25-Day Quarter",
            body: "Treat Days 25, 50, and 75 as checkpoint dates to review progress in the reflection footer.",
          },
        ],
        faqs: [
          {
            question: "What can I use a 100-day grid for?",
            answer:
              "Popular uses include #100DaysOfCode, Duolingo or language streaks, 100-day no-spend challenges, exam countdowns, and daily sketching.",
          },
        ],
      },
      zh: {
        cardTitle: "100 天目标百格冲刺表",
        cardSummary: "10×10 建筑感百日编号方阵，内置 25/50/75/100 节点提示。",
        badge: "百日冲刺",
        metaTitle: "免费 100 天目标打卡百格挑战表可打印 PDF (百日誓师 / 学习打卡)",
        metaDescription:
          "极简设计 100 天目标打卡表 PDF：10×10 百格数字矩阵自动标注 25/50/75/100 里程碑，支持写下百日行动宣言，适配考研倒计时、编程与减脂。",
        h1: "100 天目标与百日冲刺百格表",
        subtitle:
          "不管是 #100DaysOfCode 编程打卡、考研百日倒计时还是外语每日输入，10×10 百格矩阵让每一天的推进都清晰落纸。",
        sheetDefaultTitle: "100 天目标挑战",
        guideTitle: "为什么 100 天是最适合自我蜕变的周期？",
        guideParagraphs: [
          "30 天刚刚养成初步惯性，而 100 天足够让一项技能从生疏走向质变。但 100 天如果只靠心里默数很容易半途放弃。",
          "我们将 1 到 100 排布成工整的 10×10 建筑方阵，并特别高亮了第 25、50、75、100 天里程碑节点，让你永远只盯着下一个 25 天的小目标迈进。",
        ],
        tips: [
          {
            title: "写明「最低每日动作」",
            body: "在顶部的「百日行动宣言」里写清楚底线（如“每天写 15 分钟代码或读 10 页书”），避免标准太高中途放弃。",
          },
          {
            title: "逢 25 天做一次阶段小复盘",
            body: "每到达 25、50、75 格时，在底部复盘区记录一次状态变化并给自己一个小奖励。",
          },
        ],
        faqs: [
          {
            question: "这张表能同时用来做倒计时吗？",
            answer:
              "完全可以。许多考研、高考和项目上线用户会把它当成 100 天倒计时，每过一天划掉一格。",
          },
        ],
      },
    },
  },

  {
    slug: "weekly-routine-chore-chart",
    engine: "habit-tracker",
    defaultPaper: "letter",
    defaultTheme: "nordic",
    defaultFont: "sans",
    habitDefaults: {
      layoutMode: "weekly",
      habitCount: 10,
      checkShape: "square",
      showStreakGoal: true,
      showReflection: true,
      presetHabits: {
        en: [
          "15-min evening kitchen reset",
          "Laundry & fold clothes",
          "Water indoor plants",
          "Take out trash & recycling",
          "Meal prep & grocery list",
          "Vacuum living room",
          "Change bedsheets (Sun)",
          "Wipe bathroom sink & mirror",
          "Weekly inbox & paper zero",
          "Review next week calendar",
        ],
        zh: [
          "睡前 15 分钟厨房台面归位",
          "洗晒衣物并及时叠好收纳",
          "给室内绿植浇水护理",
          "厨余与分类垃圾及时清理",
          "制定采购清单与备餐计划",
          "客厅与卧室吸尘拖地",
          "每周日更换干净床单被罩",
          "擦拭洗漱台与镜面水渍",
          "整理玄关快递与桌面纸张",
          "周日晚复盘下周重要日程",
        ],
      },
    },
    relatedSlugs: [
      "kids-morning-bedtime-routine",
      "30-day-habit-grid",
      "water-sleep-wellness-log",
      "work-from-home-daily",
    ],
    locales: {
      en: {
        cardTitle: "Weekly Routine & Chore Chart",
        cardSummary: "Spacious Mon–Sun 7-day columns for household chores or weekly habits.",
        badge: "Weekly · Mon–Sun",
        metaTitle: "Free Weekly Routine & Apartment Cleaning Chore Chart Printable PDF",
        metaDescription:
          "Organize household chores and weekly routines with our Mon–Sun printable checklist PDF. Editable rows, spacious checkboxes, and fridge-ready layout.",
        h1: "Weekly Routine & Household Chore Chart",
        subtitle:
          "Clean Monday-to-Sunday columns with generous checkboxes — ideal for roommates, couples, apartment cleaning schedules, or tracking weekly rhythms.",
        sheetDefaultTitle: "Weekly Routine & Chores",
        guideTitle: "Turn Household Maintenance Into an Effortless Rhythm",
        guideParagraphs: [
          "When chores are tracked only in someone's head, tiny tasks pile up into stressful weekend cleaning marathons. Posting a shared Mon–Sun sheet on the fridge makes invisible housework visible and fair.",
          "Edit the rows to match your exact apartment rooms, assign names or initials in the checkboxes, and print a fresh copy every Sunday night.",
        ],
        tips: [
          {
            title: "Write Initials Instead of Checkmarks",
            body: "Use Square boxes so roommates or partners can write their initials inside the box when they finish a chore.",
          },
          {
            title: "Laminate for Dry-Erase Reuse",
            body: "Slip the printed sheet inside a clear plastic sheet protector and use a fine-tip dry-erase marker every week!",
          },
        ],
        faqs: [
          {
            question: "Can I use this as a weekly workout or study tracker instead of chores?",
            answer:
              "Definitely. Every row is fully editable or clearable to blank, so it adapts effortlessly to gym splits, meal prep, or weekly work habits.",
          },
        ],
      },
      zh: {
        cardTitle: "每周家庭作息与家务分工表",
        cardSummary: "周一至周日宽敞 7 列矩阵，适合合租/夫妻家务分工与每周习惯。",
        badge: "每周作息",
        metaTitle: "免费每周家庭作息与家务清洁打卡表可打印 PDF (周一至周日)",
        metaDescription:
          "极简清晰的周一至周日每周作息与公寓家务清单 PDF：支持修改每行家务项目，贴在冰箱或墙面配合白板笔即可每周循环使用。",
        h1: "每周家庭作息与家务分工打卡表",
        subtitle:
          "周一至周日 7 列宽敞打卡框，让日常家务、衣物换洗与家庭例行公事一目了然，告别周末积压大扫除的疲惫感。",
        sheetDefaultTitle: "每周家务与作息表",
        guideTitle: "把家务化整为零，不再全部堆到周日崩溃",
        guideParagraphs: [
          "家庭或合租生活里最消耗情绪的往往是“隐形家务”。把周一到周日的清洁与采购节奏印成一张表贴在冰箱上，谁做了什么、哪天该换床单清晰可见。",
          "配合方框图形，室友或夫妻甚至可以在完成当天直接往方框里填上各自名字缩写，还能在底部写下本周家庭共同小目标。",
        ],
        tips: [
          {
            title: "套个透明文件袋变身擦写白板",
            body: "打印一张后装进透明 A4 文件夹袋，配一支细头白板笔，每周擦掉重写就能环保复用一整年。",
          },
          {
            title: "也可以改成每周健身/复盘表",
            body: "只需把行标题改成“胸背训练”、“有氧跑步”、“周度记账”等，立刻变身每周运动打卡纸。",
          },
        ],
        faqs: [
          {
            question: "如何把预设的家务清单全清空自己手写？",
            answer:
              "点击左侧面板的「清空为空白纸」按钮，所有示例文字会立即消失，只保留干净的表格线条。",
          },
        ],
      },
    },
  },

  {
    slug: "water-sleep-wellness-log",
    engine: "habit-tracker",
    defaultPaper: "a4",
    defaultTheme: "rose",
    defaultFont: "sans",
    habitDefaults: {
      layoutMode: "30-day",
      habitCount: 8,
      checkShape: "circle",
      showStreakGoal: true,
      showReflection: true,
      presetHabits: {
        en: [
          "2.0L+ Water intake",
          "7.5+ Hours sleep",
          "Morning sunlight (10 mins)",
          "8,000+ Daily steps",
          "Fruits & leafy greens",
          "No caffeine after 2:00 PM",
          "10-min neck & back stretch",
          "Skincare & vitamins",
        ],
        zh: [
          "饮水足量 2000ml+",
          "高质量睡眠满 7.5 小时",
          "早起接触自然光 10 分钟",
          "每日步行 8,000 步以上",
          "摄入足量蔬菜与优质蛋白",
          "下午 14:00 后不喝咖啡浓茶",
          "肩颈与腰背拉伸 10 分钟",
          "按时护肤与补充维生素",
        ],
      },
      presetGoals: ["28", "26", "25", "24", "25", "24", "22", "28"],
    },
    relatedSlugs: [
      "30-day-habit-grid",
      "75-hard-challenge-checklist",
      "adhd-focus-timebox",
      "weekly-routine-chore-chart",
    ],
    locales: {
      en: {
        cardTitle: "Water, Sleep & Wellness Log",
        cardSummary: "8 gentle daily wellness habits across a clean 30-day circle grid.",
        badge: "Health & Sleep",
        metaTitle: "Free Water, Sleep & Wellness Habit Tracker Printable PDF",
        metaDescription:
          "Track hydration, sleep hours, daily steps, stretching, and self-care on a calm 30-day printable PDF wellness log. Customize habits and export A4 or Letter.",
        h1: "Monthly Water, Sleep & Wellness Tracker",
        subtitle:
          "A gentle, zero-guilt health tracker focused on the fundamentals: hydration, sleep consistency, sunlight, movement, and recovery.",
        sheetDefaultTitle: "Wellness & Self-Care Log",
        guideTitle: "Spot How Sleep & Hydration Drive Your Focus",
        guideParagraphs: [
          "Energy crashes rarely happen by accident. By tracking hydration, caffeine cutoffs, sleep duration, and outdoor steps side by side on a 30-day grid, patterns emerge immediately.",
          "With 8 spacious rows and Dusty Rose accents, this sheet feels calm and encouraging on your nightstand or bathroom mirror.",
        ],
        tips: [
          {
            title: "Keep It on Your Nightstand",
            body: "Check off your circles right before turning off the bedside lamp — it takes 15 seconds and keeps screen-free nights intact.",
          },
        ],
        faqs: [
          {
            question: "Can I add medication or supplement rows?",
            answer:
              "Yes, click any existing habit label to rename it or increase Habit Rows up to 14 lines.",
          },
        ],
      },
      zh: {
        cardTitle: "饮水睡眠与身心健康追踪表",
        cardSummary: "温和烟粉配色 8 行健康核心习惯，关注睡眠、饮水与拉伸恢复。",
        badge: "健康睡眠",
        metaTitle: "免费每日饮水、睡眠与身心健康打卡表可打印 PDF",
        metaDescription:
          "专为改善睡眠、记录饮水、步数与肩颈拉伸打造的 30 天健康追踪表 PDF，烟粉玫瑰低饱和配色，适合放在床头柜睡前 15 秒无屏幕打卡。",
        h1: "月度饮水、睡眠与身心健康追踪表",
        subtitle:
          "精简聚焦 8 项影响精力最深的基础健康习惯：充足饮水、早睡时长、户外阳光、步数与肩颈拉伸，温柔照顾好身体。",
        sheetDefaultTitle: "身心健康追踪日志",
        guideTitle: "精力波动从来不是意外，把关键生理指标放在同一张表上",
        guideParagraphs: [
          "很多时候工作效率下降不是因为不够努力，而是前一天没睡够、下午喝了太晚的咖啡，或者连续坐了一天没喝水。把这 8 项指标并排打卡 30 天，你很快就能看清影响自己状态的规律。",
          "默认采用柔和的烟粉玫瑰色调与 8 行宽敞行距，非常推荐放在床头柜上，睡前花 15 秒涂满圆圈再安心入睡。",
        ],
        tips: [
          {
            title: "放在床头替代睡前刷手机",
            body: "睡前最后一件小事就是拿起笔给今天的饮水和拉伸涂色，把好习惯收在睡前仪式里。",
          },
        ],
        faqs: [
          {
            question: "可以把其中几行改成记录吃药、护肤或生理期症状吗？",
            answer:
              "完全可以！直接点击任意一行的文字即可替换名称，也可以增加行数记录更多健康维度。",
          },
        ],
      },
    },
  },

  {
    slug: "kids-morning-bedtime-routine",
    engine: "habit-tracker",
    defaultPaper: "letter",
    defaultTheme: "terracotta",
    defaultFont: "sans",
    habitDefaults: {
      layoutMode: "weekly",
      habitCount: 8,
      checkShape: "star",
      showStreakGoal: true,
      showReflection: true,
      presetHabits: {
        en: [
          "Make bed & tidy pajamas",
          "Brush teeth (Morning)",
          "Get dressed & pack backpack",
          "Eat healthy breakfast",
          "Homework / 15-min reading",
          "Put away toys before dinner",
          "Take bath & brush teeth (Night)",
          "In bed & lights out on time",
        ],
        zh: [
          "起床自己叠好被子",
          "早上认真刷牙洗脸",
          "自己穿好衣服并整理书包",
          "专心吃完营养早餐",
          "放学先写作业 / 阅读 15 分钟",
          "晚饭前把玩具送回原位",
          "洗澡并认真刷牙（睡前）",
          "按时躺床上关灯睡觉",
        ],
      },
    },
    relatedSlugs: [
      "weekly-routine-chore-chart",
      "30-day-habit-grid",
      "water-sleep-wellness-log",
      "reading-learning-streak",
    ],
    locales: {
      en: {
        cardTitle: "Kids Morning & Bedtime Star Chart",
        cardSummary: "Weekly Mon–Sun star-shaped reward chart for kids' daily routines.",
        badge: "Kids · Star Chart",
        metaTitle: "Free Kids Morning & Bedtime Routine Star Chart Printable PDF",
        metaDescription:
          "Encourage kids' independence with a clean Mon–Sun star reward chart printable PDF. Customize morning & bedtime steps, star shapes, and weekly reward box.",
        h1: "Kids Morning & Bedtime Routine Star Chart",
        subtitle:
          "Turn daily nagging into visual ownership — kids earn a star to color in for each morning and bedtime step, working toward a clear weekend reward.",
        sheetDefaultTitle: "My Weekly Star Routine",
        guideTitle: "Visual Star Charts Build Kid Independence Without Nagging",
        guideParagraphs: [
          "Young kids struggle to remember multi-step sequences like 'brush teeth, pack bag, put on shoes' purely from verbal reminders. A crisp visual checklist with big stars lets them check off steps themselves.",
          "Write the weekend reward right in the bottom Weekly Focus / Reflection box (e.g., '30 stars = Friday pizza & park trip') so expectations stay positive and clear.",
        ],
        tips: [
          {
            title: "Use Stickers or Colored Markers",
            body: "The Star shape outlines are sized cleanly for kids to color in with crayons or cover with physical foil star stickers.",
          },
          {
            title: "Keep It at Eye Level",
            body: "Tape the printed chart on the bathroom mirror or bedroom door at your child's eye height.",
          },
        ],
        faqs: [
          {
            question: "Can I edit the steps for younger toddlers vs older kids?",
            answer:
              "Yes! Click any habit row to simplify wording or lower the row count to 6 items for toddlers.",
          },
        ],
      },
      zh: {
        cardTitle: "儿童早晚作息星星激励表",
        cardSummary: "周一至周日星星打卡图形，培养孩子独立自主的早晚好习惯。",
        badge: "儿童星星表",
        metaTitle: "免费儿童早晚作息与习惯星星打卡奖励表可打印 PDF",
        metaDescription:
          "告别催促唠叨！免费定制儿童早晚好习惯星星打卡表 PDF，内置周一至周日大号星星涂色框与周末奖励目标栏，支持中文自由编辑步骤。",
        h1: "儿童早晚作息星星激励打卡表",
        subtitle:
          "把家长的反复催促变成孩子主动抢着「集星星」的游戏：早上叠被刷牙、晚上收玩具早睡，集满星星兑换周末小奖励。",
        sheetDefaultTitle: "我的每周星星计划",
        guideTitle: "用看得见的「星星进度条」代替反复催促",
        guideParagraphs: [
          "小朋友很难一口气记住“先刷牙、再穿衣、别忘拿水壶”这一连串抽象口头指令。把步骤按顺序列在图表上，每完成一项亲手给大星星涂上颜色或贴上小红星，能极大提升孩子的掌控感。",
          "建议周末奖励在底部「周期复盘/本周目标」栏写清楚，比如“集齐 35 颗星星，周六去公园野餐/选一本新绘本”。",
        ],
        tips: [
          {
            title: "搭配彩色水笔或物理贴纸",
            body: "星星轮廓专门留出了适中尺寸，既适合小朋友拿彩笔涂满，也可以直接往上贴小星星贴纸。",
          },
          {
            title: "贴在孩子视线平齐的位置",
            body: "贴在卫生间镜子旁或儿童房门后，高度以孩子抬眼就能看到为宜。",
          },
        ],
        faqs: [
          {
            question: "低龄宝宝识字不多怎么办？",
            answer:
              "可以把右侧步骤精简到 6 行（左侧调节「习惯行数」），用更短的词语如“刷牙”、“收玩具”，或者配合简单图标贴纸使用。",
          },
        ],
      },
    },
  },

  {
    slug: "reading-learning-streak",
    engine: "habit-tracker",
    defaultPaper: "a4",
    defaultTheme: "sage",
    defaultFont: "serif",
    habitDefaults: {
      layoutMode: "30-day",
      habitCount: 7,
      checkShape: "circle",
      showStreakGoal: true,
      showReflection: true,
      presetHabits: {
        en: [
          "Read 20+ pages of non-fiction",
          "Read 15 mins fiction before sleep",
          "Write 3 key takeaways / highlights",
          "Language practice (15 mins)",
          "Listen to educational podcast",
          "Review spaced-repetition cards",
          "Zero doomscrolling in morning",
        ],
        zh: [
          "深度阅读专业/社科书籍 20 页",
          "睡前轻松文学阅读 15 分钟",
          "写下 3 条今日阅读摘录或思考",
          "外语听力 / 单词巩固 15 分钟",
          "通勤时间收听优质播客课程",
          "复习 Anki / 笔记闪卡",
          "早间起床不刷无意义信息流",
        ],
      },
      presetGoals: ["25", "28", "20", "25", "20", "24", "26"],
    },
    relatedSlugs: [
      "30-day-habit-grid",
      "100-day-goal-challenge",
      "student-study-schedule",
      "minimalist-aesthetic-daily",
    ],
    locales: {
      en: {
        cardTitle: "Reading & Learning Streak Log",
        cardSummary: "Editorial serif 30-day tracker for reading pages, languages & notes.",
        badge: "Reading & Growth",
        metaTitle: "Free 30-Day Reading & Learning Streak Tracker Printable PDF",
        metaDescription:
          "Stay consistent with daily reading, language study, and book notes using our editorial 30-day printable PDF tracker with monthly reflection section.",
        h1: "30-Day Reading & Lifelong Learning Streak",
        subtitle:
          "Editorial serif styling crafted for book lovers, language learners, and quiet evening study sessions — track daily streaks and summarize your top takeaways.",
        sheetDefaultTitle: "Reading & Learning Log",
        guideTitle: "Compound 20 Pages a Day Into 15+ Books a Year",
        guideParagraphs: [
          "Reading consistently rarely fails because books are boring — it fails because phones are frictionless. Keeping a physical Reading Streak sheet tucked inside your book or resting on your desk turns reading into a visible daily appointment.",
          "Use the bottom Monthly Reflection boxes to log the book titles you finished this month and your single most memorable quote.",
        ],
        tips: [
          {
            title: "Fold as a Bookmark",
            body: "Print at 50% scale (2-up) or fold an A4 sheet neatly in half to keep your reading tracker right inside your current book.",
          },
        ],
        faqs: [
          {
            question: "Can I track specific book titles in the habit rows?",
            answer:
              "Yes! Click any row to replace generic reading habits with your current book title, language course, or online certification.",
          },
        ],
      },
      zh: {
        cardTitle: "30 天阅读与学习成长打卡表",
        cardSummary: "书刊衬线体优雅排版，记录每日阅读、外语学习与金句摘录。",
        badge: "阅读学习",
        metaTitle: "免费 30 天阅读与终身学习打卡表可打印 PDF",
        metaDescription:
          "专为爱书人与终身学习者打造的 30 天阅读打卡表 PDF：书刊衬线质感、鼠尾草绿低耗墨配色，支持记录读完书目与月度阅读感悟。",
        h1: "30 天阅读与终身学习成长打卡表",
        subtitle:
          "每天只需 20 页阅读与 15 分钟外语输入，配合底部月度书目与摘录区，把碎片化阅读沉淀为持续复利。",
        sheetDefaultTitle: "阅读与学习打卡册",
        guideTitle: "每天 20 页，一年不知不觉读完 15 本好书",
        guideParagraphs: [
          "大多数人读不下去书，并不是因为不爱看，而是下班后随手拿起手机就再也没放下。把这张鼠尾草绿的阅读打卡表夹在正在读的书里或压在台灯下，每天读完顺手涂满圆圈，能稳稳护住阅读心流。",
          "底部的「本月高光」区域非常适合顺手记下本月读完的书名，以及最触动你的一句书摘。",
        ],
        tips: [
          {
            title: "直接对折当书签用",
            body: "A4 打印对折后正好能夹进厚实的精装书里，每次翻开书本顺手完成当天打卡。",
          },
        ],
        faqs: [
          {
            question: "可以把每一行直接改成我正在读的具体书名或课程名吗？",
            answer:
              "可以！点击左侧任意一行文字即可改写成具体书名、播客或考证课程名称。",
          },
        ],
      },
    },
  },
];

export function getAllTemplates(): TemplateDefinition[] {
  return TEMPLATE_REGISTRY;
}

export function getTemplatesByCategory(category: EngineType): TemplateDefinition[] {
  return TEMPLATE_REGISTRY.filter((item) => item.engine === category);
}

export function getTemplateBySlug(
  category: string,
  slug: string
): TemplateDefinition | undefined {
  return TEMPLATE_REGISTRY.find(
    (item) => item.engine === category && item.slug === slug
  );
}

export function getTemplateBySlugOnly(slug: string): TemplateDefinition | undefined {
  return TEMPLATE_REGISTRY.find((item) => item.slug === slug);
}

export function getRelatedTemplates(template: TemplateDefinition): TemplateDefinition[] {
  const mapped = template.relatedSlugs
    .map((slug) => getTemplateBySlugOnly(slug))
    .filter((t): t is TemplateDefinition => Boolean(t));

  if (mapped.length >= 4) return mapped.slice(0, 4);

  const fallback = TEMPLATE_REGISTRY.filter(
    (t) => t.slug !== template.slug && !mapped.some((m) => m.slug === t.slug)
  );
  return [...mapped, ...fallback].slice(0, 4);
}
