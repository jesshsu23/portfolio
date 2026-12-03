export type Lang = 'en' | 'zh'

export const langNames: Record<Lang, string> = { en: 'English', zh: '中文' }

// Plain text, or a phrase set apart for emphasis.
type Segment = string | { em: string }

// A heading split into its plain lead and the word set in the italic serif.
type Heading = [lead: string, accent: string]

type Strength = { title: string; body: string }

type Work = {
  id: string
  href?: string
  name: string
  period: string
  summary: string
  tags: string[]
}

// Skills each case study demonstrates; English in both languages.
const workTags = {
  vulcan: ['Design Systems', 'Complex Workflows', 'Role-Based Navigation'],
  lazyotter: ['Zero to One', 'Product Discovery', 'Brand Identity'],
  cymetrics: ['Customer Interviews', 'Dashboard Design', 'Usability Testing'],
}

type Quote = { quote: string; name: string; title: string; photo?: string }

type Content = {
  nav: { work: string; about: string; resume: string }
  langLabel: string
  hero: {
    greeting: Heading
    experience: string
    role: string
    tagline: Segment[]
  }
  about: {
    heading: Heading
    body: string
    more: string
  }
  works: {
    heading: Heading
    imageAlt: string
    open: string
    back: string
    status: string
    items: Work[]
  }
  ai: {
    heading: Heading
    items: Strength[]
  }
  different: {
    heading: Heading
    items: Strength[]
  }
  record: {
    heading: Heading
    items: Quote[]
  }
  close: {
    heading: Heading
    body: string
    pending: string
  }
}

