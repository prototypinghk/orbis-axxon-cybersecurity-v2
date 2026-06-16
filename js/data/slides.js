/**
 * Bilingual slide content registry — verified facts only.
 */
const SLIDES = [
  {
    id: 0,
    type: "title",
    slogan: { en: "Stay Secure. Stay Ahead.", bg: "Stay Secure. Stay Ahead." },
    title: {
      en: { line1: "Intelligent Cyber Defense", line2: "Built for Axxon Bulgaria" },
      bg: { line1: "Интелигента киберзащита", line2: "създадена за Аксон България" },
    },
    intro: {
      en: "A unified platform blending compliance, AI SOC automation, threat intelligence, and continuous monitoring—from initial assessment to incident response.",
      bg: "Единна платформа, която обединява консултации, compliance, AI SOC автоматизация, threat intelligence и непрекъснат мониторинг — от първоначална оценка до реакция при инцидент.",
    },
    metrics: [
      { value: "2015", label: { en: "FOUNDED", bg: "ОСНОВАВАНЕ" } },
      { value: "67+", label: { en: "TEAM", bg: "ЕКИП" } },
      { value: "30+", label: { en: "CLIENTS", bg: "КЛИЕНТИ" } },
      { value: "2024", label: { en: "FORBES", bg: "FORBES" } },
    ],
  },
  {
    id: 1,
    type: "rich-cards",
    sectionLabel: { en: "ABOUT US", bg: "КОИ СМЕ НИЕ" },
    title: { en: "From Regional Player to Global IT Brand", bg: "От регионален играч до глобален ИТ бранд" },
    titleAccent: { en: "Global IT Brand", bg: "глобален ИТ бранд" },
    cards: [
      {
        icon: "◆",
        badge: { en: "Est. 2015", bg: "От 2015" },
        title: { en: "Burgas Roots, National Reach", bg: "Корени в Бургас, национален обхват" },
        body: {
          en: "ORBIS Digital Services was founded in 2015 in Burgas. Founder Hristo Kovachev focused full-time on the business from 2017; the company reached profitability in 2019.",
          bg: "ORBIS Digital Services е основана през 2015 г. в Бургас. Основателят Христо Ковачев се фокусира изцяло върху бизнеса от 2017 г.; компанията достига рентабилност през 2019 г.",
        },
        stat: "2015",
        statLabel: { en: "Founded", bg: "Основаване" },
      },
      {
        icon: "★",
        badge: { en: "Forbes Bulgaria", bg: "Forbes Bulgaria" },
        title: { en: "Featured in Forbes (2024)", bg: "Представени във Forbes (2024)" },
        body: {
          en: "Forbes Bulgaria profiled ORBIS in March 2024 — from a small regional company to a global player with clients in Europe and the United States.",
          bg: "Forbes Bulgaria представя ORBIS през март 2024 г. — от малка регионална компания до глобален играч с клиенти в Европа и САЩ.",
        },
        stat: "2024",
        statLabel: { en: "Forbes", bg: "Forbes" },
      },
      {
        icon: "▲",
        badge: { en: "Growing Team", bg: "Растящ екип" },
        title: { en: "67 Professionals, 30 Clients", bg: "67 професионалисти, 30 клиента" },
        body: {
          en: "As of early 2024: 67 employees across Burgas, Sofia, Plovdiv, and Varna. Stable portfolio of 30 clients.",
          bg: "Към началото на 2024 г.: 67 служители в Бургас, София, Пловдив и Варна. Стабилно портфолио от 30 клиента.",
        },
        stat: "67+",
        statLabel: { en: "Employees", bg: "Служители" },
      },
    ],
  },
  {
    id: 2,
    type: "portfolio-showcase",
    sectionLabel: { en: "TRUSTED BY", bg: "ДОВЕРИЕ ОТ" },
    title: { en: "Our Clients & References", bg: "Нашите клиенти и референции" },
    subtitle: {
      en: "Critical infrastructure, corporate leaders, and international enterprises — long-term partnerships with measurable results.",
      bg: "Критична инфраструктура, корпоративни лидери и международни компании — дългосрочни партньорства с измерими резултати.",
    },
    clients: [
      {
        icon: "💧",
        featured: true,
        name: { en: "Sofia Water (ViK)", bg: "ВиК София" },
        sector: { en: "Critical Infrastructure", bg: "Критична инфраструктура" },
        services: [
          { en: "Monitoring", bg: "Мониторинг" },
          { en: "Policies", bg: "Политики" },
          { en: "Training", bg: "Обучения" },
        ],
      },
      {
        icon: "✈",
        featured: true,
        name: { en: "Sofia Airport", bg: "Летище София" },
        sector: { en: "Public Sector", bg: "Публичен сектор" },
        services: [
          { en: "IT Support", bg: "IT поддръжка" },
          { en: "Security", bg: "Сигурност" },
        ],
      },
      {
        icon: "⚖",
        featured: false,
        name: { en: "Law Firm NUM", bg: "Адвокатско дружество НУМ" },
        sector: { en: "Legal & Professional", bg: "Правни услуги" },
        services: [
          { en: "Full Cybersecurity", bg: "Цялостна киберсигурност" },
          { en: "Backup & Compliance", bg: "Backup & Compliance" },
        ],
      },
      {
        icon: "🌐",
        featured: false,
        name: { en: "German & EU Clients", bg: "Немски и EU клиенти" },
        sector: { en: "International", bg: "Международни" },
        services: [
          { en: "Managed Security", bg: "Managed Security" },
          { en: "Consulting", bg: "Consulting" },
        ],
      },
    ],
  },
  {
    id: 3,
    type: "platform",
    sectionLabel: { en: "CAPABILITIES", bg: "ПРОДУКТ И ВЪЗМОЖНОСТИ" },
    title: { en: "The ORBIS Platform", bg: "Платформата на ORBIS" },
    cards: [
      {
        icon: "🛡️",
        title: { en: "Threat Detection & Response", bg: "Threat Detection & Response" },
        body: {
          en: "Catch threats in real time — before they execute. Behavioral analytics, automated response, and live threat intelligence.",
          bg: "Хващаме заплахите в реално време — преди да се изпълнят. Behavioral analytics, автоматизирана реакция и threat intelligence.",
        },
      },
      {
        icon: "⚙️",
        title: { en: "AI Security Operations", bg: "AI Security Operations" },
        body: {
          en: "ML-driven triage cuts alert noise by up to 80%. Your team focuses on what actually matters.",
          bg: "ML triage намалява шума от аларми с до 80%. Екипът ви се фокусира върху реалния риск.",
        },
      },
      {
        icon: "📊",
        title: { en: "SIEM & Compliance", bg: "SIEM & Compliance" },
        body: {
          en: "Every log, one dashboard. Real-time correlation, automated compliance reports, and forensic-ready audit trails.",
          bg: "Всеки log, един dashboard. Real-time correlation, автоматизирани compliance отчети и forensic audit trails.",
        },
      },
      {
        icon: "🌐",
        title: { en: "Network Security", bg: "Network Security" },
        body: {
          en: "Traffic analysis, intrusion detection, micro-segmentation, and DDoS protection — inside and out.",
          bg: "Traffic analysis, intrusion detection, micro-segmentation и DDoS protection — отвън и отвътре.",
        },
      },
      {
        icon: "🔑",
        title: { en: "Identity & Access", bg: "Identity & Access" },
        body: {
          en: "MFA, PAM, SSO, and adaptive access policies — no implicit trust, ever.",
          bg: "MFA, PAM, SSO и адаптивни политики за достъп — без implicit trust.",
        },
      },
      {
        icon: "🎓",
        title: { en: "Training & Awareness", bg: "Training & Awareness" },
        body: {
          en: "Phishing simulations, bite-sized modules, and incident drills that turn your people into your strongest layer.",
          bg: "Phishing simulations, кратки модули и incident drills — хората ви стават най-силният слой на защита.",
        },
      },
    ],
  },
  {
    id: 4,
    type: "value-prop",
    sectionLabel: { en: "TAILORED VALUE", bg: "ДОБАВЕНА СТОЙНОСТ" },
    title: { en: "Made for Axxon Bulgaria", bg: "Създадено за Аксон България" },
    left: {
      label: { en: "What We See", bg: "Какво виждаме при вас" },
      items: [
        {
          icon: "⚠",
          title: { en: "On-Prem Without a SOC", bg: "On-Prem без SOC" },
          body: {
            en: "Mixed local infrastructure, no dedicated cyber team, and ISO gaps that leave real holes.",
            bg: "Смесена локална инфраструктура, без специализиран cyber екип и ISO пропуски с реални дупки.",
          },
        },
        {
          icon: "🔌",
          title: { en: "Internal Threat Surface", bg: "Вътрешна заплаха" },
          body: {
            en: "USB devices, compromised endpoints, and lateral movement across a flat network.",
            bg: "USB устройства, компрометирани endpoints и lateral movement в flat мрежа.",
          },
        },
      ],
    },
    right: {
      label: { en: "What You Gain with ORBIS", bg: "Какво печелите с ORBIS" },
      items: [
        {
          icon: "✓",
          title: { en: "One Partner, Full Cycle", bg: "Един партньор, пълен цикъл" },
          body: {
            en: "Assessment → implementation → training → 24/7 monitoring. No vendor juggling.",
            bg: "Оценка → внедряване → обучение → 24/7 мониторинг. Без juggling на доставчици.",
          },
        },
        {
          icon: "✓",
          title: { en: "Real Protection, Not Just PDFs", bg: "Реална защита, не само PDF-и" },
          body: {
            en: "Practical roadmap, plain-language reports, and a platform your whole team can use.",
            bg: "Практичен roadmap, отчети на разбираем език и платформа, която целият екип може да ползва.",
          },
        },
        {
          icon: "✓",
          title: { en: "Continuous Improvement", bg: "Непрекъснато подобрение" },
          body: {
            en: "Detect → respond → recover → improve. A closed loop that gets stronger over time.",
            bg: "Detect → respond → recover → improve. Затворен цикъл, който става по-силен с времето.",
          },
        },
      ],
    },
  },
  {
    id: 5,
    type: "roadmap",
    sectionLabel: { en: "NEXT STEPS", bg: "СЛЕДВАЩИ СТЪПКИ" },
    title: { en: "The Roadmap", bg: "Стратегически план" },
    steps: [
      {
        number: "01",
        title: { en: "Branded Questionnaire", bg: "Брандиран въпросник" },
        body: {
          en: "We send a branded security questionnaire — available online and in print-ready format for your teams.",
          bg: "Изпращаме брандиран въпросник за сигурност — достъпен online и в print формат за вашите екипи.",
        },
        detail: {
          en: "Covers assets, processes, access controls, and current policies. Takes ~30 min to complete.",
          bg: "Обхваща активи, процеси, контрол на достъпа и текущи политики. Попълването отнема ~30 мин.",
        },
      },
      {
        number: "02",
        title: { en: "Kick-off & Assessment", bg: "Kick-off & Assessment" },
        body: {
          en: "Joint kick-off meeting on-site or remote, followed by a structured security assessment of your environment.",
          bg: "Съвместен kick-off на място (on-site) или отдалечено (remote), последван от структуриран security assessment.",
        },
        detail: {
          en: "Asset inventory, network mapping, stakeholder interviews, and gap analysis against your ISO framework.",
          bg: "Инвентаризация на активи, мрежова карта, интервюта с заинтересовани страни и gap analysis спрямо ISO рамката.",
        },
      },
      {
        number: "03",
        title: { en: "Risk Report & Proposal", bg: "Risk Report & Proposal" },
        body: {
          en: "Delivery of a detailed risk report and a tailored commercial proposal with clear priorities and timeline.",
          bg: "Предоставяне на детайлен risk report и tailored предложение с ясни приоритети и срокове.",
        },
        detail: {
          en: "Ranked risk findings, recommended controls, phased budget, and measurable KPIs for each phase.",
          bg: "Класирани рискове, препоръчани контроли, фазов бюджет и измерими KPI за всяка фаза.",
        },
      },
      {
        number: "04",
        title: { en: "Implementation Launch", bg: "Старт на имплементация" },
        body: {
          en: "Official project kickoff — policies, technical controls, training, and monitoring deployed per the agreed roadmap.",
          bg: "Официален старт на проекта — политики, технически контроли, обучения и мониторинг по заложения roadmap.",
        },
        detail: {
          en: "Dedicated ORBIS team assigned. Weekly status updates. First milestone review within 30 days.",
          bg: "Назначен dedicated ORBIS екип. Седмични status updates. Първи milestone review до 30 дни.",
        },
      },
    ],
  },
  {
    id: 6,
    type: "qa",
    sectionLabel: { en: "CONTACT", bg: "КОНТАКТ" },
    heading: {
      en: "Questions & Discussion",
      bg: "Въпроси и Дискусия",
    },
    sub: {
      en: "Thank you for your time. We look forward to building your resilient infrastructure together.",
      bg: "Благодарим Ви за отделеното време. Очакваме с нетърпение да изградим заедно Вашата сигурна инфраструктура.",
    },
    contacts: [
      { label: { en: "Email", bg: "Имейл" }, value: "contact@orbisds.com" },
      { label: { en: "Phone", bg: "Телефон" }, value: "+359 88 228 2266" },
      { label: { en: "Website", bg: "Уебсайт" }, value: "www.orbisds.com" },
    ],
  },
];

const BRAND = {
  watermark: "ORBIS",
  logo: "assets/orbis-logo.png",
};
