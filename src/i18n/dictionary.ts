export type Lang = "bg" | "en";

export const LANGS: Lang[] = ["bg", "en"];
export const DEFAULT_LANG: Lang = "bg";

type Dict = {
  nav: {
    preparedFor: string;
    languageAria: string;
  };
  title: {
    eyebrow: string;
    headline: string[];
    subtitle: string[];
    preparedFor: string;
    scroll: string;
  };
  who: {
    chapter: string;
    statement: string[];
    metrics: { value: string; label: string }[];
    capabilities: string[];
    infrastructure: string;
    map: {
      eyebrow: string;
      caption: string;
      locations: string[];
    };
    bottom: string[];
  };
  heard: {
    headline: string[];
    problemsColumn: string;
    toolsColumn: string;
    pairs: {
      problemTitle: string;
      problemText: string;
      solutionTitle: string;
      solutionText: string;
    }[];
  };
  services: {
    headline: string[];
    items: { title: string; description: string; icon: string }[];
  };
  differentiators: {
    headline: string[];
    pillars: { title: string; subtitle: string; points: string[] }[];
  };
  roadmap: {
    headline: string[];
    phaseLabel: string;
    startedLabel: string;
    hint: string;
    steps: {
      number: number;
      title: string;
      points: string[];
      started?: boolean;
    }[];
  };
  cases: {
    headline: string[];
    studies: { client: string; points: string[] }[];
  };
  closing: {
    headline: string[];
    message: string;
    ctaLabel: string;
    ctaHref: string;
  };
};