export const content: Record<Lang, Content> = {
  en: {
    nav: { work: 'Work', about: 'About', resume: 'Resume' },
    langLabel: 'Language',
    hero: {
      greeting: ['Hello, I’m ', 'Jess Hsu'],
      experience: '8 yrs experience',
      role: 'Sr. Product Designer',
      tagline: [
        'I break down ',
        { em: 'complex situations' },
        ' and turn them into ',
        { em: 'design people can actually use.' },
      ],
    },
    about: {
      heading: ['About ', 'me'],
      body: 'Senior Product Designer with eight years of experience. My recent work sits in domains most people find opaque: safety and compliance for generative AI, crypto yield, and security testing. I learn the system first, then design the version a person can operate.',
      more: 'More about me',
    },
    works: {
      heading: ['Selected ', 'Works'],
      imageAlt: 'product interface on laptop and phone',
      open: 'See More',
      back: 'Back to work',
      status: 'Case study in preparation',
      items: [
        { id: 'vulcan', href: '#/work/vulcan', name: 'Vulcan', period: '2025-Present', summary: 'Built a cross-product design system for an enterprise GenAI security platform, and designed multi-step setup flows and role-based navigation.', tags: workTags.vulcan },
        { id: 'lazyotter', href: '#/work/lazyotter', name: 'LazyOtter', period: '2022-2024', summary: 'Defined the first target audience and MVP scope for a DeFi yield aggregator, and designed the platform’s end-to-end experience.', tags: workTags.lazyotter },
        { id: 'cymetrics', href: '#/work/cymetrics', name: 'Cymetrics', period: '2021-2022', summary: 'Restructured a security testing SaaS dashboard after on-site customer interviews, and improved its workflows through testing.', tags: workTags.cymetrics },
      ],
    },
    ai: {
      heading: ['Designing ', 'with AI'],
      items: [
        {
          title: 'AI Research',
          body: 'I use Gemini and GPT to find and pull together market and competitor material, then Claude to organise interviews and long documents, so I get from raw material to insight sooner.',
        },
        {
          title: 'AI Prototyping',
          body: 'I use Claude Code to turn designs into high-fidelity interactive prototypes, with skills such as Impeccable and Anatomy to check interface quality and draw isometric figures, so usability tests get more realistic feedback.',
        },
        {
          title: 'AI Ideation',
          body: 'I put the same problem to GPT, Claude and Gemini along with the business goal and project context, have them weigh up the options, and use the answers to find what I missed.',
        },
      ],
    },
    different: {
      heading: ['What makes me ', 'different'],
      items: [
        {
          title: 'I get fluent in hard domains',
          body: 'Security testing, AI compliance, DeFi yield. I learn the vocabulary and the constraints until I can design from the system up, not from screenshots of competitors.',
        },
        {
          title: 'Complexity in, decisions out',
          body: 'I map everything the system can do, then cut it down to the few decisions a user actually has to make, in the order they have to make them.',
        },
        {
          title: 'Usable for the expert and the newcomer',
          body: 'The same screen has to hold up for a specialist on their hundredth session and someone on their first. I design for both without dumbing anything down.',
        },
      ],
    },
    record: {
      heading: ['Working ', 'With Me'],
      items: [
        { name: 'Eric Fang', title: 'General Manager @ Cymetrics', photo: 'people/eric.jpg', quote: 'Thank you, Jess, for helping us deliver a product that both our customers and our team find good-looking and easy to use.' },
        { name: 'Rex Zhang', title: 'Product Owner @ OneSavie', photo: 'people/rex.jpg', quote: 'Jess is an incredible product designer with great growth potential into taking up a bigger role. She is swift in execution and demonstrates critical thinking in exchanging thoughts with teammates.' },
        { name: 'Daky Wang', title: 'Product Development Lead @ OneSavie', photo: 'people/daky.jpg', quote: 'Jess checks technical constraints with us before she starts designing. Her specs are clear and cover every state, so engineers rarely need to come back with questions. She moves fast without letting quality slip, and she is one of the easiest designers I have worked with.' },
        { name: 'Steve Chou', title: 'Designer @ Vulcan', photo: 'people/steve.jpg', quote: 'Jess has a consistent eye for design, and she readily steps in and takes on extra responsibility when the team needs it.' },
      ],
    },
    close: {
      heading: ['Let’s ', 'talk.'],
      body: 'Hiring for a senior product role at a remote-first team? I’d like to hear about it.',
      pending: 'Contact details pending',
    },
  },
  zh: {
    nav: { work: 'Work', about: 'About', resume: 'Resume' },
    langLabel: '語言',
    hero: {
      greeting: ['Hello, I’m ', 'Jess Hsu'],
      experience: '8 年經驗',
      role: 'Sr. Product Designer',
      tagline: ['擅長拆解', { em: '複雜情境' }, '，轉化為', { em: '易用的設計' }, '。'],
    },
    about: {
      heading: ['關於', '我'],
      body: '資深產品設計師，八年經驗。近期的作品都落在多數人覺得難以理解的領域：生成式 AI 的安全與合規、加密貨幣收益、資訊安全檢測。我先弄懂系統，再設計出人能操作的版本。',
      more: '瞭解更多',
    },
    works: {
      heading: ['Selected ', 'Works'],
      imageAlt: '產品介面展示',
      open: 'See More',
      back: 'Back to work',
      status: '案例整理中',
      items: [
        { id: 'vulcan', href: '#/work/vulcan', name: 'Vulcan', period: '2025-Present', summary: '為企業級 GenAI 安全平台建立跨產品設計系統，並設計多步驟設定流程與依角色調整的導覽。', tags: workTags.vulcan },
        { id: 'lazyotter', href: '#/work/lazyotter', name: 'LazyOtter', period: '2022-2024', summary: '為 DeFi 收益聚合器定出首批目標客群與 MVP 範圍，並設計平台的完整體驗流程。', tags: workTags.lazyotter },
        { id: 'cymetrics', href: '#/work/cymetrics', name: 'Cymetrics', period: '2021-2022', summary: '實地訪談企業客戶後，重整資安檢測 SaaS 的 Dashboard 資訊層級，並透過測試改善操作流程。', tags: workTags.cymetrics },
      ],
    },
    ai: {
      heading: ['Designing ', 'with AI'],
      items: [
        {
          title: 'AI Research',
          body: '用 Gemini 和 GPT 搜尋並彙整市場與競品資料，再用 Claude 整理訪談與長文件，縮短從資料到洞察的時間。',
        },
        {
          title: 'AI Prototyping',
          body: '用 Claude Code 把設計做成可互動的高擬真原型，搭配 Impeccable、Anatomy 等 skill 檢查介面品質、繪製等角插圖，讓易用性測試拿到更真實的回饋。',
        },
        {
          title: 'AI Ideation',
          body: '把同一個問題連同商業目標與專案情境交給 GPT、Claude、Gemini，請它們評估不同方案的優缺點，找出我沒想到的盲點。',
        },
      ],
    },
    different: {
      heading: ['我的', '不同之處'],
      items: [
        {
          title: '能快速吃透硬領域',
          body: '資安檢測、AI 合規、DeFi 收益。我會學到能掌握術語與限制，從系統本身出發設計，而不是參考競品截圖。',
        },
        {
          title: '複雜進來，決策出去',
          body: '我先把系統能做的事全部攤開，再刪減成使用者真正需要做的幾個決定，並排出它們的順序。',
        },
        {
          title: '專家與新手都好用',
          body: '同一個畫面，要讓第一百次使用的專家順手，也要讓第一次使用的人看懂。兩者兼顧，而不把內容簡化掉。',
        },
      ],
    },
    record: {
      heading: ['Working ', 'With Me'],
      items: [
        { name: 'Eric Fang', title: 'General Manager @ Cymetrics', photo: 'people/eric.jpg', quote: '感謝 Jess 協助我們完成了一個客戶與團隊都覺得好看、好用的產品。' },
        { name: 'Rex Zhang', title: 'Product Owner @ OneSavie', photo: 'people/rex.jpg', quote: 'Jess 是一位非常出色的產品設計師，也很有潛力承擔更大的角色。她執行迅速，和團隊成員交流想法時展現出批判性思考。' },
        { name: 'Daky Wang', title: 'Product Development Lead @ OneSavie', photo: 'people/daky.jpg', quote: 'Jess 會在動手設計前先來了解技術限制，交付的規格清楚、狀態完整，工程團隊幾乎不需要來回確認。她執行速度快，品質卻始終穩定，是我合作過最順暢的設計師之一。' },
        { name: 'Steve Chou', title: 'Designer @ Vulcan', photo: 'people/steve.jpg', quote: 'Jess 具備穩定的設計美感，也很願意在團隊需要時主動協助、承擔額外責任。' },
      ],
    },
    close: {
      heading: ['聊', '聊吧。'],
      body: '正在為遠端團隊招募資深產品設計師嗎？很想聽聽你們的故事。',
      pending: '聯絡方式待補',
    },
  },
}
