export type NavRouteId =
  | "home"
  | "work"
  | "ventures"
  | "about"
  | "certifications"
  | "blog"
  | "hire"
  | "design";

export interface NavItem {
  id: "work" | "ventures" | "about" | "blog" | "hire";
  label: string;
  href: string;
}

export interface InterviewQA {
  question: string;
  answer: string;
  proof: string;
}

export interface MetricItem {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
}

export interface TimelineItem {
  year: string;
  description: string;
  outcome: "Acquired" | "Closed" | "Shipped";
}

export interface BlogArticleTable {
  headers: string[];
  rows: string[][];
}

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: BlogArticleTable;
}

export interface BlogPost {
  slug: string;
  shortTitle: string;
  shortDate: string;
  title: string;
  date: string;
  tag: "Model review" | "Field notes" | "Benchmarks" | "Coding agents";
  readTime: string;
  excerpt: string;
  externalHref: string;
  coverImage?: string;
  coverAlt?: string;
  keyTakeaways: string[];
  sections: BlogArticleSection[];
}

export interface CaseStudy {
  name: string;
  tag: string;
  period: string;
  role: string;
  placeholderLabel: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
  highlight: string;
  stack: string[];
  url?: string;
  urlLabel?: string;
  imageFirst: boolean;
}

export type ProjectCategory =
  | "All"
  | "AI Products"
  | "Automation & OSS"
  | "Concepts";

export interface ProjectCard {
  name: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  imageSrc: string;
  imageAlt: string;
  stack: string[];
  highlights: string[];
  demoUrl?: string;
  repoUrl?: string;
  clientName?: string;
  clientUrl?: string;
  statusNote?: string;
}

export interface VentureItem {
  name: string;
  tagline: string;
  description: string;
  story: string;
  outcome: string;
  role: string;
  period: string;
  status: "acquired" | "sunset";
  url?: string;
  urlLabel?: string;
  imageSrc: string;
  imageAlt: string;
  tags: string[];
  spotlight?: boolean;
  metric?: { value: string; label: string };
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
}

export interface SkillGroup {
  icon: "bot" | "mic" | "code" | "server";
  title: string;
  items: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  url?: string;
  pdf?: string;
}

export interface ServiceItem {
  icon: "workflow" | "phone" | "shield" | "layers";
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
}

export interface ColorSwatch {
  name: string;
  hex: string;
  usage: string;
  bgClass: string;
  textClass: string;
  bordered?: boolean;
}

export const SITE_LINKS = {
  calendly: "https://calendly.com/hmnajam/meet-the-founder",
  resume: "/Najam_Saeed_Resume.pdf",
  email: "hmnajam@gmail.com",
  emailHref: "mailto:hmnajam@gmail.com",
  phone: "+92 312 2981028",
  whatsapp:
    "https://wa.me/923122981028?text=Hi%20Najam%2C%20I%27d%20like%20to%20discuss%20a%20project",
  github: "https://github.com/hmnajam",
  linkedin: "https://www.linkedin.com/in/hmnajam",
  x: "https://x.com/hmnajam",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "work", label: "Work", href: "/work" },
  { id: "ventures", label: "Ventures", href: "/ventures" },
  { id: "about", label: "About", href: "/about" },
  { id: "blog", label: "Blog", href: "/blog" },
  { id: "hire", label: "Hire me", href: "/hire" },
];

export const INTERVIEW_QA: InterviewQA[] = [
  {
    question: "Have you shipped voice AI?",
    answer:
      "Yes. I built TalkifAI end to end: agents, telephony, APIs and the interface.",
    proof: "TalkifAI, used by SIEHS and HealthCloud in 90+ languages",
  },
  {
    question: "Can you own a product?",
    answer:
      "I have founded four startups. LabCloud reached 30+ labs and was acquired.",
    proof: "LabCloud (2015–2019), now HealthCloud with 70+ labs",
  },
  {
    question: "How do you keep agents reliable?",
    answer:
      "Automated end-to-end call tests, guardrails, and analytics on every call.",
    proof: "TalkifAI 99.9% per-component status & call evals",
  },
  {
    question: "Will our time zones work?",
    answer:
      "Full overlap with UK and EU hours, and 4+ hours a day with US Eastern.",
    proof: "Remote from Karachi, UTC+5",
  },
];

export const KEY_METRICS: MetricItem[] = [
  { value: "10+", numericValue: 10, suffix: "+", label: "years building" },
  { value: "20+", numericValue: 20, suffix: "+", label: "projects shipped" },
  { value: "30+", numericValue: 30, suffix: "+", label: "labs on LabCloud" },
  { value: "1", numericValue: 1, suffix: "", label: "company exit" },
];

export const ALSO_SHIPPED: string[] = [
  "JobScout",
  "VisaWise",
  "Chatify",
  "Rapid Content",
  "Amazon Listing Automation",
];

