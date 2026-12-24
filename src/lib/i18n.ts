export type Locale = "en" | "zh";

export const LOCALES: readonly Locale[] = ["en", "zh"] as const;

export function isValidLocale(value: string): value is Locale {
  return value === "en" || value === "zh";
}

export const SITE_NAME = "PaperFlow";
export const STUDIO_NAME = "KintoCraft";
export const BRAND_FULL_NAME = `${SITE_NAME} by ${STUDIO_NAME}`;

export interface UIDictionary {
  brandTagline: string;
  nav: {
    home: string;
    dailyPlanners: string;
    habitTrackers: string;
    allTemplates: string;
    switchLang: string;
  };
  studio: {
    customizeTitle: string;
    paperSize: string;
    paperA4: string;
    paperLetter: string;
    themeColor: string;
    typography: string;
    fontSans: string;
    fontSerif: string;
    fontMono: string;
    timeInterval: string;
    interval15: string;
    interval30: string;
    interval60: string;
    startHour: string;
    endHour: string;
    timeFormat: string;
    format12h: string;
    format24h: string;
    modules: string;
    showPriorities: string;
    showTodos: string;
    showWellness: string;
    adhdMode: string;
    notesStyle: string;
    notesDot: string;
    notesLined: string;
    notesBlank: string;
    layoutMode: string;
    mode30Day: string;
    modeWeekly: string;
    mode75Hard: string;
    mode100Day: string;
    habitRows: string;
    checkShape: string;
    shapeCircle: string;
    shapeSquare: string;
    shapeStar: string;
    showGoalCol: string;
    showReflection: string;
    fillSamples: string;
    clearAllText: string;
    resetDefaults: string;
    downloadPdf: string;
    downloadingPdf: string;
    printSheet: string;
    tipBanner: string;
    mobileCustomize: string;
    closePanel: string;
    templateSwitcher: string;
  };
  paper: {
    dateLabel: string;
    datePlaceholder: string;
    focusLabel: string;
    focusPlaceholder: string;
    scheduleTitle: string;
    prioritiesTitle: string;
    priorityPlaceholder: string;
    todosTitle: string;
    todoPlaceholder: string;
    notesTitle: string;
    notesPlaceholder: string;
    hydrationLabel: string;
    moodLabel: string;
    rewardTitle: string;
    rewardPlaceholder: string;
    morningBlock: string;
    afternoonBlock: string;
    eveningBlock: string;
    slotPlaceholder: string;
    habitColumnLabel: string;
    habitPlaceholder: string;
    goalColumnLabel: string;
    monthPlaceholder: string;
    reflectionTitle: string;
    reflectionLeftLabel: string;
    reflectionRightLabel: string;
    reflectionPlaceholder: string;
    coreRulesTitle: string;
    rulePlaceholder: string;
    commitmentLabel: string;
    commitmentPlaceholder: string;
    dayPrefix: string;
    weekdaysShort: string[];
    weekdaysFull: string[];
    weekGoalLabel: string;
    weekGoalPlaceholder: string;
  };
  seo: {
    homeBreadcrumb: string;
    dailyCategoryTitle: string;
    dailyCategoryDesc: string;
    habitCategoryTitle: string;
    habitCategoryDesc: string;
    howToUseBadge: string;
    tipsTitle: string;
    printTipsTitle: string;
    printTipsItems: string[];
    faqTitle: string;
    relatedTitle: string;
    openTemplate: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    exploreAll: string;
    dailySectionTitle: string;
    dailySectionDesc: string;
    habitSectionTitle: string;
    habitSectionDesc: string;
    whyTitle: string;
    features: { title: string; desc: string }[];
  };
  footer: {
    description: string;
    dailyHeading: string;
    habitHeading: string;
    copyright: string;
  };
}

