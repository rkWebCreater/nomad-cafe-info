export type CompanyLang = 'ja' | 'en' | 'zh'

export const COMPANY_LANG_OPTIONS: { code: CompanyLang; label: string; langAttr: string }[] = [
  { code: 'ja', label: 'JP', langAttr: 'ja' },
  { code: 'en', label: 'EN', langAttr: 'en' },
  { code: 'zh', label: '中文', langAttr: 'zh-Hans' },
]

export const COMPANY_TRANSLATIONS = {
  ja: {
    htmlLang: 'ja',
    title: '運営会社 | M×D Marketing & Design',
    description: 'マーケティングとデザインを掛け合わせ、ビジネスの成長を支援するWebマーケティング会社。',
    langNavLabel: '言語切り替え',
    heroCatch: [
      { before: '次なる', big: '一手', after: 'を', isLead: false },
      { before: '', big: '先', after: 'に打て', isLead: true },
    ],
    problem: {
      heading: '集客、足りていますか？',
      points: [
        'サイトへのアクセスが伸びない…',
        '問い合わせにつながらない…',
        '自社の魅力が十分に伝わらない…',
      ],
      leadLine1: 'その悩み、',
      leadBefore: '私たちにご',
      leadStrong: '相談',
      leadAfter: 'ください。',
    },
    about: {
      heading: 'つくるだけで終わらない',
      p1: '私たちはマーケティングとデザインを掛け合わせ、ビジネスの成長を支援するWebマーケティング会社です。',
      p2: '美しさだけでなく、その先にあるユーザーに選ばれることを考えたWeb制作を提供します。',
    },
    ways: {
      headingParts: { num: '3', mid: 'つのア', accent: 'プロ', tail: 'ーチ' },
      items: [
        { num: '1', title: 'リサーチ', description: '市場・競合・ユーザーを分析', illustration: 'research' as const },
        { num: '2', title: '設計・実装', description: '戦略をWeb体験として形に', illustration: 'build' as const },
        { num: '3', title: '改善', description: '検証を重ねて課題解決', illustration: 'improve' as const },
      ],
    },
    service: {
      heading: '私たちにおまかせ',
      items: [
        { icon: 'web' as const, title: 'Webサイト・LP制作', description: '目的に合わせた、成果につながるサイトを制作。' },
        { icon: 'marketing' as const, title: 'マーケティング', description: 'ターゲットに届く戦略設計から集客施策まで支援。' },
        { icon: 'dev' as const, title: '設計・実装', description: 'デザイン性を活かし、快適な動作と品質を実現。' },
        { icon: 'analytics' as const, title: '分析・改善', description: 'データから課題を抽出し、成果につなげる改善を実施。' },
      ],
    },
    cta: {
      top: '次の',
      keyword: '一手',
      particle: 'を',
      bottom: 'ここから',
      button: 'お問い合わせ',
    },
    footer: {
      back: 'Nomad Cafe Infoへ戻る',
    },
    dialog: {
      title: 'お問い合わせ',
      closeLabel: '閉じる',
      completeLine1: 'お問い合わせありがとうございます。',
      completeLine2: '担当者より折り返しご連絡いたします。',
      completeNote: '※こちらは架空の運営会社サイトのため、実際の送信は行われません。',
      closeButton: '閉じる',
      demoNote: '※架空の運営会社デモフォームです。',
      requiredBadge: '必須',
      optionalBadge: '任意',
      nameLabel: '名前',
      emailLabel: 'メールアドレス',
      emailError: '「@example.com」「@example.jp」などの正しいメールアドレス形式で入力してください。',
      phoneLabel: '電話',
      countryLabel: '国',
      messageLabel: 'お問い合わせ内容',
      submitButton: '送信する',
    },
  },
  en: {
    htmlLang: 'en',
    title: 'Company | M×D Marketing & Design',
    description: 'A web marketing company combining marketing and design to accelerate business growth.',
    langNavLabel: 'Language selector',
    heroCatch: [
      { before: 'Make', big: '', after: '', isLead: false },
      { before: '', big: 'The Next Move', after: '', isLead: false },
      { before: '', big: 'FIRST', after: '', isLead: true },
    ],
    problem: {
      heading: 'Are you attracting enough customers?',
      points: [
        'Website traffic isn’t growing…',
        'Visits aren’t turning into inquiries…',
        'Our strengths aren’t coming across…',
      ],
      leadLine1: 'Let us',
      leadBefore: 'help you ',
      leadStrong: 'solve',
      leadAfter: ' these challenges.',
    },
    about: {
      heading: 'Beyond just building websites',
      p1: 'We are a web marketing company that combines marketing and design to drive sustainable business growth.',
      p2: 'Beyond visual appeal, we craft web experiences designed to be chosen by your users.',
    },
    ways: {
      headingParts: { num: '3', mid: ' ', accent: 'Pro', tail: ' Approaches' },
      items: [
        { num: '1', title: 'Research', description: 'Analyze market, competitors & users', illustration: 'research' as const },
        { num: '2', title: 'Design & Build', description: 'Turn strategy into web experiences', illustration: 'build' as const },
        { num: '3', title: 'Improve', description: 'Measure results & iterate continuously', illustration: 'improve' as const },
      ],
    },
    service: {
      heading: 'Leave it to us',
      items: [
        { icon: 'web' as const, title: 'Web & LP Design', description: 'Purpose-built websites and landing pages that convert.' },
        { icon: 'marketing' as const, title: 'Marketing', description: 'From audience strategy to full-funnel acquisition.' },
        { icon: 'dev' as const, title: 'Engineering', description: 'Fast, reliable implementation faithful to the design.' },
        { icon: 'analytics' as const, title: 'Analytics & CRO', description: 'Data-driven insights and continuous optimization.' },
      ],
    },
    cta: {
      top: 'Your Next',
      keyword: 'Move',
      particle: '',
      bottom: 'STARTS HERE',
      button: 'Contact Us',
    },
    footer: {
      back: 'Back to Nomad Cafe Info',
    },
    dialog: {
      title: 'Contact Us',
      closeLabel: 'Close',
      completeLine1: 'Thank you for your inquiry.',
      completeLine2: 'Our team will get back to you shortly.',
      completeNote: '* This is a fictional company demo site; no data is actually sent.',
      closeButton: 'Close',
      demoNote: '* Demo form for a fictional operating company.',
      requiredBadge: 'Required',
      optionalBadge: 'Optional',
      nameLabel: 'Name',
      emailLabel: 'Email',
      emailError: 'Please enter a valid email address with a domain (e.g., name@example.com).',
      phoneLabel: 'Phone',
      countryLabel: 'Country',
      messageLabel: 'Message',
      submitButton: 'Send Message',
    },
  },
  zh: {
    htmlLang: 'zh-Hans',
    title: '运营公司 | M×D Marketing & Design',
    description: '将市场营销与设计相结合，助力企业实现业务增长的网络营销公司。',
    langNavLabel: '语言切换',
    heroCatch: [
      { before: '先人一步', big: '落下', after: '', isLead: false },
      { before: '', big: '先手', after: '', isLead: true },
    ],
    problem: {
      heading: '您的获客量足够吗？',
      points: [
        '网站访问量难以提升…',
        '难以转化为实际咨询…',
        '无法充分传达自身优势…',
      ],
      leadLine1: '这些烦恼，',
      leadBefore: '请放心',
      leadStrong: '交给我们',
      leadAfter: '。',
    },
    about: {
      heading: '不止于制作网站',
      p1: '我们是一家将市场营销与设计相结合，助力企业实现持续增长的网络营销公司。',
      p2: '不仅追求视觉美感，更注重打造能够赢得用户青睐的优质网站体验。',
    },
    ways: {
      headingParts: { num: '3', mid: '大', accent: '专业', tail: '方法' },
      items: [
        { num: '1', title: '调研分析', description: '深入分析市场、竞品与目标用户', illustration: 'research' as const },
        { num: '2', title: '设计与开发', description: '将营销战略转化为网页体验', illustration: 'build' as const },
        { num: '3', title: '持续优化', description: '数据监测与持续迭代改进', illustration: 'improve' as const },
      ],
    },
    service: {
      heading: '放心交给我们',
      items: [
        { icon: 'web' as const, title: '网站与落地页制作', description: '围绕业务目标，打造高转化的品牌网站。' },
        { icon: 'marketing' as const, title: '市场营销', description: '从精准策略规划到多渠道获客全面支持。' },
        { icon: 'dev' as const, title: '设计与开发', description: '兼顾视觉表现力与流畅稳定的使用体验。' },
        { icon: 'analytics' as const, title: '数据分析与优化', description: '通过数据发现问题，持续提升转化效果。' },
      ],
    },
    cta: {
      top: '您的下一步',
      keyword: '先手',
      particle: '',
      bottom: '从这里开始',
      button: '联系我们',
    },
    footer: {
      back: '返回 Nomad Cafe Info',
    },
    dialog: {
      title: '联系我们',
      closeLabel: '关闭',
      completeLine1: '感谢您的咨询。',
      completeLine2: '我们的负责人将尽快与您联系。',
      completeNote: '※本页面为虚构运营公司展示页，不会实际发送信息。',
      closeButton: '关闭',
      demoNote: '※虚构运营公司演示表单。',
      requiredBadge: '必填',
      optionalBadge: '选填',
      nameLabel: '姓名',
      emailLabel: '电子邮箱',
      emailError: '请输入包含有效域名的电子邮箱地址（例如：name@example.com）。',
      phoneLabel: '电话',
      countryLabel: '国家 / 地区',
      messageLabel: '咨询内容',
      submitButton: '提交咨询',
    },
  },
} as const

export type CompanyTranslation = (typeof COMPANY_TRANSLATIONS)[CompanyLang]