export const WINS_AND_LOSSES: TimelineItem[] = [
  {
    year: "2015",
    description: "Started LabCloud. Adopted by 30+ labs, acquired in 2019.",
    outcome: "Acquired",
  },
  {
    year: "2020",
    description: "Artistica, a marketplace for Karachi's Pakistan Chowk printers.",
    outcome: "Closed",
  },
  {
    year: "2021",
    description: "Orion, gaming revenue share. The Nov 2022 crypto crash ended it.",
    outcome: "Closed",
  },
  {
    year: "2025",
    description: "TalkifAI. Shipped to real callers (SIEHS & HealthCloud), closed in 2026.",
    outcome: "Shipped",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Najam's ability to think strategically and deliver innovative solutions is truly remarkable. He consistently exceeds expectations and inspires those he works with to push their boundaries.",
    author: "Minhaj Mukhtar",
  },
  {
    quote:
      "Najam's a world class developer with an ability to think from the perspective of his customers. It's a privilege to witness his journey in tech.",
    author: "Zia Khan",
  },
  {
    quote:
      "Najam stands out as a forward-thinking founder who combines creativity with technical expertise. His passion for building AI-driven innovations is both inspiring and transformative.",
    author: "Syed Azfar Hussain",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "gpt-6-astra-review",
    shortTitle: "GPT-6 Astra review",
    shortDate: "Sep 2026",
    title: "GPT-6 Astra review: powerful, concise, expensive",
    date: "September 1, 2026",
    tag: "Model review",
    readTime: "4 min read",
    excerpt:
      "I built my personal portfolio (this site) with GPT-6 Astra in Codex. A few days in, I love its concise replies. The credits go quickly.",
    externalHref: "https://www.najam.pk/blog/gpt-6-astra-review",
    coverImage: "/blog/gpt-6-astra-review-v2.webp",
    coverAlt: "GPT-6 Astra review cover artwork",
    keyTakeaways: [
      "Used GPT-6 Astra directly inside Codex to build this portfolio — very strong coding output.",
      "Standout quality is conciseness: short, direct replies without walls of filler text.",
      "Main drawback is credit burn: a five-hour allowance often runs out in 30–50 minutes ($10/$50 per M API tokens).",
    ],
    sections: [
      {
        heading: "Building my portfolio",
        paragraphs: [
          "I used GPT-6 Astra in Codex to build my personal portfolio website. After a few days with it, my impression is very positive: it is a very powerful model, and it has been very good for coding.",
          "It is also expensive. It burns through credits quickly. I expected the cost, but that is still the main drawback of using it so far. OpenAI describes Astra as a model for complex reasoning, coding, computer use, research, and document creation — coding is the part I have used enough to comment on, and it gave me a strong positive start.",
        ],
      },
      {
        heading: "My favourite part is the conciseness",
        paragraphs: [
          "The best part for me is how concise it is. Astra does not give me long blocks of text to read. That might sound like a small thing to highlight in a review of a powerful model, but it matters to me when I am trying to get work done.",
          "The coding ability impressed me, but the way it communicates is what I particularly appreciate. Short, useful replies suit how I want to work.",
        ],
      },
      {
        heading: "The credits go quickly",
        paragraphs: [
          "Cost is the one thing that has bothered me. I usually burn through my five-hour usage allowance in 30 to 45 minutes, and certainly within 50 minutes in my experience so far.",
          "Part of the reason is that Astra is very intelligent and keeps working towards the end of a task without needing much input from me. For context, OpenAI lists standard API pricing at $10 per million input tokens and $50 per million output tokens. I would not confuse concise replies with low cost.",
        ],
      },
      {
        heading: "A strong first impression",
        paragraphs: [
          "So far, nothing else has bothered me much about Astra. A few days is not enough for a final verdict on reliability across different projects. For now, mine is straightforward: powerful, very good to work with, and expensive.",
        ],
      },
    ],
  },
  {
    slug: "fable-5-review",
    shortTitle: "Claude Fable 5 review",
    shortDate: "Aug 2026",
    title: "Claude Fable 5 review: plan with it, watch the bill",
    date: "August 1, 2026",
    tag: "Field notes",
    readTime: "5 min read",
    excerpt:
      "Fable 5 impressed me at project planning. A stubborn refusal and $100 in credits spent in a few sessions changed how I would use it.",
    externalHref: "https://www.najam.pk/blog/fable-5-review",
    coverImage: "/blog/fable-5-review-v2.webp",
    coverAlt: "Claude Fable 5 review cover artwork",
    keyTakeaways: [
      "Strongest at upfront project planning — scoping constraints and decisions before writing code.",
      "A stubborn refusal left a chat unrecoverable even after rewinding, proving plans must live outside the chat.",
      "Burned $100 in Anthropic credit in just a few sessions ($10/$50 per M API tokens) — use cheaper models to execute.",
    ],
    sections: [
      {
        heading: "Planning was the strongest part",
        paragraphs: [
          "Claude Fable 5 impressed me most at project planning. My recommendation is to pay for that capability when a cheaper model cannot do the job, then let lower-priced models handle the execution.",
          "Planning deserves a serious share of the budget. Before implementation begins, you are deciding what the system needs to do, which constraints matter, and what you can reasonably leave out. Producing code quickly is less useful when the direction itself is wrong.",
        ],
      },
      {
        heading: "The refusal I couldn't recover from",
        paragraphs: [
          "The worst experience was a refusal that stopped the work. I tried rewinding the chat, but I still could not get the project moving again in that session. I eventually had to restart the whole project in another chat.",
          "This changes how I think about long-running work with an agent. A useful project plan should exist outside the chat. Requirements, decisions, unresolved questions, and the next steps need to be saved somewhere I control.",
        ],
      },
      {
        heading: "The credit went quickly",
        paragraphs: [
          "Anthropic gave me $100 in credit. I burned through it in just a few sessions. For context, Anthropic announced Fable 5's API pricing at $10 per million input tokens and $50 per million output tokens.",
          "I would be careful about letting the same model handle planning, implementation, revisions, and every small follow-up simply because it already has the context.",
        ],
      },
      {
        heading: "How I would use it",
        paragraphs: [
          "Fable 5 earned a place in my toolbox for planning, not as a default for every follow-up edit:",
        ],
        bullets: [
          "Start with the cheaper model to see whether it can handle the work before escalating.",
          "Bring in Fable 5 for difficult planning: requirements, constraints, and unresolved architectural decisions.",
          "Save a usable handoff outside the conversation: plan, assumptions, interfaces, steps, and acceptance criteria.",
          "Use a lower-priced model to execute bounded tasks and inspect results with tests and review.",
          "Return to Fable only when a genuinely hard architectural question justifies another session.",
        ],
      },
    ],
  },
  {
    slug: "gpt-5-6-review",
    shortTitle: "GPT-5.6 review",
    shortDate: "Jul 2026",
    title: "GPT-5.6 review: three models, no automatic winner",
    date: "July 16, 2026",
    tag: "Benchmarks",
    readTime: "6 min read",
    excerpt:
      "A look at early reviews of Sol, Terra, and Luna: coding ability, model choice, and the difference between token prices and useful work.",
    externalHref: "https://www.najam.pk/blog/gpt-5-6-review",
    coverImage: "/blog/gpt-5-6-review-v3.webp",
    coverAlt: "GPT-5.6 Sol, Terra and Luna comparison cover artwork",
    keyTakeaways: [
      "Sol is the flagship, Terra balances capability and cost, and Luna targets economical high-volume tasks.",
      "Long-context recall still separates Luna from the larger tiers — test carefully on large repos.",
      "Updated Sep 10, 2026: OpenAI cut Terra's API pricing by 20% to $2 input / $12 output per million tokens.",
    ],
    sections: [
      {
        heading: "What Sol, Terra, and Luna actually are",
        paragraphs: [
          "The early reviews of GPT-5.6 suggest a capable family of models, with a practical tradeoff: the strongest option is not automatically the best value for every task. OpenAI positions Sol as the flagship, Terra as the balance between capability and cost, and Luna as the economical option.",
          "I have tried Sol, Terra, and Luna through Codex and OpenClaw. Across early reports, developers highlight Terra for everyday development, Luna for bounded high-volume tasks, and Sol for demanding architecture work.",
        ],
      },
      {
        heading: "The token price is only the starting point",
        paragraphs: [
          "A smaller model that handles a bounded job well may be enough, while a cheaper response that needs several repairs costs more in time and retries. On 16 July 2026, OpenAI's launch API prices were:",
        ],
        table: {
          headers: ["Model", "Input / 1M tokens", "Output / 1M tokens"],
          rows: [
            ["GPT-5.6 Sol", "$5.00", "$30.00"],
            ["GPT-5.6 Terra (Launch)", "$2.50", "$15.00"],
            ["GPT-5.6 Terra (Sep 2026 update)", "$2.00", "$12.00"],
            ["GPT-5.6 Luna", "$1.00", "$6.00"],
          ],
        },
      },
      {
        heading: "A useful shortlist, not a settled ranking",
        paragraphs: [
          "On 30 July 2026, OpenAI reduced Terra's API prices by 20% ($2.50 to $2 input; $15 to $12 output). The early evidence supports trying Sol on difficult work and evaluating Terra or Luna where cost matters.",
          "For developers choosing between them, a familiar task is a better starting point than a leaderboard alone: compare the finished result, corrections needed, time taken, and usage consumed.",
        ],
      },
    ],
  },
  {
    slug: "claude-code-review",
    shortTitle: "Claude Code review",
    shortDate: "Jul 2026",
    title: "Claude Code review: surprisingly good, still needs a human",
    date: "July 1, 2026",
    tag: "Coding agents",
    readTime: "5 min read",
    excerpt:
      "My experience with Claude Code on private coding projects, Cowork for office work, and context mix-ups in regular Claude chat.",
    externalHref: "https://www.najam.pk/blog/claude-code-review",
    coverImage: "/blog/claude-code-review-v2.webp",
    coverAlt: "Claude Code review cover artwork",
    keyTakeaways: [
      "Claude Code has been consistently strong across multiple private coding projects.",
      "Claude Cowork separately impressed for office deliverables: PDFs, proposals, and slides.",
      "Regular Claude chat repeatedly mixed up people/specialties in personal context — always verify identity-critical facts.",
    ],
    sections: [
      {
        heading: "Coding is where I like it most",
        paragraphs: [
          "Claude Code has surprised me with how good it is on coding projects. I would recommend it to every developer, while keeping a clear distinction between getting useful help and handing over judgement.",
          "A useful coding assistant has to fit into work that already exists, with decisions already made and a person responsible for the result. A response that reads well and a change you are happy to keep are different standards, and the second is the one that matters.",
        ],
      },
      {
        heading: "Cowork impressed me with office productivity",
        paragraphs: [
          "My positive experience with Claude extends beyond coding. Claude Cowork has particularly impressed me as an office working partner: creating PDFs, proposals, slides, and similar material.",
          "For someone who spends much of their working day preparing documents, Cowork deserves a try on the real work you already know how to judge.",
        ],
      },
      {
        heading: "Where Claude has frustrated me",
        paragraphs: [
          "The most frustrating problem happened in regular Claude chat, not Claude Code. While discussing my health, it repeatedly mixed up doctors and their specialties. Because I was watching for context mix-ups, I caught the confusion before acting on it.",
          "A confident answer can still attach a fact to the wrong person. When identity matters, check the association explicitly. I am happy to get substantial help from these tools while keeping human responsibility for the facts and decisions that leave the conversation.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export const FEATURED_CASE_STUDIES: CaseStudy[] = [
  {
    name: "TalkifAI",
    tag: "Voice AI Platform",
    period: "2025–2026",
    role: "Lead Engineer & Founder",
    placeholderLabel: "TalkifAI screenshot",
    imageSrc: "/ventures/talkifai.jpg",
    imageAlt: "TalkifAI no-code voice AI platform preview",
    description:
      "A no-code platform for voice agents: describe the agent, connect a number, go live. Built orchestration, telephony, dashboard, docs, billing, and per-component observability provisioned for 20 concurrent calls (~400/hour).",
    highlight:
      "Used by SIEHS, Sindh's emergency health service, and HealthCloud. 90+ languages, 99.9% reported uptime. Closed in 2026.",
    stack: ["Voice AI", "LiveKit", "Elastic SIP", "RAG", "Observability"],
    url: "https://talkifai.dev",
    urlLabel: "talkifai.dev",
    imageFirst: true,
  },
  {
    name: "LabCloud",
    tag: "Healthcare SaaS · Acquired",
    period: "2015–2019",
    role: "Founder & CEO · Development Leadership",
    placeholderLabel: "LabCloud screenshot",
    imageSrc: "/ventures/healthcloud.jpg",
    imageAlt: "LabCloud (now HealthCloud) laboratory management platform",
    description:
      "Replaced paper registers and WhatsApp across diagnostic laboratories with one cloud LIMS — covering sample intake through report delivery plus a patient-facing results portal.",
    highlight:
      "30+ labs before acquisition in 2019. Now operates as HealthCloud with 70+ clients under its new owners.",
    stack: ["LIMS", "Patient Portal", "Product Engineering", "Exit"],
    url: "https://www.healthcloud.pk/",
    urlLabel: "Now HealthCloud",
    imageFirst: false,
  },
];

export const WORK_PROJECTS: ProjectCard[] = [
  {
    name: "ZeroHR",
    category: "AI Products",
    description:
      "AI resume screening you can audit — it cannot score a single candidate until you approve the brief and the rubric.",
    imageSrc: "/projects/zerohr.jpg",
    imageAlt: "ZeroHR auditable AI resume screening interface",
    stack: ["Next.js", "TypeScript", "FastAPI", "Agents", "LLM"],
    highlights: [
      "Built with a UK-based partner around one principle: an AI you can check beats an AI you have to trust.",
      "Scoring stays locked until a human approves the hiring brief and rubric, with verbatim evidence for every score.",
    ],
    demoUrl: "https://zerohr.najam.pk/",
  },
  {
    name: "JobScout",
    category: "AI Products",
    description:
      "AI job finder and resume studio — scores postings against your profile and explains why each one fits.",
    imageSrc: "/projects/jobscout.jpg",
    imageAlt: "JobScout AI job finder and resume studio preview",
    stack: ["Next.js", "TypeScript", "LLM", "RAG", "Open Source"],
    highlights: [
      "Pulls postings from across the web and annotates both fit reasons and potential concerns.",
      "Includes Resume Studio to import PDF/DOCX resumes and refine positioning with ATS-style feedback.",
    ],
    demoUrl: "https://jobscout.najam.pk/",
  },
  {
    name: "VisaWise",
    category: "AI Products",
    description:
      "Visa consultation delivered as software — finds which visa you need, its requirements, and weak spots in your application.",
    imageSrc: "/projects/visawise.jpg",
    imageAlt: "VisaWise AI visa routing and document checklist preview",
    stack: ["Next.js", "TypeScript", "RAG", "LLM"],
    highlights: [
      "Structured intake narrows dozens of visa categories down to eligible pathways and explains exclusions.",
      "Generates a tailored document checklist and flags application weaknesses before filing.",
    ],
  },
  {
    name: "Chatify",
    category: "AI Products",
    description:
      "WhatsApp messaging platform with built-in AI — 100,000+ messages a year in production. Acquired by HealthCloud in 2024.",
    imageSrc: "/projects/chatify.jpg",
    imageAlt: "Chatify WhatsApp AI messaging platform preview",
    stack: ["WhatsApp", "Node.js", "TypeScript", "LLM"],
    highlights: [
      "Programmable WhatsApp messaging with an AI layer for small businesses without Business API friction.",
      "Ran at 100,000+ messages/year in production before acquisition by HealthCloud in 2024.",
    ],
    demoUrl: "https://chatify.najam.pk/",
  },
  {
    name: "Rapid Content",
    category: "Automation & OSS",
    description:
      "Open-source content automation — one idea in, publish-ready posts out for LinkedIn, X, Threads, and long-form blogs.",
    imageSrc: "/projects/rapidcontent.jpg",
    imageAlt: "Rapid Content open-source multi-platform generator preview",
    stack: ["Next.js", "TypeScript", "LLM", "RAG", "Open Source"],
    highlights: [
      "Writes each platform in its native shape rather than reflowing the same paragraph four times.",
      "Open-source repository designed for fast founder and technical content workflows.",
    ],
    repoUrl: "https://github.com/hmnajam/RapidContent",
  },
  {
    name: "Amazon Listing Automation",
    category: "Automation & OSS",
    description:
      "Hybrid pipeline for a Dublin Amazon seller — LLM listing copy plus a custom Photoshop script rendering pixel-perfect product images.",
    imageSrc: "/projects/amazon-listing-automation.jpg",
    imageAlt: "Amazon Listing Automation for Jungle Mug Dublin",
    stack: ["Python", "LLM", "Photoshop Scripting", "Amazon SP-API"],
    highlights: [
      "Built for Jungle Mug in Dublin to scale high-converting copy and visual assets across large catalogues.",
      "Respects Amazon character limits and prohibited phrasing rules automatically.",
    ],
    clientName: "Jungle Mug",
    clientUrl: "https://www.junglemug.com/",
  },
  {
    name: "najam.pk",
    category: "AI Products",
    description:
      "This portfolio — clean content-as-code personal brand architecture engineered for fast static rendering.",
    imageSrc: "/projects/portfolio-site.jpg",
    imageAlt: "najam.pk personal portfolio preview",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Font Awesome"],
    highlights: [
      "Prerenders statically with zero CMS bloat and ships interactive founder proof front and center.",
      "Built around Bricolage Grotesque, Cobalt, and Signal Yellow brand identity tokens.",
    ],
  },
  {
    name: "LaWisor",
    category: "Concepts",
    description:
      "A concept for free, grounded legal guidance — plain-language answers cited back to real statute. In design, not yet built.",
    imageSrc: "/projects/lawisor.jpg",
    imageAlt: "LaWisor legal guidance concept preview",
    stack: ["RAG", "Python", "LLM", "Concept"],
    highlights: [
      "Retrieval-first architecture designed to cite exact statutory text for everyday legal questions.",
      "Targets tenancy, employment, and inheritance clarity before a paid first consultation.",
    ],
    statusNote: "Concept · In design, not yet built",
  },
  {
    name: "Stylist AI",
    category: "Concepts",
    description:
      "A concept for a personal AI stylist — learns the wardrobe you already own and dresses you from it. In design, not yet built.",
    imageSrc: "/projects/stylist-ai.jpg",
    imageAlt: "Stylist AI personal wardrobe concept preview",
    stack: ["Vision", "LLM", "Python", "Concept"],
    highlights: [
      "Starts from the clothes already in your cupboard rather than pushing affiliate shopping links.",
      "Vision pass catalogues cut, colour, formality, and season to compose daily outfits.",
    ],
    statusNote: "Concept · In design, not yet built",
  },
];

export const VENTURES: VentureItem[] = [
  {
    name: "LabCloud",
    tagline: "Lab management, the better way",
    description:
      "A cloud LIMS for Pakistani diagnostic labs — sample and test workflows, report delivery, and a patient-facing portal.",
    story:
      "Labs here ran on paper registers and WhatsApp. LabCloud put the whole workflow — sample intake to report delivery — in one system, and gave patients a portal to pull their own results. I led development, recruited a CTO, ran product and commercial direction, and sold it into 30+ working laboratories before selling the company in 2019. It runs today as HealthCloud with 70+ clients under its new owners — who later became a client of mine, buying Chatify in 2024.",
    outcome: "Acquired in 2019 — now operating as HealthCloud",
    role: "Founder & CEO",
    period: "2015 — 2019",
    status: "acquired",
    url: "https://www.healthcloud.pk/",
    urlLabel: "Now HealthCloud",
    imageSrc: "/ventures/healthcloud.jpg",
    imageAlt: "LabCloud / HealthCloud healthcare platform",
    tags: ["LIMS", "HealthTech", "Exit"],
    spotlight: true,
    metric: {
      value: "70+",
      label: "labs still running it, under new owners",
    },
  },
  {
    name: "TalkifAI",
    tagline: "From idea to working voice agent — in minutes, no code",
    description:
      "A platform that makes it effortless to create, launch, and scale voice agents that sound human and deliver business outcomes.",
    story:
      "Voice is the interface most businesses actually want and almost none can build. TalkifAI collapsed that: describe the agent, connect a number, go live. I built the whole product surface — agent orchestration and telephony through to the dashboard, docs, and billing — provisioned for 20 concurrent live calls (~400/hour), with automated end-to-end call testing behind a public status page (99.9% uptime per component). It ran for SIEHS, the Sindh government emergency health service, and for HealthCloud, in 90+ languages.",
    outcome: "Closed in 2026",
    role: "Founder & Lead Engineer",
    period: "2025 — 2026",
    status: "sunset",
    url: "https://talkifai.dev",
    urlLabel: "talkifai.dev",
    imageSrc: "/ventures/talkifai.jpg",
    imageAlt: "TalkifAI voice AI platform",
    tags: ["Voice AI", "Agents", "SaaS"],
  },
  {
    name: "Orion",
    tagline: "Play-to-earn gaming for teens, on a revenue split",
    description:
      "Teens were given gaming NFTs, played to earn crypto, and split the earnings with the company — no capital required from the players.",
    story:
      "The model worked. Players earned around PKR 30,000 a month and we split it, so nobody needed money up front to start. Then the November 2022 crypto crash hit and token earnings fell roughly 99% — the same play that paid PKR 30,000 a month was suddenly worth about PKR 300. The unit economics never broke; the asset underneath them did. Players stopped logging in and I closed it rather than string them along.",
    outcome: "Closed after the Nov 2022 crypto crash",
    role: "Founder",
    period: "2021 — 2022",
    status: "sunset",
    imageSrc: "/ventures/orion.jpg",
    imageAlt: "Orion gaming platform preview",
    tags: ["Web3", "NFTs", "Marketplace"],
  },
  {
    name: "Artistica",
    tagline: "A marketplace for custom accessories and printing",
    description:
      "A two-sided marketplace connecting buyers and sellers of customized accessories — mugs, keychains, and print work.",
    story:
      "The bet was to take Pakistan Chowk — Karachi's dense, physical bazaar of small printers and accessory makers — online as a marketplace. Getting those sellers digital proved far harder than building the product, and it never reached the density a marketplace needs to work. It failed — but it taught me that marketplace liquidity, not software, is the real problem.",
    outcome: "Shut down — never reached marketplace liquidity",
    role: "Founder",
    period: "2020",
    status: "sunset",
    imageSrc: "/ventures/artistica.jpg",
    imageAlt: "Artistica custom printing marketplace preview",
    tags: ["Marketplace", "E-commerce", "Print"],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: "2023 — Present",
    role: "AI Engineer",
    company: "Freelance & Contract",
    summary:
      "Build AI agents, voice AI systems, and backend automation for clients across healthcare, government, e-commerce, and legal services — agent logic, custom API/webhook integrations, multi-agent workflows on OpenAI and Anthropic Agents SDKs with MCP tooling, and deployment.",
  },
  {
    period: "2025 — 2026",
    role: "Lead Engineer & Founder",
    company: "TalkifAI",
    summary:
      "Built and operated a multi-tenant voice AI platform end to end — agent orchestration, telephony, dashboard, docs, and billing. Provisioned for 20 concurrent live calls (~400 calls/hour) with 99.9% uptime per component. Deployed for SIEHS and HealthCloud in 90+ languages.",
  },
  {
    period: "2024 — 2025",
    role: "Instructor",
    company: "PIAIC (Presidential Initiative for AI & Computing)",
    summary:
      "Taught Python, TypeScript, FastAPI, and Next.js to 700+ students across cohorts of Pakistan's national AI and cloud computing training programme.",
  },
  {
    period: "2024",
    role: "Voice AI Developer (Contract)",
    company: "OraSurge · United States",
    summary:
      "Sole developer for a US startup selling AI voice agents to dental clinics — Retell AI + Twilio telephony, Azure backend, and custom Open Dental middleware booking live appointments.",
  },
  {
    period: "2021 — 2022",
    role: "Developer & Founder",
    company: "Orion",
    summary:
      "Built the player-facing web platform — registration, onboarding, and management — for a gaming venture where players earned ~PKR 30,000/month before the Nov 2022 crypto crash.",
  },
  {
    period: "2020",
    role: "Developer & Founder",
    company: "Artistica",
    summary:
      "Built and shipped the platform end to end as sole developer — a marketplace bringing Karachi's Pakistan Chowk printers and accessory makers online.",
  },
  {
    period: "2015 — 2019",
    role: "Founder & CEO",
    company: "LabCloud · Acquired 2019",
    summary:
      "Led development of a laboratory management platform and patient portal, sold into 30+ working laboratories, recruited a CTO, and grew the company to acquisition in 2019 (now HealthCloud, 70+ clients).",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    icon: "bot",
    title: "Agents & AI SDKs",
    items: [
      "OpenAI Agents SDK",
      "Anthropic Agents SDK",
      "LangGraph",
      "LangChain",
      "CrewAI",
      "RAG",
      "MCP servers",
      "Evals & guardrails",
    ],
  },
  {
    icon: "mic",
    title: "Voice & Telephony",
    items: [
      "LiveKit",
      "Retell AI",
      "Twilio",
      "Elastic SIP",
      "Real-time speech pipelines",
      "Automated call testing",
    ],
  },
  {
    icon: "code",
    title: "Backend, Web & Tools",
    items: [
      "Python",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "TypeScript",
      "Next.js",
      "React",
      "Claude Code",
      "Codex",
    ],
  },
  {
    icon: "server",
    title: "Sovereign & Infrastructure",
    items: [
      "Self-hosted LLMs",
      "Air-gapped deployment",
      "On-prem hosting",
      "Docker",
      "Linux",
      "Vector databases",
    ],
  },
];

export const FAVORITE_TOOL = "Claude Code";

export const HEADLINE_CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Microsoft Certified: Azure AI Fundamentals",
    issuer: "Microsoft",
    date: "2025",
    pdf: "/certs/azure-ai-fundamentals.pdf",
  },
  {
    title: "Certified Cloud Applied Generative AI Engineer",
    issuer: "PIAIC",
    date: "2024",
  },
  {
    title: "Meta Front-End Developer (Professional Certificate)",
    issuer: "Meta",
    date: "Nov 2023",
    url: "https://coursera.org/verify/professional-cert/QXFUULYGWK54",
    pdf: "/certs/meta-front-end-developer.pdf",
  },
  {
    title: "Generative AI for Everyone",
    issuer: "DeepLearning.AI",
    date: "Nov 2023",
    url: "https://coursera.org/verify/FLEHEZ3JGPX8",
    pdf: "/certs/generative-ai-for-everyone.pdf",
  },
  {
    title: "AI For Everyone",
    issuer: "DeepLearning.AI",
    date: "Sep 2023",
    url: "https://coursera.org/verify/BGN4MMRFPFKQ",
    pdf: "/certs/ai-for-everyone.pdf",
  },
];

export const COURSE_CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Advanced React",
    issuer: "Meta",
    date: "Aug 2023",
    url: "https://coursera.org/verify/QCFMTGF2Z8JM",
    pdf: "/certs/advanced-react.pdf",
  },
  {
    title: "React Basics",
    issuer: "Meta",
    date: "Jun 2023",
    url: "https://coursera.org/verify/4WD2NZTNFJYA",
    pdf: "/certs/react-basics.pdf",
  },
  {
    title: "Programming with JavaScript",
    issuer: "Meta",
    date: "May 2023",
    url: "https://coursera.org/verify/33L7M2KF2Z96",
    pdf: "/certs/programming-with-javascript.pdf",
  },
  {
    title: "Programming in Python",
    issuer: "Meta",
    date: "Dec 2023",
    url: "https://coursera.org/verify/N9M75L3H8WEG",
    pdf: "/certs/programming-in-python.pdf",
  },
  {
    title: "HTML and CSS in depth",
    issuer: "Meta",
    date: "Aug 2023",
    url: "https://coursera.org/verify/LSJK84TWXZ6C",
    pdf: "/certs/html-and-css-in-depth.pdf",
  },
  {
    title: "Introduction to Front-End Development",
    issuer: "Meta",
    date: "Apr 2023",
    url: "https://coursera.org/verify/NLSS3AVV9JZ6",
    pdf: "/certs/intro-front-end-development.pdf",
  },
  {
    title: "Introduction to Back-End Development",
    issuer: "Meta",
    date: "Aug 2023",
    url: "https://coursera.org/verify/L36YRXDMDRW8",
    pdf: "/certs/intro-back-end-development.pdf",
  },
  {
    title: "Principles of UX/UI Design",
    issuer: "Meta",
    date: "Aug 2023",
    url: "https://coursera.org/verify/ZW5EHAAACJ3K",
    pdf: "/certs/principles-of-ux-ui-design.pdf",
  },
  {
    title: "Version Control",
    issuer: "Meta",
    date: "May 2023",
    url: "https://coursera.org/verify/FP5G7LNMNGTL",
    pdf: "/certs/version-control.pdf",
  },
  {
    title: "Front-End Developer Capstone",
    issuer: "Meta",
    date: "Nov 2023",
    url: "https://coursera.org/verify/RKF2E8FDHW48",
    pdf: "/certs/front-end-developer-capstone.pdf",
  },
  {
    title: "Coding Interview Preparation",
    issuer: "Meta",
    date: "Sep 2023",
    url: "https://coursera.org/verify/J7ZDF7K3NWYF",
    pdf: "/certs/coding-interview-preparation.pdf",
  },
  {
    title: "Introduction to Software Engineering",
    issuer: "IBM",
    date: "Oct 2023",
    url: "https://coursera.org/verify/C537XZ5YZT4A",
    pdf: "/certs/intro-software-engineering.pdf",
  },
  {
    title: "Developing Back-End Apps with Node.js and Express",
    issuer: "IBM",
    date: "Dec 2023",
    url: "https://coursera.org/verify/2SXFXBLKRX7P",
    pdf: "/certs/backend-apps-node-express.pdf",
  },
  {
    title: "Introduction to Web Development with HTML, CSS, JavaScript",
    issuer: "IBM",
    date: "Oct 2023",
    url: "https://coursera.org/verify/GAM7VM4X2C2Q",
    pdf: "/certs/intro-web-development.pdf",
  },
  {
    title: "Introduction to HTML, CSS, & JavaScript",
    issuer: "IBM",
    date: "Nov 2023",
    url: "https://coursera.org/verify/CG96TWKL7Y78",
    pdf: "/certs/intro-html-css-javascript.pdf",
  },
  {
    title: "Getting Started with Git and GitHub",
    issuer: "IBM",
    date: "Oct 2023",
    url: "https://coursera.org/verify/3BVR835MRR5G",
    pdf: "/certs/git-and-github.pdf",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    icon: "workflow",
    title: "AI agents",
    description:
      "Multi-agent workflows (planner → researcher → writer → critic) and custom API/webhook integrations teams own outright.",
  },
  {
    icon: "phone",
    title: "Voice AI agents",
    description:
      "Low-latency inbound & outbound voice assistants on LiveKit, Retell AI, Twilio, and Elastic SIP.",
  },
  {
    icon: "shield",
    title: "Sovereign and air-gapped AI",
    description:
      "Self-hosted LLMs, RAG, and MCP tooling deployed on your own cloud or on-prem infrastructure.",
  },
  {
    icon: "layers",
    title: "AI-powered products",
    description:
      "End-to-end engineering from Python/FastAPI LLM backends and evals to polished Next.js web interfaces.",
  },
];