export const dictionary: Record<Lang, Dict> = {
  bg: {
    nav: {
      preparedFor: "Подготвено за Axxon Bulgaria",
      languageAria: "Избор на език",
    },
    title: {
      eyebrow: "Orbis Digital Services × Axxon Bulgaria",
      headline: ["Корпоративна", "киберсигурност.", "Задвижвана от", "Agentic AI."],
      subtitle: ["Корпоративна киберсигурност,", "задвижвана от агентен AI"],
      preparedFor: "Подготвено за Axxon Bulgaria",
      scroll: "Scroll",
    },
    who: {
      chapter: "01 — Кои сме ние",
      statement: [
        "ORBIS Digital Services",
        "Корпоративна киберсигурност.",
        "Agentic AI.",
      ],
      metrics: [
        { value: "2015", label: "Година на основаване" },
        { value: "60+", label: "Професионалисти" },
        { value: "Forbes", label: "Отличени през 2024" },
        { value: "4", label: "Офиса глобално" },
      ],
      capabilities: [
        "Услуги по киберсигурност",
        "Експертиза в агентен AI",
        "Защита на критична инфраструктура",
        "Цялостни решения за сигурност",
        "Оперативен център за сигурност",
        "Реакция при инциденти",
      ],
      infrastructure: "Доверени да защитават критична инфраструктура",
      map: {
        eyebrow: "Глобално присъствие",
        caption: "Една свързана защитна мрежа.",
        locations: ["София", "Бургас", "Мюнхен", "Хюстън"],
      },
      bottom: ["Технология.", "Експертиза.", "Непрекъсната защита."],
    },
    heard: {
      headline: ["Чухме Ви на първата среща"],
      problemsColumn: "Вашите проблеми",
      toolsColumn: "Нашите инструменти",
      pairs: [
        {
          problemTitle: "Hard Shell, Soft Interior",
          problemText:
            "При вас периметърът е защитен, но един пробив във вътрешната мрежа дава на атакуващите пълен достъп — без втори рубеж, който да ги спре.",
          solutionTitle: "Agentic AI-Native Platform + Backup",
          solutionText:
            "За Axxon изграждаме Agentic AI платформа с резервни копия — проактивна отбрана, бързо възстановяване и пълен контрол чрез политики, съобразени с вашите процеси.",
        },
        {
          problemTitle: "Изкуствен трафик (Атака от тип „Заливане“)",
          problemText:
            "Капацитетът на интернет връзката е ограничен — при масирана DDoS атака милионите фалшиви заявки могат да блокират достъп до критичните системи за клиентите.",
          solutionTitle: "Пренасочване и протекция",
          solutionText:
            "Поставяме интелигентен щит пред услугите ви — моментално разпознава заливането, блокира фалшивия трафик и пренасочва легитимните заявки.",
        },
        {
          problemTitle: "Движение по мрежата",
          problemText:
            "При вас липсва централизирана телеметрия — компрометиран акаунт изглежда легитимен, а разпокъсаните логове правят разследването на инцидент почти невъзможно.",
          solutionTitle: "Incident Response Plan",
          solutionText:
            "Подготвяме за екипа ви конкретен план за реакция — ясен алгоритъм кой кога изолира заразената машина и пресича пътя на атакуващите.",
        },
        {
          problemTitle: "Internal Threats",
          problemText:
            "Във вашата среда всеки може да включи непознат USB — модифицирана флашка (USB Killer) може за секунди да унищожи хардуер или да компрометира сървър.",
          solutionTitle: "Acceptable Use Policy",
          solutionText:
            "Въвеждаме правила за ползване, съобразени с Axxon — ясно е кой какво може на служебните машини, непознатите устройства са забранени, USB портовете на сървърите се блокират софтуерно.",
        },
        {
          problemTitle: "Движения след пробив",
          problemText:
            "Липса на прегради във вашата мрежа — веднъж проникнали, хакерите свободно се придвижват хоризонтално (Lateral Movement) и бързо заразяват абсолютно всички системи.",
          solutionTitle: "Сегментация",
          solutionText:
            "Сегментираме мрежата на изолирани зони — един компрометиран сегмент не може да зарази останалите системи и критични услуги.",
        },
      ],
    },
    services: {
      headline: ["Сървиси"],
      items: [
        {
          title: "Risk Assessment",
          description:
            "Преглеждаме цялата ви мрежа и ви казваме точно къде сте уязвими — преди да разберете от инцидент.",
          icon: "shield",
        },
        {
          title: "Access, Identity & MFA",
          description:
            "Всеки влиза само там, където му е позволено, и то с засилена парола с код на телефона.",
          icon: "identity",
        },
        {
          title: "Правила за ползване (Acceptable Use)",
          description:
            "Ясно е написано какво служителите имат право да правят на служебните компютри и какво е забранено.",
          icon: "siem",
        },
        {
          title: "Контрол на устройства (Endpoint Control)",
          description:
            "Всяко устройство в мрежата се проверява автоматически — непознат USB не получава достъп.",
          icon: "network",
        },
        {
          title: "Обучение на персонала",
          description:
            "Работим на живо с екипа — показваме реални фишинг атаки",
          icon: "training",
        },
        {
          title: "Резервни копия (Backup & Recovery)",
          description:
            "При изтриване или повреда възстановяваме данните от защитено резервно копие — бързо и без загуби",
          icon: "shield",
        },
      ],
    },
    differentiators: {
      headline: ["Три неща, които няма друг"],
      pillars: [
        {
          title: "Fraction of the Cost",
          subtitle: "Fire-first архитектура — клас защита като при големите компании",
          points: [
            "Плащате драстично по-малко от традиционните enterprise решения",
            "Без скъпи лицензи и без собствен отдел по киберсигурност",
            "Влизаме и помагаме — не сте сами",
          ],
        },
        {
          title: "24/7 SOC: хора + AI",
          subtitle: "Денем — експерти следят и реагират",
          points: [
            "Нощем и уикенди — AI агенти, без прекъсване",
            "Само важните нотификации, без излишен шум",
            "Ваш SOC, не template",
          ],
        },
        {
          title: "Ваш SOC, не template",
          subtitle: "Dashboard по вашите нужди — ERP, складове, 7 бази",
          points: [
            "Персонален коуч — консултация когато ви трябва",
            "Екип в Бургас, София, Мюнхен, Хюстън",
            "Продължение на вашия екип",
          ],
        },
      ],
    },
    roadmap: {
      headline: ["The Roadmap"],
      phaseLabel: "Фаза",
      startedLabel: "вече стартирано",
      hint: "Кликнете върху стъпка, за да преместите щита",
      steps: [
        {
          number: 1,
          title: "Оценка",
          points: ["Анализ на текущата инфраструктура и рискове"],
          started: true,
        },
        {
          number: 2,
          title: "Политики и процеси",
          points: [
            "Внедряване на ефективни политики и достъпи",
            "Ключов backup и опция за възстановяване",
            "План за реакция при инцидент",
          ],
        },
        {
          number: 3,
          title: "Обучение по сигурност",
          points: [
            "Практически упражнения и симулации",
            "Работа с инструменти",
            "Q&A сесия с екипа",
          ],
        },
        {
          number: 4,
          title: "Внедряване и конфигурация",
          points: [
            "Интеграция на платформата към вашата инфраструктура",
            "Разгръщане на високо-ефективни AI агенти",
          ],
        },
        {
          number: 5,
          title: "Непрекъсната защита",
          points: [
            "24/7 мониторинг и защита",
            "AI анализ на външни и бъдещи заплахи",
            "Регулярни репорти",
            "Дедикиран специалист",
          ],
        },
      ],
    },
    cases: {
      headline: ["Вече сме го направили"],
      studies: [
        {
          client: "Летище София — SOF Connect",
          points: [
            "Пълна защита на дигитални активи и критична инфраструктура",
            "Успешно неутрализирани над 10 масирани руски DDoS атаки, блокиращи близо 1 TB зловреден трафик и между 5 и 7 млн. компрометирани заявки",
            "Защита на връзката с Ръководство Въздушен контрол — данни с национално значение",
            "Дигитални плащания за услуги на летището — сигурност на национално критични системи",
          ],
        },
        {
          client: "Адвокатско дружество „Нестори, Угляров, Милчев“",
          points: [
            "Политики, обучения, запис на инциденти",
            "Защита отвън и отвътре — insider threat",
            "Backup & recovery",
          ],
        },
        {
          client: "ВиК Област София",
          points: [
            "Критична инфраструктура — мониторинг на оперативни системи",
            "Непрекъснатост на услугата при инцидент",
          ],
        },
        {
          client: "Enabl Technologies",
          points: [
            "Разработка и поддръжка на платформата за дистанционно управление на индустриални превозни средства",
            "Управление на цялата инфраструктура зад бизнес-критичните операции на компанията",
            "Подготовка и внедряване на политики за ISO сертификация",
            "Изградени Backup & Recovery процеси за непрекъсваемост на услугите",
            "24/7 мониторинг и защита на критични системи",
          ],
        },
      ],
    },
    closing: {
      headline: ["Какво следва?"],
      message:
        "Видяхме къде сте и какво ви трябва. На следващата среща превръщаме това в конкретен план за имплементация — стъпка по стъпка, с ясни срокове и бързи резултати.",
      ctaLabel: "Запишете среща сега",
      ctaHref: "https://calendly.com/hristo-kovachevbg/30min",
    },
  },
  en: {
    nav: {
      preparedFor: "Prepared for Axxon Bulgaria",
      languageAria: "Language selection",
    },
    title: {
      eyebrow: "Orbis Digital Services × Axxon Bulgaria",
      headline: ["Enterprise", "Cybersecurity.", "Powered by", "Agentic AI."],
      subtitle: ["Enterprise-Level Cybersecurity", "Powered by Agentic AI"],
      preparedFor: "Prepared for Axxon Bulgaria",
      scroll: "Scroll",
    },
    who: {
      chapter: "01 — Who We Are",
      statement: [
        "ORBIS Digital Services",
        "Enterprise Cybersecurity.",
        "Agentic AI.",
      ],
      metrics: [
        { value: "2015", label: "Founded" },
        { value: "60+", label: "Professionals" },
        { value: "Forbes", label: "Featured in 2024" },
        { value: "4", label: "Global offices" },
      ],
      capabilities: [
        "Cybersecurity Services",
        "Agentic AI Expertise",
        "Critical Infrastructure Protection",
        "End-to-End Security Solutions",
        "Security Operations",
        "Incident Response",
      ],
      infrastructure: "Trusted to Secure Critical Infrastructure",
      map: {
        eyebrow: "Global Presence",
        caption: "One connected defense network.",
        locations: ["Sofia", "Burgas", "Munich", "Houston"],
      },
      bottom: ["Technology.", "Expertise.", "Continuous Protection."],
    },
    heard: {
      headline: ["We heard you at the first meeting"],
      problemsColumn: "Your challenges",
      toolsColumn: "Our tools",
      pairs: [
        {
          problemTitle: "Hard Shell, Soft Interior",
          problemText:
            "The perimeter is protected, but one breach into the internal network gives attackers full access — with no second line of defense to stop them.",
          solutionTitle: "Agentic AI-Native Platform + Backup",
          solutionText:
            "For Axxon, we deploy an Agentic AI-native platform with backup — proactive defense, fast recovery, and full control through policies tailored to your operations.",
        },
        {
          problemTitle: "Artificial traffic (flood attack)",
          problemText:
            "Internet capacity is limited — under a massive DDoS flood, millions of fake requests can cut off access to the critical systems your clients depend on.",
          solutionTitle: "Rerouting & protection",
          solutionText:
            "We place an intelligent shield in front of your services — instantly detecting the flood, blocking fake traffic, and routing legitimate requests.",
        },
        {
          problemTitle: "Lateral movement",
          problemText:
            "There is no centralized telemetry — a compromised account looks legitimate, and fragmented logs make investigating incidents nearly impossible.",
          solutionTitle: "Incident Response Plan",
          solutionText:
            "We prepare a concrete incident response plan for your team — a clear playbook for who isolates an infected machine and when.",
        },
        {
          problemTitle: "Internal Threats",
          problemText:
            "In your environment, anyone can plug in an unknown USB — a modified drive (USB Killer) can destroy hardware or compromise a server in seconds.",
          solutionTitle: "Acceptable Use Policy",
          solutionText:
            "We introduce acceptable-use rules tailored to Axxon — clear rules on what staff may do on company machines, unknown devices are banned, and USB ports on servers are blocked in software.",
        },
        {
          problemTitle: "Post-breach movement",
          problemText:
            "No barriers in the network — once inside, attackers move laterally with ease and quickly infect every system.",
          solutionTitle: "Segmentation",
          solutionText:
            "We segment the network into isolated zones — one compromised segment cannot spread to other systems and critical services.",
        },
      ],
    },
    services: {
      headline: ["Services"],
      items: [
        {
          title: "Risk Assessment",
          description:
            "We review your entire network and tell you exactly where you are vulnerable — before you learn about it from an incident.",
          icon: "shield",
        },
        {
          title: "Access, Identity & MFA",
          description:
            "Everyone accesses only what they are allowed to, with a strengthened password and a code on their phone.",
          icon: "identity",
        },
        {
          title: "Acceptable Use Policy",
          description:
            "Clearly written rules on what employees are allowed to do on company computers and what is forbidden.",
          icon: "siem",
        },
        {
          title: "Endpoint Control",
          description:
            "Every device on the network is checked automatically — an unknown USB does not get access.",
          icon: "network",
        },
        {
          title: "Staff Training",
          description:
            "We work live with the team — we show real phishing attacks",
          icon: "training",
        },
        {
          title: "Backup & Recovery",
          description:
            "In case of deletion or damage, we restore data from a protected backup — fast and without losses.",
          icon: "shield",
        },
      ],
    },
    differentiators: {
      headline: ["Three things no one else has"],
      pillars: [
        {
          title: "Fraction of the Cost",
          subtitle: "Fire-first architecture — enterprise-grade protection",
          points: [
            "Pay drastically less than traditional enterprise solutions",
            "No expensive licenses and no in-house cybersecurity department",
            "We step in and help — you are not alone",
          ],
        },
        {
          title: "24/7 SOC: people + AI",
          subtitle: "By day — experts monitor and respond",
          points: [
            "Nights and weekends — AI agents, without interruption",
            "Only important notifications, no noise",
            "Your SOC, not a template",
          ],
        },
        {
          title: "Your SOC, not a template",
          subtitle: "Dashboard tailored to your needs — ERP, warehouses, 7 sites",
          points: [
            "Personal coach — consultation when you need it",
            "Team in Burgas, Sofia, Munich, Houston",
            "An extension of your team",
          ],
        },
      ],
    },
    roadmap: {
      headline: ["The Roadmap"],
      phaseLabel: "Phase",
      startedLabel: "already started",
      hint: "Click a step to move the shield",
      steps: [
        {
          number: 1,
          title: "Assessment",
          points: ["Analysis of current infrastructure and risks"],
          started: true,
        },
        {
          number: 2,
          title: "Policies & processes",
          points: [
            "Implementation of effective policies and access controls",
            "Key backup and recovery options",
            "Incident response plan",
          ],
        },
        {
          number: 3,
          title: "Security training",
          points: [
            "Practical exercises and simulations",
            "Working with tools",
            "Q&A session with the team",
          ],
        },
        {
          number: 4,
          title: "Deployment & configuration",
          points: [
            "Platform integration with your infrastructure",
            "Deployment of high-performance AI agents",
          ],
        },
        {
          number: 5,
          title: "Continuous protection",
          points: [
            "24/7 monitoring and protection",
            "AI analysis of external and emerging threats",
            "Regular reports",
            "Dedicated specialist",
          ],
        },
      ],
    },
    cases: {
      headline: ["We've already done it"],
      studies: [
        {
          client: "Sofia Airport — SOF Connect",
          points: [
            "Full protection of digital assets and critical infrastructure",
            "Successfully neutralized 10+ massive Russian DDoS attacks, blocking nearly 1 TB of malicious traffic and 5–7 million compromised requests",
            "Protection of the Air Traffic Control link — data of national importance",
            "Digital payments for airport services — security of nationally critical systems",
          ],
        },
        {
          client: "Law firm Nestori, Uglyarov, Milchev",
          points: [
            "Policies, training, incident logging",
            "Protection from outside and inside — insider threat",
            "Backup & recovery",
          ],
        },
        {
          client: "ViK Sofia Region",
          points: [
            "Critical infrastructure — monitoring of operational systems",
            "Service continuity during incidents",
          ],
        },
        {
          client: "Enabl Technologies",
          points: [
            "Development and support of the remote industrial vehicle management platform",
            "Management of the entire infrastructure behind the company's business-critical operations",
            "Preparation and implementation of policies for ISO certification",
            "Established Backup & Recovery processes for service continuity",
            "24/7 monitoring and protection of critical systems",
          ],
        },
      ],
    },
    closing: {
      headline: ["What's next?"],
      message:
        "We've seen where you are and what you need. In the next meeting, we turn that into a concrete implementation plan — step by step, with clear timelines and early wins.",
      ctaLabel: "Book a meeting now",
      ctaHref: "https://calendly.com/hristo-kovachevbg/30min",
    },
  },
};
