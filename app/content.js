export const MAIL =
  "mailto:info@trilolabs.com?subject=Trilolabs%20enquiry";

export const BOOK = "/book-a-call";

/** Registered entity — shown site-wide for merchant / compliance visibility */
export const COMPANY = {
  legalName: "TRILOLABS TECHNOLOGIES LLP",
  address:
    "1-90/2/H PNO.93, MADHAPUR, HYDERABAD, Madhapur, MADHAPUR POLICE STATION, Shaikpet, Hyderabad- 500081, Telangana, India",
  addressNote: "As issued by the Income Tax Department.",
};

export const NAV = [
  { href: "/about-us", label: "About us" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blogs" },
];

export const HERO = {
  brand: "Trilolabs",
  offer: "AI automation studio",
  support:
    "We sense where AI fits in your business, uncover the gaps costing you time, and build systems that work — without the guesswork.",
  primaryCta: { href: BOOK, label: "Book a Demo" },
  secondaryCta: { href: "/#process", label: "How we work" },
};

export const TRUST = {
  label: "Brands we’ve helped implement AI:",
  brands: [
    {
      name: "Humana",
      src: "/media/brands/humana.svg",
      href: "https://www.humana.com/",
    },
    {
      name: "Neurasix",
      src: "/media/brands/neurasix.svg",
      href: "https://neurasix.ai/",
    },
    {
      name: "Outroom",
      src: "/media/brands/outroom.svg",
      href: "https://outroom.in/",
    },
  ],
};

export const ABOUT = {
  id: "about",
  kicker: "About us",
  title: "Built to make AI work for you.",
  body: "We’re an agency that skips the complexity, focusing only on automation that delivers real, measurable results.",
  cta: { href: BOOK, label: "Book a Demo" },
  panel: "/media/about-panel.webp",
  panelAlt: "Blue halftone illustration of two hands reaching toward each other",
  panelProof: {
    label: "Shipped work",
    value: "Humana · Neurasix · Outroom",
    description:
      "Document intelligence, a BFSI product we own, and our event platform.",
  },
  proofs: [
    {
      href: "/case-studies/humana",
      label: "Humana",
      detail: "Vision-language models for faxed clinical documents",
    },
    {
      href: "/case-studies/neurasix",
      label: "Neurasix",
      detail: "Full AI stack and product for BFSI workflows",
    },
    {
      href: "/case-studies/outroom",
      label: "Outroom",
      detail: "Our event ticketing and management product",
    },
  ],
};

export const ABOUT_PAGE = {
  hero: {
    title: "About Trilolabs",
    support:
      "We’re a team that believes AI should simplify business, not complicate it — building practical automation that teams actually use.",
    countBadge: null,
  },
  whoWeAre: {
    kicker: "Who we are",
    title: "Built by people who get results.",
    body: "We’re an agency that skips the complexity, focusing only on automation that delivers real, measurable results.",
  },
  proofs: [
    {
      href: "/case-studies/humana",
      label: "Humana",
      detail: "Vision-language models for faxed and clinical document digitization.",
    },
    {
      href: "/case-studies/neurasix",
      label: "Neurasix",
      detail: "Full AI stack and product ownership for agentic BFSI workflows.",
    },
    {
      href: "/case-studies/outroom",
      label: "Outroom",
      detail: "Trilolabs-owned event ticketing and management, from publish to door.",
    },
  ],
};

export const SERVICES = {
  kicker: "Services",
  title: "From confusion to clarity, fully handled.",
  items: [
    {
      num: "01",
      title: "Analyze",
      tags: ["Workflow Audit", "Data Mapping", "Insights"],
      body: "We dig into your current workflows to identify exactly where AI automation will create the most measurable impact.",
      icon: "/media/services/service-icon-analyze.svg",
      image: "/media/services/service-analyze.webp",
      imageAlt: "Blue halftone profile of a figure with a cityscape visible through the head",
    },
    {
      num: "02",
      title: "Build",
      tags: ["Custom Systems", "Integration", "Design"],
      body: "We design and construct custom automation systems tailored to how your team already works day to day.",
      icon: "/media/services/service-icon-build.svg",
      image: "/media/services/service-build.webp",
      imageAlt: "Person standing alone in a blue-toned field of tall grass",
    },
    {
      num: "03",
      title: "Launch",
      tags: ["Testing", "Rollout", "Monitoring"],
      body: "We roll out your systems carefully, testing every step to ensure nothing disrupts your daily business operations.",
      icon: "/media/services/service-icon-launch.svg",
      image: "/media/services/service-launch.webp",
      imageAlt: "Glowing dotted cube hovering over a dark blue landscape",
    },
    {
      num: "04",
      title: "Optimize",
      tags: ["Performance", "Training", "Refinement"],
      body: "We continuously refine your automation after launch, ensuring it keeps improving and delivering results as you grow.",
      icon: "/media/services/service-icon-optimize.svg",
      image: "/media/services/service-optimize.webp",
      imageAlt: "Blue motion-blurred shoreline under a dark sky",
    },
  ],
};

export const PROCESS = {
  id: "process",
  kicker: "How we work",
  title: "Getting real results without the guesswork.",
  steps: [
    {
      num: "01",
      title: "Discovery & Audit",
      timing: "First",
      body: "We analyze your workflows and pinpoint where automation delivers the most measurable value.",
    },
    {
      num: "02",
      title: "Design & Launch",
      timing: "Then",
      body: "We build tailored automation systems and roll them out carefully without interrupting daily operations.",
    },
    {
      num: "03",
      title: "Train & Optimize",
      timing: "Ongoing",
      body: "We train your team and continuously refine the system to keep results improving.",
    },
  ],
};

export const WORK = {
  id: "work",
  kicker: "Case Studies",
  title: "Real Businesses, Real AI Results",
  viewAllHref: "/case-studies",
  viewAllLabel: "View All Case Studies",
  cases: [
    {
      slug: "humana",
      num: "01",
      name: "Humana",
      body: "Vision-language models for entity recognition across faxed clinical documents — turning paper intake into structured, searchable data.",
      metric: "VLM",
      metricLabel: "Entity recognition",
      image: "/media/cases/case-humana.webp",
      imageAlt: "Blue halftone dunes under a cloudy sky, used for the Humana case",
      href: "https://www.humana.com/",
    },
    {
      slug: "neurasix",
      num: "02",
      name: "Neurasix",
      body: "We own the full AI stack and product for Neurasix — agentic BFSI workflows from regulatory intelligence to audit-ready outputs.",
      metric: "Full",
      metricLabel: "AI & product",
      image: "/media/cases/case-neurasix.webp",
      imageAlt: "Figure in a pale coat standing in a blue field under a bright sky, used for the Neurasix case",
      href: "https://neurasix.ai/",
    },
    {
      slug: "outroom",
      num: "03",
      name: "Outroom",
      body: "Our event ticketing and management product — publish events, sell tickets, run check-in, and ship branded pages from one platform.",
      metric: "Trilolabs",
      metricLabel: "Subproduct",
      image: "/media/cases/case-outroom.webp",
      imageAlt: "Lone tree on a blue hillside, used for the Outroom case",
      href: "https://outroom.in/",
    },
  ],
};

export const CASES = {
  humana: {
    slug: "humana",
    name: "Humana",
    num: "01",
    summary:
      "Entity recognition with vision-language models for fax and document digitization — extracting structured fields from unstructured clinical paperwork.",
    metric: "VLM",
    metricLabel: "Entity recognition",
    image: "/media/cases/case-humana.webp",
    imageAlt: "Blue halftone dunes under a cloudy sky, used for the Humana case",
    externalUrl: "https://www.humana.com/",
    challenge: {
      title:
        "Faxed and scanned documents still carried critical member and clinical data that teams had to read and key by hand.",
      body: "High-volume fax digitization meant inconsistent layouts, stamps, handwriting, and multi-page packets. Manual entity extraction slowed intake and introduced costly transcription errors before anything reached downstream systems.",
    },
    strategy: {
      title:
        "We deployed vision-language models to detect and extract entities directly from document images — not just OCR text dumps.",
      body: "The pipeline handles fax and scan artifacts, maps extracted entities into structured schemas, and routes low-confidence fields for review so operations keep speed without sacrificing accuracy on regulated healthcare documents.",
    },
    results: [
      {
        metric: "VLM",
        label: "Entity recognition",
        note: "Models read document images and pull the fields teams previously typed by hand.",
      },
      {
        metric: "Fax → data",
        label: "Digitization path",
        note: "Unstructured fax packets become structured records ready for downstream workflows.",
      },
      {
        metric: "Review loop",
        label: "Confidence routing",
        note: "Ambiguous extractions fields escalate cleanly instead of blocking the whole batch.",
      },
    ],
  },
  neurasix: {
    slug: "neurasix",
    name: "Neurasix",
    num: "02",
    summary:
      "Trilolabs builds and runs Neurasix end to end — the agentic AI product for BFSI finance and compliance teams.",
    metric: "Full stack",
    metricLabel: "AI & product",
    image: "/media/cases/case-neurasix.webp",
    imageAlt: "Figure in a pale coat standing in a blue field under a bright sky, used for the Neurasix case",
    externalUrl: "https://neurasix.ai/",
    challenge: {
      title:
        "BFSI teams needed regulation-aligned AI that produces audit-ready answers — not generic chat bolted onto outdated policy PDFs.",
      body: "Finance and compliance workflows span accounting standards, banking rules, capital markets, tax, and multi-country jurisdictions. Off-the-shelf copilots lacked depth, source citation, and the product surface professionals actually use day to day.",
    },
    strategy: {
      title:
        "We carry the whole AI and product: models, RAG, domain coverage, security posture, and the product experience Neurasix ships to clients.",
      body: "From regulatory intelligence agents to workspace UX, hosting, and enterprise controls, Trilolabs designs, builds, and iterates the platform so Neurasix can sell and scale a BFSI-native AI product — not a prototype.",
    },
    results: [
      {
        metric: "End-to-end",
        label: "AI & product ownership",
        note: "Research, models, product, and delivery stay in one Trilolabs-led stack.",
      },
      {
        metric: "Cited",
        label: "Source-backed answers",
        note: "Domain work spans accounting, audit, banking, markets, labour, and tax, with sources the team can check.",
      },
      {
        metric: "Reviewable",
        label: "Audit-ready output",
        note: "Answers stay cited, so the team can check the source before they use them.",
      },
    ],
  },
  outroom: {
    slug: "outroom",
    name: "Outroom",
    num: "03",
    summary:
      "Outroom is a Trilolabs subproduct — event ticketing and management from publish to door check-in.",
    metric: "Trilolabs",
    metricLabel: "Subproduct",
    image: "/media/cases/case-outroom.webp",
    imageAlt: "Lone tree on a blue hillside, used for the Outroom case",
    externalUrl: "https://outroom.in/",
    challenge: {
      title:
        "Hosts needed one place to create events, sell tickets, manage guests, and run the door — without stitching five tools together.",
      body: "Most stacks split ticketing, payments, branded pages, messaging, and QR check-in. Organizers paid for complexity while attendees bounced between broken flows.",
    },
    strategy: {
      title:
        "We built Outroom as our own product: Cashfree checkout, branded pages, attendee ops, QR check-in, and optional AI draft assists.",
      body: "Trilolabs owns the platform end to end — organizers publish and sell from one dashboard; guests discover, buy, and enter with a clear ticket path. AI assists speed copy and design when hosts want a faster first draft.",
    },
    results: [
      {
        metric: "1 platform",
        label: "Publish → door",
        note: "Events, tickets, guests, check-in, and reports live in a single product.",
      },
      {
        metric: "Cashfree",
        label: "Online & offline",
        note: "Payments, refunds, and offline marking handled in the same ops flow.",
      },
      {
        metric: "AI assists",
        label: "Optional drafts",
        note: "Hosts can draft event copy, SEO, pages, tickets, posters, and messages when they want speed.",
      },
    ],
  },
};

export const WHY = {
  kicker: "Why Choose us",
  title: "This is what makes us actually different.",
  withLabel: "With Trilolabs",
  withoutLabel: "Without Trilolabs",
  withItems: [
    "Fast Turnaround, No Delays",
    "One Point Of Contact",
    "Custom-Built For Your Business",
    "Regular, Honest Updates",
    "No Hidden Costs",
  ],
  withoutItems: [
    "Long Waits For Fixes",
    "Multiple Vendors, No Accountability",
    "Templates That Miss The Mark",
    "Updates Come Rarely",
    "Costs That Creep Up",
  ],
};

export const FAQ = {
  id: "faq",
  kicker: "FAQ's",
  title: "Answers To What You’re Wondering About.",
  items: [
    {
      q: "How does implementation work?",
      a: "We start with discovery: where the work actually sits, what is worth automating, and what we will not touch. Then we build, launch without freezing daily ops, and keep refining.",
    },
    {
      q: "What is the setup time?",
      a: "Setup depends on how many systems need to connect and how clear the workflow already is. We pin that on the first call and put it in the brief before build starts.",
    },
    {
      q: "What if we need changes?",
      a: "We provide ongoing support after launch, adjusting and refining the automation as your business needs evolve over time.",
    },
    {
      q: "Do you work with our industry?",
      a: "Yes. Public work so far includes healthcare document intake, a BFSI finance and compliance product, and our own event platform. Other industries start the same way: we check whether AI actually fits the workflow.",
    },
    {
      q: "How does pricing work?",
      a: "Scope is agreed on the call and confirmed in writing before work starts.",
    },
    {
      q: "What if our tools change later?",
      a: "We build flexible systems designed to adapt, and we’re available to update automation as your tools or needs evolve.",
    },
  ],
};

export const CTA = {
  id: "contact",
  title: "Let’s build your first automation together.",
  href: BOOK,
  label: "Book a free call",
};

export const BLOG = {
  kicker: "News & Insights",
  title: "News & Insights",
  support:
    "Straightforward articles and guides on AI automation, written for business owners who want results, not buzzwords or hype.",
  posts: [
    {
      slug: "how-ai-automation-saves-time",
      tag: "Article",
      title: "How AI Automation Actually Saves Businesses Time",
      readTime: "2 min read",
      date: "",
      excerpt:
        "Where the hours really disappear — and how automation reclaims them without adding another tool your team ignores.",
      description:
        "How AI automation saves time by cutting handoffs, repeated decisions, and manual document work, starting with one workflow the team will actually use.",
      related: [
        { href: "/blog/signs-you-need-automation", label: "Signs your business needs automation" },
        { href: "/blog/real-roi-behind-ai-automation", label: "The real ROI behind AI automation" },
        { href: "/case-studies/humana", label: "Humana case study" },
      ],
      body: [
        "Most teams don’t need more tools. They need fewer handoffs between the tools they already use. When we audit a business, we look for repeated decisions, delayed handoffs, and places where people are acting as glue between systems.",
        "The hours rarely disappear in one dramatic step. They go in the retype: a fax packet keyed by hand, a status copied from one system into another, a weekly report assembled because two tools do not talk. That is the work automation should take, not a new dashboard nobody opens.",
        "AI fits best where the pattern is clear, the data exists, and the cost of a miss is measurable. Inventory alerts, order exceptions, and reporting packs are common wins. Vague experiments rarely are.",
        "Document work is a clear example from our own delivery. On the Humana engagement, faxed and scanned clinical documents still had to be read and keyed by hand. Vision-language models extracted entities from the document images, and low-confidence fields went to review instead of blocking the batch.",
        "The same rule applies outside healthcare. If a person is the integration between two systems, the first useful automation is usually the handoff, not a new model for its own sake. We start with the workflow, then choose the lightest system that makes it reliable.",
        "Start with one workflow that burns hours every week. Ship something your team will open tomorrow. Then expand. That’s how automation compounds instead of becoming shelfware.",
        "Scope is agreed on the first call and confirmed in writing before build starts. Setup time depends on how many systems need to connect and how clear the workflow already is. We pin that in the brief, then build, launch without freezing daily operations, and keep refining.",
      ],
    },
    {
      slug: "signs-you-need-automation",
      tag: "Guide",
      title: "Signs Your Business Needs Automation Now",
      readTime: "2 min read",
      date: "",
      excerpt:
        "A practical checklist for spotting bottlenecks that are costing you time before they become hiring problems.",
      description:
        "A practical checklist for founders: repeated exceptions, retyped data, and meetings that only reconcile numbers are signs a workflow is ready for automation.",
      related: [
        { href: "/blog/why-automation-projects-fail", label: "Why most automation projects fail early" },
        { href: "/blog/inside-our-process", label: "Inside our process" },
        { href: "/case-studies", label: "Case studies" },
      ],
      body: [
        "If the same exception hits your inbox every morning, that’s not a people problem — it’s a systems gap. Hiring more operators to babysit broken handoffs only scales the pain.",
        "Watch for delayed status updates, retyped data between tools, and meetings that exist only to reconcile numbers. Those are automation candidates. They are not proof that the team needs another AI seat.",
        "Another sign is a queue that only one person understands. When the process lives in someone’s memory, every absence becomes a delay. Automation helps only after the trigger, the owner, and the finished state are written down.",
        "Look at documents that arrive as images or messy packets. If staff still read, interpret, and retype fields, the bottleneck is the intake path. Our Humana work followed that pattern: vision-language models read the document images and pulled the fields teams previously typed.",
        "A third sign is a product or operations flow split across tools that do not share a record. Outroom exists because event hosts were stitching ticketing, payments, branded pages, and check-in together. One platform is useful when the split itself is the cost.",
        "When you can name the owner, the trigger, and the outcome of a workflow, you’re ready to automate it. If you can’t, fix ownership first. We use the first call to check whether AI actually fits that workflow, and we say so if it does not.",
        "Public work so far includes healthcare document intake, a BFSI finance and compliance product, and our own event platform. Other industries start the same way: name the workflow, check the data, and only then decide what to build.",
      ],
    },
    {
      slug: "real-roi-behind-ai-automation",
      tag: "Article",
      title: "The Real ROI Behind AI Automation Projects",
      readTime: "2 min read",
      date: "",
      excerpt:
        "How we measure hours saved, error reduction, and time-to-value — without vanity metrics.",
      description:
        "How Trilolabs measures automation ROI: hours returned, fewer errors, and a tighter cycle from request to done, baselined before launch and checked after.",
      related: [
        { href: "/blog/how-ai-automation-saves-time", label: "How AI automation saves time" },
        { href: "/case-studies/neurasix", label: "Neurasix case study" },
        { href: "/case-studies/humana", label: "Humana case study" },
      ],
      body: [
        "ROI shows up as hours returned to the team, fewer stockouts or tickets, and faster cycles from request to done. We baseline those before launch so the win isn’t a feeling.",
        "A useful baseline is ordinary. Count how long the current path takes, how often it is redone, and who has to touch it. If those numbers are not written down, the later claim of savings will not survive a serious question.",
        "Tight scope is what makes a project measurable. Bloated “AI platforms” that try to do everything rarely do. One workflow with a named owner can be checked. A company-wide promise cannot.",
        "The measure has to match the work. On document intake, the useful change is structured fields instead of hand keying, plus a review path for ambiguous extractions. On a BFSI product such as Neurasix, the useful change is a cited answer a finance or compliance team can check before they use it.",
        "We do not publish studio-wide savings totals. Those figures are not verified, and a single number would not describe a specific engagement. The honest report is the baseline for that workflow, the result after launch, and what still needs a person.",
        "Pick one workflow, ship it, measure it, then expand. Long pilots that never ship never pay back. Pricing follows the same rule: scope is agreed on the call and confirmed in writing before work starts.",
        "After launch we keep refining. A system that saves time in week one can drift when tools or rules change. ROI is a habit of measurement, not a slide produced at kickoff.",
      ],
    },
    {
      slug: "why-automation-projects-fail",
      tag: "Article",
      title: "Why Most Automation Projects Fail Early",
      readTime: "2 min read",
      date: "",
      excerpt:
        "The usual traps: wrong scope, no owner, and systems nobody opens after launch day.",
      description:
        "Why automation projects stall: scope that tries to cover the whole company, no owner after go-live, and a launch the operators were never trained to use.",
      related: [
        { href: "/blog/inside-our-process", label: "Inside our process" },
        { href: "/blog/signs-you-need-automation", label: "Signs your business needs automation" },
        { href: "/blog/what-businesses-get-wrong-about-ai", label: "What businesses get wrong about AI tools" },
      ],
      body: [
        "Projects fail when nobody owns the workflow after go-live, or when the first build tries to automate the entire company at once.",
        "Wrong scope usually looks ambitious. The brief lists every painful step, every integration, and a model that should “handle exceptions.” The first release then has no clear finish line, so it never reaches the people who do the work.",
        "Another trap is skipping training. If operators don’t trust the new path, they’ll keep the old spreadsheet alive in parallel. Two paths mean the automation is optional, and optional systems lose.",
        "Ownership has to be named before build. If three people partly own a process, the automation will amplify the confusion. We ask who opens the system tomorrow, who reviews the exceptions, and who decides when the workflow has changed.",
        "Launch also fails when daily operations have to stop for the rollout. We test and roll out carefully so the new path does not freeze the old one on day one. Then we train in the real tools, not in a slide about the tools.",
        "We keep scope narrow, assign an owner, and train in the real tools — so the system stays in use after launch. After that, refinement is part of the work. Tools change, and a system nobody updates becomes the next spreadsheet.",
        "If a project is already stuck, the recovery is usually smaller scope, a named owner, and a baseline. It is rarely a larger model. The first call is the right place to say that plainly.",
      ],
    },
    {
      slug: "inside-our-process",
      tag: "Guide",
      title: "Inside Our Process: From Audit To Automation",
      readTime: "2 min read",
      date: "",
      excerpt:
        "How discovery works, how we choose what to build first, and how we hand systems back to your team.",
      description:
        "How Trilolabs runs an automation engagement: discovery and audit, a scoped build, a careful launch, then training and refinement the team can run after launch.",
      related: [
        { href: "/case-studies/humana", label: "Humana case study" },
        { href: "/case-studies/neurasix", label: "Neurasix case study" },
        { href: "/case-studies/outroom", label: "Outroom case study" },
        { href: "/book-a-call", label: "Book a call" },
      ],
      body: [
        "Discovery maps the workflows, finds the painful steps, and ranks automations by the work they return and the risk they reduce.",
        "We start by asking where the work actually sits, what is worth automating, and what we will not touch. Setup time depends on how many systems need to connect and how clear the workflow already is. We pin that on the first call and put it in the brief before build starts.",
        "The first build is the highest-value path we can ship without freezing daily operations. We do not start with a platform for every department. We start with one workflow, a named owner, and a result the team can check.",
        "Build and rollout follow — integrations, tests, and a launch that doesn’t freeze daily ops. Testing is part of the launch, not a phase we skip to look faster. The system has to survive the real documents, the real exceptions, and the people who will use it.",
        "The case work shows the same shape in different domains. Humana needed entity extraction from fax and scan images, with low-confidence fields routed for review. Neurasix needed a BFSI product Trilolabs builds and runs end to end, with cited answers. Outroom is our own event platform, from publish to door check-in.",
        "After launch we train and refine. The goal is a system your team runs without us hovering. Ongoing support means adjusting the automation when tools or needs change, not disappearing after go-live.",
        "The engagement stays one-to-one. Scope is agreed on the call and confirmed in writing before work starts. If AI is the wrong fit for the workflow, that is a useful outcome of discovery, and we say so before anyone builds.",
      ],
    },
    {
      slug: "what-businesses-get-wrong-about-ai",
      tag: "Insights",
      title: "What Businesses Get Wrong About AI Tools",
      readTime: "2 min read",
      date: "",
      excerpt:
        "Buying another AI seat isn’t a strategy. Connecting the work you already do is.",
      description:
        "Buying another AI seat is not a strategy. Connect the workflow you already run, name an owner, and ship the lightest system the team will actually use.",
      related: [
        { href: "/blog/how-ai-automation-saves-time", label: "How AI automation saves time" },
        { href: "/case-studies/outroom", label: "Outroom case study" },
        { href: "/blog/why-automation-projects-fail", label: "Why most automation projects fail early" },
      ],
      body: [
        "Buying seats for the latest AI product feels productive. Connecting the messy middle of your stack usually isn’t glamorous — and that’s where the time actually goes.",
        "A seat does not know your trigger, your exception path, or the system of record. People still copy the answer into the tool that actually runs the business. The time was never in the chat window. It was in the handoff after it.",
        "Tools don’t fix unclear ownership. If three people “kind of” own a process, automation will amplify the confusion. The model can produce a fluent answer and still leave nobody responsible for using it.",
        "Another mistake is treating every AI job as a chatbot. Some work is document intake, where the useful system reads images and returns structured fields. Some work is a product, where Trilolabs owns the models, the workspace, and the delivery. Some work is an operations platform, like Outroom, where publish, payment, and check-in have to live together.",
        "Start with the workflow, not the model. Then pick the lightest automation that makes that workflow reliable. If a rule or a simple integration solves it, that is a better result than a larger model nobody trusts.",
        "We also avoid promising a timeline or a savings figure before the workflow is clear. Setup depends on the systems involved. Scope is agreed on the call and confirmed in writing before work starts.",
        "The practical test is simple. After launch, does the team open the new path on a normal day, and can they check the result? If not, the tool was the wrong purchase, however current the model was.",
      ],
    },
  ],
};

export const BOOK_CALL = {
  title: "Book a call",
  support:
    "Not a sales pitch — just a real conversation about where automation actually makes sense for your business.",
  services: [
    "Workflow Analysis",
    "System Build",
    "Automation Launch",
    "Ongoing Optimization",
    "Not Sure Yet",
  ],
  fields: {
    name: "Full Name",
    email: "Email Address",
    service: "What services are you interested in?",
    message: "Message",
    submit: "Book a call",
  },
};

export const FOOTER = {
  tag: "SaaS & AI studio",
  columns: [
    {
      label: "Navigate",
      links: [
        { href: "/", label: "Home" },
        { href: "/about-us", label: "Who we are" },
        { href: "/#process", label: "Process" },
        { href: "/#services", label: "Services" },
      ],
    },
    {
      label: "Pages",
      links: [
        { href: "/about-us", label: "About us" },
        { href: "/case-studies", label: "Case Studies" },
        { href: "/blog", label: "Articles" },
        { href: BOOK, label: "Book a call" },
      ],
    },
    {
      label: "Company",
      links: [
        { href: "/#why", label: "Why us?" },
        { href: "/privacy", label: "Privacy" },
        { href: "/terms", label: "Terms" },
      ],
    },
    {
      label: "Connect",
      links: [
        { href: "mailto:info@trilolabs.com", label: "info@trilolabs.com" },
        { href: BOOK, label: "Book a call" },
      ],
    },
  ],
};