export const DICTIONARIES: Record<Locale, UIDictionary> = {
  en: {
    brandTagline: "Minimalist Printable Studio",
    nav: {
      home: "Studio",
      dailyPlanners: "Daily Planners",
      habitTrackers: "Habit Trackers",
      allTemplates: "Templates",
      switchLang: "中文",
    },
    studio: {
      customizeTitle: "Sheet Settings",
      paperSize: "Paper Size",
      paperA4: "A4 (210×297mm)",
      paperLetter: "Letter (8.5×11\")",
      themeColor: "Ink Palette",
      typography: "Typography",
      fontSans: "Clean Sans",
      fontSerif: "Editorial",
      fontMono: "Mono",
      timeInterval: "Time Granularity",
      interval15: "15 min",
      interval30: "30 min",
      interval60: "60 min",
      startHour: "Start",
      endHour: "End",
      timeFormat: "Clock Format",
      format12h: "12h AM/PM",
      format24h: "24h",
      modules: "Sheet Sections",
      showPriorities: "Top 3 Priorities",
      showTodos: "Action Checklist",
      showWellness: "Hydration & Mood",
      adhdMode: "ADHD Focus Zones",
      notesStyle: "Notes Grid Style",
      notesDot: "Dot Grid",
      notesLined: "Ruled",
      notesBlank: "Blank",
      layoutMode: "Tracker Layout",
      mode30Day: "30-Day",
      modeWeekly: "Weekly",
      mode75Hard: "75 Hard",
      mode100Day: "100-Day",
      habitRows: "Habit Rows",
      checkShape: "Check Mark Shape",
      shapeCircle: "Circle",
      shapeSquare: "Square",
      shapeStar: "Star",
      showGoalCol: "Target Goal Column",
      showReflection: "Reflection Footer",
      fillSamples: "Fill Examples",
      clearAllText: "Clear to Blank",
      resetDefaults: "Reset Layout",
      downloadPdf: "Download PDF",
      downloadingPdf: "Generating PDF...",
      printSheet: "Print",
      tipBanner:
        "Click any title, time slot, or habit row on the sheet to type before printing — leave blank for clean handwriting.",
      mobileCustomize: "Customize Sheet",
      closePanel: "Done",
      templateSwitcher: "Switch Template",
    },
    paper: {
      dateLabel: "DATE",
      datePlaceholder: "Mon, Dec 18",
      focusLabel: "INTENTION",
      focusPlaceholder: "One sentence focus for today...",
      scheduleTitle: "TIME BLOCKS",
      prioritiesTitle: "TOP 3 PRIORITIES",
      priorityPlaceholder: "Priority task...",
      todosTitle: "ACTION CHECKLIST",
      todoPlaceholder: "Next small step...",
      notesTitle: "NOTES & BRAIN DUMP",
      notesPlaceholder: "Capture thoughts, links, or quick sketches...",
      hydrationLabel: "WATER",
      moodLabel: "ENERGY",
      rewardTitle: "TODAY'S WIN / REWARD",
      rewardPlaceholder: "Small reward when done...",
      morningBlock: "MORNING",
      afternoonBlock: "AFTERNOON",
      eveningBlock: "EVENING",
      slotPlaceholder: "Schedule block...",
      habitColumnLabel: "HABIT / ROUTINE",
      habitPlaceholder: "Habit name...",
      goalColumnLabel: "GOAL",
      monthPlaceholder: "Month / Period...",
      reflectionTitle: "REFLECTION & NOTES",
      reflectionLeftLabel: "BIGGEST WINS",
      reflectionRightLabel: "NEXT ADJUSTMENT",
      reflectionPlaceholder: "Write notes here...",
      coreRulesTitle: "DAILY NON-NEGOTIABLES",
      rulePlaceholder: "Daily core rule...",
      commitmentLabel: "100-DAY COMMITMENT",
      commitmentPlaceholder: "What I am building over the next 100 days...",
      dayPrefix: "Day",
      weekdaysShort: ["M", "T", "W", "T", "F", "S", "S"],
      weekdaysFull: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      weekGoalLabel: "WEEKLY FOCUS",
      weekGoalPlaceholder: "Weekly intention or family reward...",
    },
    seo: {
      homeBreadcrumb: "Home",
      dailyCategoryTitle: "Daily Time-Block Planners",
      dailyCategoryDesc:
        "Precision-crafted daily schedule PDFs for 15-minute time blocking, ADHD focus, deep work, and study routines. Customize freely and export crisp A4 or US Letter sheets with zero sign-up.",
      habitCategoryTitle: "Printable Habit Trackers & Challenges",
      habitCategoryDesc:
        "Minimalist 30-day habit matrices, 75 Hard checklists, 100-day milestone grids, and family weekly routine charts designed for effortless printing and iPad GoodNotes annotation.",
      howToUseBadge: "Print & Digital Guide",
      tipsTitle: "How to Get the Most Out of This Template",
      printTipsTitle: "Printing & iPad GoodNotes Setup",
      printTipsItems: [
        "Set your printer scale to 100% (Actual Size) and match A4 or US Letter in Sheet Settings.",
        "For low-ink home printing, choose Charcoal or Sage palette for crisp 0.5pt lines.",
        "Using GoodNotes or Notability? Click Download PDF and share directly to your tablet.",
      ],
      faqTitle: "Frequently Asked Questions",
      relatedTitle: "Related Printable Templates",
      openTemplate: "Customize Template",
    },
    home: {
      heroEyebrow: "FREE · NO SIGN-UP · INSTANT VECTOR PDF",
      heroTitle: "Crafted Printable Planners & Habit Trackers",
      heroSubtitle:
        "Adjust time intervals, paper size (A4 / US Letter), ink-friendly palettes, and optionally prefill text directly on the sheet before printing or importing to iPad.",
      exploreAll: "Browse All 14 Templates",
      dailySectionTitle: "Daily Time-Block Planners",
      dailySectionDesc: "From 15-minute precision timeboxes to ADHD-friendly visual focus sheets.",
      habitSectionTitle: "Habit Trackers & Milestone Grids",
      habitSectionDesc: "30-day grids, 75 Hard rules, 100-day challenges, and weekly family charts.",
      whyTitle: "Designed Like Fine Stationery",
      features: [
        {
          title: "100% Client-Side & Private",
          desc: "No account, no watermark, and your prefilled notes never leave your browser.",
        },
        {
          title: "True A4 & US Letter Geometry",
          desc: "Mathematically fitted single-page layouts that never spill onto a messy second page.",
        },
        {
          title: "Click-to-Type or Print Blank",
          desc: "Type recurring routines directly onto the page, or clear everything for pure pen-and-paper.",
        },
      ],
    },
    footer: {
      description:
        "Minimalist, ink-friendly printable planners and habit trackers built for pen, paper, and digital tablets.",
      dailyHeading: "Daily Planners",
      habitHeading: "Habit Trackers",
      copyright: "PaperFlow by KintoCraft · Free Printable Productivity Tools",
    },
  },
  zh: {
    brandTagline: "极简纸品定制工作室",
    nav: {
      home: "在线工作台",
      dailyPlanners: "每日日程表",
      habitTrackers: "习惯打卡表",
      allTemplates: "全部模板",
      switchLang: "EN",
    },
    studio: {
      customizeTitle: "纸张与版式参数",
      paperSize: "纸张规格",
      paperA4: "A4 (210×297mm)",
      paperLetter: "美标 Letter",
      themeColor: "低耗墨配色",
      typography: "字体风格",
      fontSans: "现代无衬线",
      fontSerif: "书刊衬线",
      fontMono: "等宽极客",
      timeInterval: "时间颗粒度",
      interval15: "15 分钟",
      interval30: "30 分钟",
      interval60: "60 分钟",
      startHour: "起始",
      endHour: "结束",
      timeFormat: "时间制式",
      format12h: "12 小时制",
      format24h: "24 小时制",
      modules: "功能分区开关",
      showPriorities: "今日三件要事",
      showTodos: "右侧待办清单",
      showWellness: "饮水与精力栏",
      adhdMode: "ADHD 视觉时间盒",
      notesStyle: "笔记区底纹",
      notesDot: "点阵",
      notesLined: "横线",
      notesBlank: "留白",
      layoutMode: "打卡表版式",
      mode30Day: "30 天矩阵",
      modeWeekly: "每周作息",
      mode75Hard: "75 天挑战",
      mode100Day: "100 天百格",
      habitRows: "习惯行数",
      checkShape: "打卡框图形",
      shapeCircle: "圆圈",
      shapeSquare: "方框",
      shapeStar: "星星",
      showGoalCol: "目标天数统计列",
      showReflection: "底部复盘笔记区",
      fillSamples: "填入示例内容",
      clearAllText: "清空为空白纸",
      resetDefaults: "恢复默认版式",
      downloadPdf: "直接下载 PDF",
      downloadingPdf: "正在生成高清 PDF...",
      printSheet: "直接打印",
      tipBanner: "提示：可直接点击右侧纸张上的标题、时间行或习惯栏预填文字；留空则自动打印为纯净手写空白线。",
      mobileCustomize: "调节纸张参数",
      closePanel: "完成设置",
      templateSwitcher: "切换场景模板",
    },
    paper: {
      dateLabel: "日期",
      datePlaceholder: "2026年12月18日 周五",
      focusLabel: "今日主线",
      focusPlaceholder: "写下一句今天最重要的专注意图...",
      scheduleTitle: "时间块日程表",
      prioritiesTitle: "今日三件要事",
      priorityPlaceholder: "核心优先级任务...",
      todosTitle: "行动待办清单",
      todoPlaceholder: "可立刻执行的小步骤...",
      notesTitle: "随手记与灵感暂存",
      notesPlaceholder: "记录闪念、待查事项或复盘感悟...",
      hydrationLabel: "饮水",
      moodLabel: "精力",
      rewardTitle: "今日小确幸 / 完成奖励",
      rewardPlaceholder: "完成今日重点后给自己的正向激励...",
      morningBlock: "上午专注",
      afternoonBlock: "下午推进",
      eveningBlock: "晚间收尾",
      slotPlaceholder: "点击预填日程...",
      habitColumnLabel: "习惯 / 作息项目",
      habitPlaceholder: "输入习惯名称...",
      goalColumnLabel: "目标",
      monthPlaceholder: "月份 / 周期名称...",
      reflectionTitle: "周期复盘与记录",
      reflectionLeftLabel: "本月高光时刻",
      reflectionRightLabel: "下阶段微调方向",
      reflectionPlaceholder: "记录你的坚持感受与调整策略...",
      coreRulesTitle: "每日核心必做规则",
      rulePlaceholder: "输入每日铁律...",
      commitmentLabel: "百日行动宣言",
      commitmentPlaceholder: "写下未来 100 天你想专注打磨的一件事...",
      dayPrefix: "第",
      weekdaysShort: ["一", "二", "三", "四", "五", "六", "日"],
      weekdaysFull: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
      weekGoalLabel: "本周核心目标",
      weekGoalPlaceholder: "本周全家目标或打卡奖励...",
    },
    seo: {
      homeBreadcrumb: "首页",
      dailyCategoryTitle: "每日时间块日程表模板库",
      dailyCategoryDesc:
        "涵盖 15 分钟高密度时间块、30 分钟深度工作、ADHD 视觉专注、学生备考与极简无日期手账。免登录自定义，一键导出 A4 / 美标 Letter 高清 PDF。",
      habitCategoryTitle: "可打印习惯打卡与挑战表",
      habitCategoryDesc:
        "精选 30 天多习惯矩阵、75 Hard 自律挑战、100 天百格里程碑、儿童早晚星星打卡与每周家庭作息表，适合家用打印及 iPad GoodNotes 手写。",
      howToUseBadge: "打印与手写指南",
      tipsTitle: "模板设计逻辑与高效用法",
      printTipsTitle: "家用打印与 iPad 导入建议",
      printTipsItems: [
        "打印时建议勾选「实际大小 (100%)」，并在左侧面板确保纸张型号与打印机内纸张（A4 或 Letter）一致。",
        "为了节省墨盒并提升书写清晰度，推荐选择「极简炭黑」或「鼠尾草绿」低饱和度配色。",
        "在 iPad（GoodNotes / Notability）中使用时，点击「直接下载 PDF」即可生成单页高清文档直接导入。",
      ],
      faqTitle: "常见问题解答",
      relatedTitle: "更多相关可打印模板",
      openTemplate: "立即定制该模板",
    },
    home: {
      heroEyebrow: "免费 · 免登录 · 即点即印高清 PDF",
      heroTitle: "高颜值可打印日程表与习惯打卡生成器",
      heroSubtitle:
        "自由调节时间颗粒度、A4/Letter 纸张比例与柔和文具配色。支持直接点击纸张预填内容或保留纯净空白线手写，一键导出 PDF。",
      exploreAll: "浏览全部 14 个场景模板",
      dailySectionTitle: "每日时间块日程表",
      dailySectionDesc: "从 15 分钟精细时间盒到 ADHD 视觉降噪版式，精准匹配不同作息。",
      habitSectionTitle: "习惯打卡与阶段挑战表",
      habitSectionDesc: "30 天矩阵打卡、75 Hard 铁律、百日冲刺格与家庭每周清单。",
      whyTitle: "像挑选文具一样在线定制计划纸",
      features: [
        {
          title: "纯本地运行，隐私零上传",
          desc: "无需注册账号，无任何强制水印，你在纸张上填写的日程完全保留在本地浏览器。",
        },
        {
          title: "严格单页几何比例",
          desc: "按 96DPI 精确锁定 A4 与 US Letter 纵横比，告别网页直接打印溢出的尴尬分页。",
        },
        {
          title: "空白手写 & 预填双模式",
          desc: "既可一键清空打印为纯手工文具纸，也能先在网页端填好固定课程或日常习惯再导出。",
        },
      ],
    },
    footer: {
      description: "专注极致排版美学与实用交互的免费可打印计划表工作室，适配纸质打印与平板手写。",
      dailyHeading: "每日日程表",
      habitHeading: "习惯打卡表",
      copyright: "PaperFlow by KintoCraft · 免费可打印效率工具",
    },
  },
};