export const COLOR_SWATCHES: ColorSwatch[] = [
  {
    name: "Cobalt",
    hex: "#1B2CC1",
    usage: "Brand, hero, main buttons",
    bgClass: "bg-cobalt",
    textClass: "text-white",
  },
  {
    name: "Signal yellow",
    hex: "#FFD23F",
    usage: "Call to action, waveform",
    bgClass: "bg-signal-yellow",
    textClass: "text-ink",
  },
  {
    name: "Ink",
    hex: "#0A1033",
    usage: "Text, footer",
    bgClass: "bg-ink",
    textClass: "text-white",
  },
  {
    name: "Paper",
    hex: "#F7F8FC",
    usage: "Page background",
    bgClass: "bg-paper",
    textClass: "text-ink",
    bordered: true,
  },
  {
    name: "White",
    hex: "#FFFFFF",
    usage: "Cards, navbar",
    bgClass: "bg-white",
    textClass: "text-ink",
    bordered: true,
  },
  {
    name: "Mist",
    hex: "#E6E9FF",
    usage: "Selected state, image slots",
    bgClass: "bg-mist",
    textClass: "text-ink",
  },
  {
    name: "Cobalt light",
    hex: "#2D3FD6",
    usage: "Photo slot, footer name",
    bgClass: "bg-cobalt-light",
    textClass: "text-white",
  },
  {
    name: "Periwinkle",
    hex: "#AEB6F5",
    usage: "Muted text on dark",
    bgClass: "bg-periwinkle",
    textClass: "text-ink",
  },
  {
    name: "Frost",
    hex: "#DCE0FF",
    usage: "Body text on cobalt",
    bgClass: "bg-frost",
    textClass: "text-ink",
  },
  {
    name: "Slate",
    hex: "#555C7E",
    usage: "Dates, captions",
    bgClass: "bg-slate",
    textClass: "text-white",
  },
  {
    name: "Line",
    hex: "#D5D9EE",
    usage: "Borders, dividers",
    bgClass: "bg-line",
    textClass: "text-ink",
  },
  {
    name: "Focus",
    hex: "#FF9F1C",
    usage: "Keyboard outline only",
    bgClass: "bg-focus",
    textClass: "text-ink",
  },
];
