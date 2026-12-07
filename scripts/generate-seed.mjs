import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const manifest = JSON.parse(
  fs.readFileSync(path.join(ROOT, "scripts", "asset-manifest.json"), "utf8")
);

function titleFromScreen(file) {
  return file
    .replace(/\.webp$/, "")
    .replace(/^\d+-/, "")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function buildProducts() {
  const specs = [
    {
      key: "vaultpulse",
      index: "01",
      eyebrow: "FINOPS & AI GOVERNANCE",
      title: "VaultPulse",
      tagline: "Real-time AI token telemetry & SaaS spend governance.",
      description:
        "Real-time AI token telemetry, idle SaaS seat reclamation, and automated renewal alerts.",
      targetBuyer: "VP Finance, CTOs, and IT/FinOps leads at 25–500 person startups and digital agencies",
      pricing: "$149 – $499 / month (flat tiers by headcount)",
      painPoint:
        "Modern teams stack dozens of per-seat SaaS subscriptions alongside unpredictable LLM API bills (OpenAI, Anthropic, Gemini). Finance leaders face silent auto-renewals, runaway agent token loops, and unsanctioned Shadow AI card spend.",
      capabilities: [
        "Live LLM API spend telemetry with hourly circuit-breaker throttling for runaway loops",
        "Okta SCIM & Google Workspace idle seat detection with one-click license reclamation",
        "30/60/90-day contract renewal calendar with opt-out cutoff reminders",
        "Shadow AI Radar detecting unapproved AI tools from corporate cards and OAuth grants",
        "Department budget caps and real-time Slack anomaly webhooks",
      ],
      visualArchitecture:
        "High-Density Dark Obsidian Telemetry (#090C12 canvas, #111622 elevated panels, #3B82F6 cobalt & #14B8A6 teal accents)",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Supabase", "Plaid / Stripe", "Okta SCIM"],
    },
    {
      key: "proofgrid",
      index: "02",
      eyebrow: "COMPLIANCE & TRUST",
      title: "ProofGrid",
      tagline: "Automated SOC 2 readiness & cited AI security RFP autopilot.",
      description:
        "Automated SOC 2 readiness, cited AI security RFP autopilot, and branded trust portals.",
      targetBuyer: "Seed-to-Series A B2B SaaS founders, security leads, and software agencies",
      pricing: "$199 – $499 / month flat (zero per-questionnaire upsells)",
      painPoint:
        "Enterprise buyers demand SOC 2 Type II readiness and 150-question security spreadsheets before signing contracts, yet legacy GRC platforms average $20,000+/year with steep add-ons.",
      capabilities: [
        "Continuous hourly control monitoring across AWS, GitHub, Okta, and Google Workspace",
        "Split-screen AI Security RFP Autopilot with exact policy & live-control citations",
        "Immutable SHA-256 timestamped Evidence Vault with one-click auditor ZIP export",
        "Self-serve branded Trust Center with automated NDA-gated SOC 2 report sharing",
        "Subprocessor & third-party Vendor Risk Register plus employee policy sign-offs",
      ],
      visualArchitecture:
        "Trust-First Architectural White & Deep Indigo (#F8FAFC canvas, #1E1B4B deep indigo sidebar, #10B981 emerald verification badges)",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "AWS / GitHub / Okta SDKs", "RAG Citation Engine"],
    },
    {
      key: "fieldflow",
      index: "03",
      eyebrow: "VERTICAL FIELD OPS",
      title: "FieldFlow",
      tagline: "Voice-to-quote estimating, crew dispatch & instant SMS tap-to-pay.",
      description:
        "Voice-to-quote estimating, crew dispatch timelines, and instant SMS tap-to-pay for trades.",
      targetBuyer: "HVAC, solar, plumbing, electrical, and home-service SMB owners",
      pricing: "$79 – $199 / month per crew",
      painPoint:
        "Local trade businesses lose 10–15 hours weekly chasing manual quotes, scheduling vans, and following up on unpaid invoices because legacy field-service ERPs are bloated on job sites.",
      capabilities: [
        "Drag-free single-tap Crew Dispatch Timeline for multi-van scheduling",
        "Voice-to-Quote AI Builder turning a 30-second tech voice note into an itemized quote",
        "Instant SMS/WhatsApp tap-to-approve quote cards with Apple Pay deposit checkout",
        "Sun-readable offline-first technician mobile app with photo checklists & Tap-to-Pay",
        "Automated arrival texts, review boosters, and two-way QuickBooks Online sync",
      ],
      visualArchitecture:
        "High-Contrast Slate & Emerald Field Ops (#F1F5F9 canvas, #0F172A top navbar, #059669 emerald actions)",
      techStack: ["Next.js", "React Native (Expo)", "Whisper Voice AI", "Stripe Terminal", "Twilio SMS"],
    },
    {
      key: "signaldock",
      index: "04",
      eyebrow: "PRODUCT INTELLIGENCE",
      title: "SignalDock",
      tagline: "Revenue-weighted customer feedback clustering & churn drift radar.",
      description:
        "Revenue-weighted customer feedback clustering, churn drift alerts, and closed-loop roadmaps.",
      targetBuyer: "Product managers, founders, and CS leaders at B2B SaaS and DTC brands",
      pricing: "$49 – $149 / month",
      painPoint:
        "Customer complaints and feature requests scatter across Intercom, Slack Connect, Zoom calls, and G2 reviews—causing teams to build low-impact features while high-ARR accounts quietly churn.",
      capabilities: [
        "Automatic feedback ingestion from Intercom, Slack Connect, Zoom/Gong, and G2",
        "Stripe MRR/ARR domain matching so every feature theme is ranked by real revenue",
        "Churn Risk Radar flagging negative sentiment drift 30+ days before renewal",
        "Verbatim evidence drawers linking AI themes to exact tickets and call timestamps",
        "Closed-loop changelog that automatically emails requesting customers when features ship",
      ],
      visualArchitecture:
        "Warm Editorial Alabaster Workspace (#FAF9F5 canvas, #F3F1EA soft rail, #18181B charcoal ink, #EA580C terracotta focal accent)",
      techStack: ["Next.js", "TypeScript", "pgvector", "Stripe API", "Intercom / Slack / Linear Webhooks"],
    },
    {
      key: "relaydesk",
      index: "05",
      eyebrow: "CLIENT PORTALS & OPS",
      title: "RelayDesk",
      tagline: "White-label client portals, async walkthroughs & milestone billing.",
      description:
        "White-label client portals, async video walkthroughs, and milestone-triggered billing for agencies.",
      targetBuyer: "Web design, branding, software engineering, and performance marketing agencies",
      pricing: "$59 – $149 / month (custom domain included on Pro)",
      painPoint:
        "Agencies lose client clarity when deliverables, approvals, Figma prototypes, and invoices are scattered across Slack, WhatsApp, email threads, and Drive folders.",
      capabilities: [
        "Custom-domain white-label client portals (portal.youragency.com) with zero branding",
        "Formal timestamped Deliverable Sign-Off Queue with embedded Figma & staging previews",
        "Async video walkthroughs with AI chapters and stakeholder view tracking",
        "Transparent monthly retainer hour/credit tracker eliminating scope disputes",
        "Automatic Stripe milestone invoicing triggered the moment a client approves a phase",
      ],
      visualArchitecture:
        "Minimalist Gallery-White Swiss Portal (#FFFFFF canvas, #E5E7EB hairlines, #111827 crisp CTAs, #6366F1 active state)",
      techStack: ["Next.js App Router", "Cloudflare for SaaS", "Stripe Invoicing", "Video Embeds"],
    },
    {
      key: "voicebook-ai",
      index: "06",
      eyebrow: "VOICE AI & BOOKING",
      title: "VoiceBook AI",
      tagline: "24/7 natural-voice clinic receptionist & missed-call recovery.",
      description:
        "24/7 natural-voice clinic receptionist, instant EHR calendar booking, and missed-call SMS recovery.",
      targetBuyer: "Dental clinics, med-spas, physiotherapy practices, and boutique salons",
      pricing: "$99 – $299 / month + outcome tier",
      painPoint:
        "Local clinics miss 20–35% of inbound phone calls during peak hours and after closing—losing high-value new patients while front-desk staff burn out on repetitive rescheduling.",
      capabilities: [
        "24/7 natural-voice AI receptionist picking up in under 1 second",
        "Two-way real-time calendar booking synced with Dentrix, JaneApp, and Google Calendar",
        "4-second automated SMS & WhatsApp text-back when phone lines overflow",
        "Instant warm transfer to front-desk staff with live call summary for urgent triage",
        "Plain-English FAQ & voice persona controls plus monthly captured-revenue analytics",
      ],
      visualArchitecture:
        "Calm Human-Centered Clinical Desk (#F4F7F8 mist canvas, #FFFFFF cards, #0D9488 clinical teal accents)",
      techStack: ["Next.js", "Twilio Voice", "Realtime Voice AI", "Google Calendar API", "WhatsApp Business API"],
    },
  ];

  return specs.map((spec) => {
    const assets = manifest.products[spec.key] || { showcase: "", screens: [] };
    return {
      id: `prod-${spec.key}`,
      slug: spec.key,
      index: spec.index,
      eyebrow: spec.eyebrow,
      title: spec.title,
      tagline: spec.tagline,
      description: spec.description,
      targetBuyer: spec.targetBuyer,
      pricing: spec.pricing,
      painPoint: spec.painPoint,
      capabilities: spec.capabilities,
      visualArchitecture: spec.visualArchitecture,
      techStack: spec.techStack,
      showcaseImage: assets.showcase || assets.screens?.[0]?.path || "",
      screens: (assets.screens || []).map((s) => ({
        title: titleFromScreen(s.file),
        src: s.path,
      })),
      liveUrl: "https://www.brivyasols.live/products",
      status: "published",
    };
  });
}

function makeGallery(images) {
  return (images || []).map((src) => {
    const file = path.basename(src);
    return {
      src,
      label: titleFromScreen(file),
    };
  });
}

function buildProjects() {
  const projects = [];
  const webFolders = manifest.categories["web-development"].folders;
  const aiFolders = manifest.categories["ai-business-automation"].folders;
  const cloudFolders = manifest.categories["cloud-technology-solutions"].folders;
  const addonFiles = manifest.categories["google-addons-development"].rootFiles;
  const gadsFiles = manifest.categories["google-ads"].rootFiles;
  const metaFiles = manifest.categories["meta-ads"].rootFiles;

  // 1. Flagship hero project: Auralis Studio One (from web-development/premium)
  const auralisImgs = webFolders["premium"]?.images || [];
  projects.push({
    id: "web-auralis-studio-one",
    slug: "auralis-studio-one",
    title: "Auralis Studio One",
    subtitle: "Planar Magnetic Acoustic Flagship · WebGL Product Storytelling",
    categoryId: "web-development",
    categoryLabel: "Web Development & Custom Software",
    year: "2026",
    role: "Lead Architect & Full-Stack Engineer",
    clientOrContext: "Flagship Interactive Product Showcase",
    summary:
      "Scroll-choreographed WebGL flagship site combining high-contrast editorial typography with real-time 3D acoustic chamber disassembly.",
    problem:
      "Hardware brands struggle to communicate internal acoustic engineering through static product photography alone.",
    solution:
      "Built a multi-chapter interactive showcase with GSAP ScrollTrigger camera transitions, exploded internal geometry views, and sub-second store checkout.",
    architectureNotes: [
      "Progressive 3D stage synchronization locked to native scroll progress",
      "Modular CSS token architecture with strict contrast calibration",
      "Seamless handoff from editorial storytelling into hardware cart & checkout",
    ],
    stack: ["Next.js", "TypeScript", "GSAP ScrollTrigger", "Three.js / WebGL", "CSS Modules"],
    metrics: [
      { label: "Story Chapters", value: "07" },
      { label: "Target Frame Rate", value: "60 FPS" },
    ],
    coverImage: auralisImgs[0] || "/images/projects/web-development/premium/01-01-hero-webgl-reveal.webp",
    gallery: makeGallery(auralisImgs),
    featuredOnHome: true,
    featuredOrder: 1,
    status: "published",
    kind: "concept",
  });

  const webCatalog = [
    {
      folder: "premium (10)",
      slug: "veloce-gt-x-prototype",
      title: "Veloce GT-X Prototype",
      subtitle: "1,940 HP Electric Hypercar · Interactive 3D & CFD Telemetry",
      role: "Interactive Web & 3D Systems Engineer",
      summary:
        "Cinematic automotive engineering portal featuring scroll-driven aerodynamic storytelling, exploded powertrain anatomy, and telemetry inspection.",
      stack: ["Next.js", "Three.js", "GSAP ScrollTrigger", "TypeScript"],
      featuredOnHome: true,
      featuredOrder: 2,
      kind: "concept",
    },
    {
      folder: "college web",
      slug: "riphah-international-college-kot-momin",
      title: "Riphah International College (Kot Momin)",
      subtitle: "Institutional Admissions, Academics & Campus Portal",
      role: "Full-Stack Web Developer",
      clientOrContext: "Riphah International College — Kot Momin Campus",
      summary:
        "Complete academic and admissions web portal built for Riphah International College Kot Momin Campus with quick admission workflows, campus facilities, and direct call/WhatsApp routing.",
      stack: ["Next.js", "React", "Responsive UI", "Admissions Funnel"],
      featuredOnHome: true,
      featuredOrder: 3,
      kind: "client",
    },
    {
      folder: "payment API",
      slug: "payrail-developer-api-console",
      title: "PayRail Developer API Console",
      subtitle: "Interactive Request Builder, Auth & Webhook Telemetry",
      role: "Full-Stack & API Systems Engineer",
      summary:
        "Developer-grade payment API workbench with live JSON request builders, Bearer authentication headers, webhook configuration, and trace logs.",
      stack: ["TypeScript", "Next.js", "REST APIs", "Webhook Engine", "PostgreSQL"],
      featuredOnHome: true,
      featuredOrder: 4,
      kind: "concept",
    },
    {
      folder: "realtime backend dashboards",
      slug: "streamvault-event-processing-console",
      title: "StreamVault Event Processing Console",
      subtitle: "Real-Time Stream Topology, Schema Registry & DLQ Monitor",
      role: "Backend & Systems Architect",
      summary:
        "High-density real-time streaming operations console visualizing Kafka-style topics, consumer groups, schema versions, and dead-letter queues.",
      stack: ["Next.js", "TypeScript", "Event Streams", "PostgreSQL", "Observability"],
      featuredOnHome: true,
      featuredOrder: 6,
      kind: "concept",
    },
    {
      folder: "realtime backend dashboards (2)",
      slug: "tenantcore-backend-ops-console",
      title: "TenantCore Backend Ops Console",
      subtitle: "Multi-Tenant RBAC, API Routes & Background Job Queues",
      role: "Backend Systems Engineer",
      summary:
        "Multi-tenant backend operations panel with service health telemetry, role-based access control policies, worker queues, and live logs.",
      stack: ["Node.js", "TypeScript", "PostgreSQL", "RBAC", "Redis Queues"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "premium (2)",
      slug: "monolith-fjord-residence",
      title: "Monolith Fjord Residence 04",
      subtitle: "Architectural Spatial Showcase · Cantilevered Residence",
      role: "Creative & Frontend Engineer",
      summary:
        "Architectural showcase blending dark Nordic photography, 3D floorplan inspection, and material studies for a fjordside concrete residence.",
      stack: ["Next.js", "WebGL", "GSAP", "Editorial Typography"],
      featuredOnHome: true,
      featuredOrder: 7,
      kind: "concept",
    },
    {
      folder: "premium (3)",
      slug: "orbita-vanguard-mk-iv",
      title: "Orbita Vanguard MK-IV",
      subtitle: "Reusable Spacecraft Telemetry & Propulsion Showcase",
      role: "Frontend & 3D Interaction Engineer",
      summary:
        "Aerospace-grade interactive website demonstrating staged combustion systems, mission manifests, and real-time orbital telemetry views.",
      stack: ["Next.js", "Three.js", "GSAP", "TypeScript"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "premium (4)",
      slug: "nocturne-extrait-07",
      title: "Nocturne Extrait N°07",
      subtitle: "Luxury Fragrance Atelier · Volumetric Shadow & Typography",
      role: "Frontend & Motion Engineer",
      summary:
        "High-contrast editorial e-commerce concept built around dramatic chiaroscuro lighting, macro craftsmanship chapters, and bespoke reservation.",
      stack: ["Next.js", "GSAP", "CSS Modules", "TypeScript"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "premium (5)",
      slug: "kineta-k7-surgical-robotics",
      title: "Kineta K-7 Surgical & Lab",
      subtitle: "7-DOF Robotics Kinematics & Actuator Configurator",
      role: "Interactive Systems Engineer",
      summary:
        "Cleanroom industrial robotics interface demonstrating 4 kHz torque feedback, exploded actuator geometry, and precision specs.",
      stack: ["Next.js", "Three.js", "TypeScript", "Telemetry UI"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "premium (6)",
      slug: "terra-glacial-sanctuary",
      title: "Terra Glacial Sanctuary",
      subtitle: "Arctic Topography & Expedition Booking Experience",
      role: "Frontend & WebGL Engineer",
      summary:
        "3D topographic expedition showcase in the Lyngen Alps combining terrain exploration with seasonal lodge reservations.",
      stack: ["Next.js", "Three.js", "GSAP", "TypeScript"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "premium (7)",
      slug: "forma-atelier-milano",
      title: "Forma Atelier Milano",
      subtitle: "Architectural Furniture & Travertine Joinery Showcase",
      role: "Editorial Frontend Engineer",
      summary:
        "Warm architectural gallery experience highlighting walnut and Roman travertine furniture with macro craftsmanship chapters.",
      stack: ["Next.js", "GSAP", "Editorial Serif", "TypeScript"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "premium (8)",
      slug: "solaris-mf100-cinema",
      title: "Solaris MF-100 Cinema",
      subtitle: "100MP Medium Format Optical Stack Showcase",
      role: "Frontend & 3D Engineer",
      summary:
        "Optical engineering flagship site inspecting an 11-element lens stack, 16-bit cinema RAW pipeline, and machined hardware specs.",
      stack: ["Next.js", "Three.js", "GSAP", "TypeScript"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "premium (9)",
      slug: "chronos-geneve-cal-09",
      title: "Chronos Genève Cal. 09",
      subtitle: "Skeleton Tourbillon Horology & Exploded Caliber View",
      role: "Creative Systems Engineer",
      summary:
        "Precision horology presentation featuring exploded titanium caliber inspection and private salon reservation flows.",
      stack: ["Next.js", "WebGL", "GSAP", "TypeScript"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "web1",
      slug: "homexa-kuwait-maintenance",
      title: "Homexa Kuwait Maintenance",
      subtitle: "Certified Appliance & HVAC Service Platform (Kuwait)",
      role: "Full-Stack Web Developer",
      clientOrContext: "Homexa · Kuwait Service Operations",
      summary:
        "Conversion-focused multilingual service website built for Homexa in Kuwait with 45-minute dispatch positioning and direct WhatsApp lead routing.",
      stack: ["Next.js", "Tailwind CSS", "WhatsApp Conversion", "SEO"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "client",
    },
    {
      folder: "web2",
      slug: "mt-enterprise-cooling-systems",
      title: "MT Enterprise Cooling & Repair",
      subtitle: "Commercial Chiller & Freezer Repair Web Platform",
      role: "Full-Stack Developer & Growth Engineer",
      clientOrContext: "MT Enterprise",
      summary:
        "High-intent commercial refrigeration service site paired with 24/7 dispatch routing and high-converting search ad landing flows.",
      stack: ["React", "Next.js", "Conversion Architecture", "Google Ads"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "client",
    },
    {
      folder: "web5",
      slug: "sultan-travel-uae-visa-hub",
      title: "Sultan Travel & Tourism — UAE Visa Hub",
      subtitle: "UAE 2-Year Freelance & Residence Visa Portal",
      role: "Full-Stack Web Developer",
      clientOrContext: "Sultan Travel & Tourism",
      summary:
        "Dedicated UAE residency and freelance visa application portal featuring eligibility walkthroughs, pricing transparency, and application intake.",
      stack: ["Next.js", "TypeScript", "Vercel", "Lead Intake"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "client",
    },
    {
      folder: "wen4",
      slug: "dall-travel-tourism-executive-portal",
      title: "DALL Travel & Tourism LLC",
      subtitle: "Executive UAE Relocation & Freelance Residency Portal",
      role: "Full-Stack Web Developer",
      clientOrContext: "DALL Travel & Tourism LLC",
      summary:
        "Corporate UAE residency platform engineered for freelance permits, family union workflows, and direct consultation scheduling.",
      stack: ["Next.js", "TypeScript", "Conversion UI", "WhatsApp Routing"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "client",
    },
    {
      folder: "API booking dashboard",
      slug: "bookwell-marketplace-booking-platform",
      title: "Bookwell Web Application",
      subtitle: "Multi-Provider Appointment Marketplace & Scheduling Engine",
      role: "Full-Stack Engineer",
      summary:
        "Appointment marketplace with real-time slot availability, provider profiles, booking workflows, and administrative dashboards.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "REST API"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "01_Boutique_Hotel_Website",
      slug: "hotel-solenne-mallorca",
      title: "Hotel Solenne",
      subtitle: "Editorial Hospitality Website & Suite Availability Engine",
      role: "Full-Stack Web Engineer",
      summary:
        "Editorial coastal retreat website with live check-in availability bar, suite showcases, dining experiences, and direct reservation flows.",
      stack: ["Next.js", "TypeScript", "Editorial UI"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "02_Dental_Clinic_Website",
      slug: "northshore-dental-studio",
      title: "Northshore Dental Studio",
      subtitle: "Clinical Healthcare Web Presence & Booking Experience",
      role: "Full-Stack Web Developer",
      summary:
        "Patient-first dental studio platform presenting treatments, practitioner credentials, patient journeys, and appointment intake.",
      stack: ["Next.js", "TypeScript", "Accessible HTML"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "03_Home_Renovation_Website",
      slug: "oakridge-builders",
      title: "Oakridge Builders",
      subtitle: "Architectural Remodeling & Project Showcase Platform",
      role: "Web Engineer",
      summary:
        "Craft-driven residential remodeling website featuring before/after project portfolios, service scopes, and estimate requests.",
      stack: ["Next.js", "React", "Responsive Grid"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "02_Fleet_Field_Service_Platform",
      slug: "dispatchgrid-fleet-platform",
      title: "DispatchGrid Field Platform",
      subtitle: "Fleet Routing, Job Assignments & Field Ops Web App",
      role: "Full-Stack Engineer",
      summary:
        "Operations platform coordinating field technicians, service schedules, dispatch queues, and customer status portals.",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Real-Time Sync"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "01_Ecommerce_Speed_Optimization",
      slug: "perflab-core-web-vitals-audit",
      title: "PerfLab Lighthouse & CWV Audit",
      subtitle: "E-Commerce Core Web Vitals & Bundle Optimization Workbench",
      role: "Performance Engineer",
      summary:
        "Diagnostic optimization console tracking LCP, INP, CLS, and asset delivery improvements across storefronts.",
      stack: ["Lighthouse", "Core Web Vitals", "Next.js Optimization"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "premium e commerce (2)",
      slug: "atelier-kova-online-store",
      title: "Atelier Kova Online Store",
      subtitle: "Editorial Fashion E-Commerce · 5-Step Checkout Architecture",
      role: "Full-Stack E-Commerce Engineer",
      summary:
        "Tailored ready-to-wear online storefront with lookbook collection filtering, product detail sizing, persistent bag, and checkout.",
      stack: ["Next.js", "TypeScript", "Stripe", "E-Commerce"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
    {
      folder: "premium e commerce (3)",
      slug: "vela-botanicals-store",
      title: "Vela Botanicals Online Store",
      subtitle: "Skincare DTC Storefront & Formulation Catalog",
      role: "Full-Stack E-Commerce Engineer",
      summary:
        "Warm minimalist DTC skincare storefront covering ingredient transparency, regimen bundles, cart drawer, and checkout.",
      stack: ["Next.js", "TypeScript", "Headless Commerce"],
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
    },
  ];

  for (const item of webCatalog) {
    const imgs = webFolders[item.folder]?.images || [];
    if (imgs.length === 0) continue;
    projects.push({
      id: `web-${item.slug}`,
      slug: item.slug,
      title: item.title,
      subtitle: item.subtitle,
      categoryId: "web-development",
      categoryLabel: "Web Development & Custom Software",
      year: "2026",
      role: item.role,
      clientOrContext: item.clientOrContext || "Brivya Solutions Portfolio Showcase",
      summary: item.summary,
      problem:
        "Businesses and product teams require fast, bespoke web architecture that communicates credibility within seconds rather than generic template layouts.",
      solution:
        "Engineered a tailored responsive interface backed by clean TypeScript state management, structured data flows, and optimized asset delivery.",
      architectureNotes: [
        "Componentized Next.js App Router layout with strict typography scale",
        "Optimized WebP asset pipeline with zero layout shift",
        "Accessible semantic HTML and responsive viewport behavior",
      ],
      stack: item.stack,
      metrics: [{ label: "Captured Views", value: String(imgs.length).padStart(2, "0") }],
      coverImage: imgs[0],
      gallery: makeGallery(imgs),
      featuredOnHome: item.featuredOnHome,
      featuredOrder: item.featuredOrder,
      status: "published",
      kind: item.kind,
    });
  }

  // 2. AI & Business Automation projects (27 folders)
  const aiCatalog = [
    {
      folder: "AI agents",
      slug: "vantage-rev-revenue-agent",
      title: "Vantage Rev — Autonomous Revenue Agent",
      subtitle: "Account Research Dossiers, Buying Signals & Outbound Orchestration",
      featuredOnHome: true,
      featuredOrder: 5,
      summary:
        "Autonomous B2B revenue intelligence agent combining live funding/hiring signal feeds, multi-provider enrichment, and gated CRM sequences.",
    },
    {
      folder: "AI agents (2)",
      slug: "relay-cx-autonomous-support",
      title: "Relay CX — Autonomous Support Agent",
      subtitle: "Policy-Grounded Ticket Resolution & Human Escalation Gates",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Multi-channel AI support agent handling billing, SSO, and refund intents with confidence thresholds and human approval gates.",
    },
    {
      folder: "AI agents (3)",
      slug: "kestrel-ops-sre-agent",
      title: "Kestrel Ops — Autonomous SRE Agent",
      subtitle: "Incident Root-Cause Triage, Trace Inspection & PR Synthesis",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Production incident response agent monitoring Kubernetes P99 latency, correlating traces, and opening gated remediation PRs.",
    },
    {
      folder: "bussiness automations",
      slug: "flowforge-workflow-engine",
      title: "FlowForge Engine — Workflow Studio",
      subtitle: "Visual Trigger-to-ERP Automation Canvas & Execution Traces",
      featuredOnHome: true,
      featuredOrder: 8,
      summary:
        "Deterministic visual workflow engine linking Stripe webhooks, PostgreSQL enrichment, Slack approval gates, and NetSuite ERP writes.",
    },
    {
      folder: "bussiness automations (2)",
      slug: "axiomrpa-bot-orchestrator",
      title: "AxiomRPA Cloud — Bot Fleet Orchestrator",
      subtitle: "Unattended VM Fleet Monitor, Work Queues & SLA Governance",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Enterprise RPA fleet orchestration plane supervising unattended finance, EDI, and OCR document bots across pools.",
    },
    {
      folder: "bussiness automations (3)",
      slug: "ledgerflow-ap-automation",
      title: "LedgerFlow AP — 3-Way Invoice Match",
      subtitle: "OCR Invoice Extraction, Approval Matrix & ERP Batch Sync",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Touchless accounts payable automation matching vendor invoices against purchase orders and receipts with controller sign-off queues.",
    },
    {
      folder: "bussiness automations (4)",
      slug: "processlens-iq-mining",
      title: "ProcessLens IQ — Process Mining",
      subtitle: "Order-to-Cash Event Graph, Bottleneck ROI & Conformance Audit",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Process intelligence engine reconstructing ERP event logs to uncover rework loops, cycle-time variance, and automation opportunities.",
    },
    {
      folder: "05_Helix_Digital_Health",
      slug: "helix-digital-health-portal",
      title: "Helix Digital Health",
      subtitle: "Biomarker Patient Portal & Telehealth Care Plans",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Digital health platform pairing patient biomarker portals with structured telehealth care plans and clinic onboarding.",
    },
    {
      folder: "AI assistances",
      slug: "ecommerce-shopping-assistant",
      title: "Loom Concierge — E-Commerce AI Assistant",
      subtitle: "Live Chat Inbox, Knowledge Grounding & Human Handoff",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "AI storefront concierge handling sizing, order tracking, and return guidance with seamless human agent escalation.",
    },
    {
      folder: "AI assistances (2)",
      slug: "clearview-healthcare-assistant",
      title: "Clearview Desk — Clinic AI Assistant",
      subtitle: "Non-Diagnostic Patient Triage & Appointment Intake",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Healthcare front-desk AI assistant routing booking requests, clinic FAQs, and human handoff logs safely.",
    },
    {
      folder: "AI assistances (3)",
      slug: "harborview-real-estate-assistant",
      title: "Harborview Property Concierge",
      subtitle: "Real Estate Qualification Assistant & Viewing Scheduler",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Conversational real-estate assistant qualifying buyer/tenant criteria, answering property specs, and scheduling viewings.",
    },
    {
      folder: "simple saas dashboards",
      slug: "kindred-hris-workforce-saas",
      title: "Kindred HRIS Workforce SaaS",
      subtitle: "Employee Directory, Onboarding Tracker & Payroll Overview",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Workforce operations SaaS covering employee onboarding checklists, leave attendance tracking, and payroll cycles.",
    },
    {
      folder: "simple saas dashboards (2)",
      slug: "ledgerflow-subscription-billing-saas",
      title: "LedgerFlow Subscription Billing SaaS",
      subtitle: "MRR Dashboard, Subscriptions, Invoices & Plan Catalog",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Recurring billing SaaS console tracking MRR cohorts, customer invoices, plan tiers, and webhook billing settings.",
    },
    {
      folder: "simple saas dashboards (3)",
      slug: "cadence-sprint-workspace",
      title: "Cadence Sprint Workspace",
      subtitle: "Engineering Cycle Dashboard, Backlog & Team Workload",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Product and engineering sprint workspace managing cycle velocity, issue backlogs, timelines, and workload balance.",
    },
    {
      folder: "whatsapp automations",
      slug: "cartpulse-whatsapp-email-automation",
      title: "CartPulse — E-Commerce Messaging Automation",
      subtitle: "Unified WhatsApp Inbox, Email Sequences & Consent Analytics",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Omnichannel WhatsApp & email recovery engine handling abandoned carts, order alerts, and opt-in template compliance.",
    },
    {
      folder: "whatsapp automations  (2)",
      slug: "remindwell-appointment-messaging",
      title: "RemindWell — Appointment Messaging Console",
      subtitle: "Automated WhatsApp & Email Booking Confirmations",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Clinic and service reminder engine reducing no-shows through templated WhatsApp confirmations and reschedule links.",
    },
    {
      folder: "whatsapp automations  (3)",
      slug: "cadencereach-b2b-nurturing",
      title: "CadenceReach — B2B Lead Nurturing Console",
      subtitle: "Multi-Touch WhatsApp & Email Lead Sequences",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "B2B lead nurturing automation coordinating outbound email drips, WhatsApp follow-ups, and reply analytics.",
    },
    {
      folder: "bussiness apps",
      slug: "commercial-fleet-dealer-platform",
      title: "Commercial Truck Dealer & Inventory Portal",
      subtitle: "Fleet Inventory Listings, Financing & Dealer Operations",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Full-stack dealer platform combining heavy-truck inventory search, financing calculators, and back-office inventory ops.",
    },
    {
      folder: "bussiness apps (2)",
      slug: "fleet-rental-operations-platform",
      title: "Fleet Rental & Dispatch Platform",
      subtitle: "Vehicle Listings, Booking Checkout & Fleet Operations",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "End-to-end rental reservation storefront paired with a live fleet availability and dispatch operations dashboard.",
    },
    {
      folder: "bussiness apps (3)",
      slug: "solar-net-metering-portal",
      title: "Solar Packages & Net Metering Portal",
      subtitle: "PKR Solar Estimator, Net Metering & Inverter Telemetry",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Regional solar engineering platform featuring package sizing, net-metering ROI calculator, and live inverter monitoring.",
    },
    {
      folder: "bussiness apps (4)",
      slug: "uk-plumbing-boiler-quote-platform",
      title: "Fixed-Rate Plumbing & Boiler Quote Platform",
      subtitle: "Instant Boiler Quote Builder & Engineer Dispatch Board",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "UK home-services web app with transparent fixed-rate pricing, interactive boiler quote builder, and engineer dispatch.",
    },
    {
      folder: "bussiness apps (5)",
      slug: "dental-ppo-patient-portal",
      title: "Dental Clinic & PPO Patient Portal",
      subtitle: "Treatments, PPO Fee Transparency & Online Booking",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Dental clinic web app integrating treatment fee transparency, real-time slot booking, and patient portal access.",
    },
    {
      folder: "bussiness apps (6)",
      slug: "restaurant-ordering-table-platform",
      title: "Restaurant Ordering & Table Reservation App",
      subtitle: "Online Menu Cart, Table Booking & Live Order Tracker",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Hospitality ordering system uniting digital menu cart, table reservations, and real-time kitchen order status tracking.",
    },
    {
      folder: "bussiness apps (7)",
      slug: "multi-category-retail-orders-platform",
      title: "Multi-Category Retail & Order Tracker",
      subtitle: "Faceted Catalog Filters, Checkout & Fulfillment Portal",
      featuredOnHome: false,
      featuredOrder: 99,
      kind: "concept",
      summary:
        "Commerce web application featuring faceted category filtering, streamlined checkout, and live customer order tracking.",
    },
    {
      folder: "bussiness apps (8)",
      slug: "property-listings-agent-crm",
      title: "Property Portal & Agent CRM Dashboard",
      subtitle: "Real Estate Search, Listing Detail & Agent Pipeline",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Integrated property marketplace connecting public search listings directly into an internal agent CRM dashboard.",
    },
    {
      folder: "bussiness apps (9)",
      slug: "visa-eligibility-applicant-portal",
      title: "Visa Eligibility Calculator & Case Portal",
      subtitle: "Visa Categories, Fee Matrix & Applicant Case Tracking",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Immigration portal offering interactive eligibility scoring, transparent fee tables, and live applicant case tracking.",
    },
    {
      folder: "bussiness apps (10)",
      slug: "hvac-booking-dispatch-ops",
      title: "HVAC Services, Booking & Dispatch Ops",
      subtitle: "Service Pricing, Technician Assignment & Ops Board",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "HVAC field platform linking customer service booking directly to technician dispatch and job completion ops.",
    },
  ];

  for (const item of aiCatalog) {
    const imgs = aiFolders[item.folder]?.images || [];
    if (imgs.length === 0) continue;
    projects.push({
      id: `ai-${item.slug}`,
      slug: item.slug,
      title: item.title,
      subtitle: item.subtitle,
      categoryId: "ai-business-automation",
      categoryLabel: "AI & Business Automation",
      year: "2026",
      role: "AI & Automation Systems Engineer",
      clientOrContext: "Brivya Solutions Automation Practice",
      summary: item.summary,
      problem:
        "Manual handoffs, unstructured data, and disconnected operational tools create bottlenecks and human error as businesses scale.",
      solution:
        "Designed an event-driven AI and workflow automation architecture with human-in-the-loop approval gates, structured outputs, and observable logs.",
      architectureNotes: [
        "Typed API contracts and deterministic workflow state machines",
        "Guardrailed LLM reasoning with audit trails and fallback paths",
        "Operational telemetry dashboards for SLA and exception handling",
      ],
      stack: ["TypeScript", "Next.js", "Python", "LLM Agents", "PostgreSQL", "Webhooks"],
      metrics: [{ label: "Interface Views", value: String(imgs.length).padStart(2, "0") }],
      coverImage: imgs[0],
      gallery: makeGallery(imgs),
      featuredOnHome: item.featuredOnHome,
      featuredOrder: item.featuredOrder,
      status: "published",
      kind: "concept",
    });
  }

  // 3. Cloud & Technology Solutions (7 platforms)
  const cloudCatalog = [
    {
      folder: "01_CloudPulse_GCP_Console",
      slug: "cloudpulse-gcp-console",
      title: "CloudPulse GCP Console",
      subtitle: "Multi-Region Compute, VPC Topology & IAM Security Plane",
      featuredOnHome: true,
      featuredOrder: 9,
      summary:
        "Unified Google Cloud infrastructure console surfacing GKE workloads, VPC network topology, Cloud Monitoring metrics, and IAM posture.",
    },
    {
      folder: "02_KubeVanguard_Cluster_Manager",
      slug: "kubevanguard-cluster-manager",
      title: "KubeVanguard Cluster Manager",
      subtitle: "Kubernetes Fleet Overview, Service Mesh & Helm Catalog",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Multi-cluster Kubernetes management plane visualizing pod health, service mesh routing, Helm releases, and node autoscaling logs.",
    },
    {
      folder: "03_TerraGrid_IaC_Platform",
      slug: "terragrid-iac-platform",
      title: "TerraGrid IaC Platform",
      subtitle: "Terraform Workspaces, Resource Graph & OPA Policy Guardrails",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Infrastructure-as-Code orchestration platform with plan/apply diff runs, dependency graphs, private modules, and OPA compliance checks.",
    },
    {
      folder: "04_TracePulse_Cloud_Observability",
      slug: "tracepulse-cloud-observability",
      title: "TracePulse Cloud Observability",
      subtitle: "Distributed Trace Waterfalls, Log Explorer & SLO Budgets",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Full-stack APM and observability suite tracking service latency waterfalls, structured log queries, error budgets, and incident alerts.",
    },
    {
      folder: "05_FinOpsLedger_Cloud_Cost",
      slug: "finopsledger-cloud-cost",
      title: "FinOpsLedger Cloud Cost",
      subtitle: "Executive Cloud Spend, Rightsizing & Anomaly Alerts",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Cloud FinOps analytics platform breaking down spend by service, committed-use discounts, idle compute rightsizing, and budget anomalies.",
    },
    {
      folder: "06_ArgoFlow_GitOps_CICD",
      slug: "argoflow-gitops-cicd",
      title: "ArgoFlow GitOps & CI/CD",
      subtitle: "Pipeline DAG Execution, Canary Rollouts & Registry Security",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "GitOps continuous delivery plane supporting multi-environment promotion, progressive canary rollouts, and container vulnerability scans.",
    },
    {
      folder: "07_EdgeScale_Serverless_API",
      slug: "edgescale-serverless-api",
      title: "EdgeScale Serverless API",
      subtitle: "Global Edge Gateway Routes, Cloud Run & Secrets Management",
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Serverless edge orchestration console managing regional Cloud Run services, API gateway routing, secrets rotation, and live edge latency.",
    },
  ];

  for (const item of cloudCatalog) {
    const imgs = cloudFolders[item.folder]?.images || [];
    if (imgs.length === 0) continue;
    projects.push({
      id: `cloud-${item.slug}`,
      slug: item.slug,
      title: item.title,
      subtitle: item.subtitle,
      categoryId: "cloud-technology-solutions",
      categoryLabel: "Cloud & Technology Solutions",
      year: "2026",
      role: "Cloud & Platform Engineer",
      clientOrContext: "Brivya Cloud Engineering Suite",
      summary: item.summary,
      problem:
        "Distributed cloud deployments often fragment telemetry, IAM permissions, cost visibility, and release state across disconnected CLI tools.",
      solution:
        "Consolidated infrastructure topology, deployment runs, policy guardrails, and observability metrics into a high-clarity engineering control plane.",
      architectureNotes: [
        "Declarative infrastructure state and policy-as-code enforcement",
        "Distributed tracing paired with SLO error-budget alerting",
        "Zero-trust IAM and secrets lifecycle separation",
      ],
      stack: ["GCP / Kubernetes", "Terraform", "Docker", "OpenTelemetry", "TypeScript"],
      metrics: [{ label: "Control Views", value: String(imgs.length).padStart(2, "0") }],
      coverImage: imgs[0],
      gallery: makeGallery(imgs),
      featuredOnHome: item.featuredOnHome,
      featuredOrder: item.featuredOrder,
      status: "published",
      kind: "concept",
    });
  }

  // 4. Google Workspace Add-ons Development (82 real screenshots grouped + documented add-ons)
  const addonChunks = [
    {
      slug: "ai-client-requirement-interpreter-pro",
      title: "AI Client Requirement Interpreter Pro (Google Docs)",
      subtitle: "Flagship Google Docs Business Analyst & Proposal Assistant",
      slice: [55, 62],
      featuredOnHome: true,
      featuredOrder: 10,
      summary:
        "Google Docs Workspace Add-on converting raw client briefs into structured scope breakdowns, technical questions, risk flags, and client-ready responses inside the sidebar.",
    },
    {
      slug: "ai-data-scientist-and-bi-for-sheets",
      title: "AI Data Scientist & BI Strategist (Google Sheets)",
      subtitle: "Predictive Forecasting, Anomaly Detection & Executive Reports in Sheets",
      slice: [18, 32],
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Sheets Workspace extension turning natural-language prompts into anomaly detection, Q1/Q2 variance analysis, predictive charts, and multi-tab strategy reports.",
    },
    {
      slug: "sheets-whatsapp-and-cold-outreach-automator",
      title: "Sheets WhatsApp & Personalized Cold-Outreach Suite",
      subtitle: "Direct WhatsApp API Messaging & Hyper-Personalized Gmail Campaigns",
      slice: [0, 18],
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Workspace automation connecting Google Sheets rows directly to personalized WhatsApp API dispatches, Gmail outreach drafts, and spam-score checks.",
    },
    {
      slug: "workspace-invoice-meeting-and-contract-addons",
      title: "Automated Invoice, Meeting Minutes & Contract Auditor",
      subtitle: "Forms → Sheets → Docs PDF Billing, Minutes & Red-Flag Legal Audits",
      slice: [32, 55],
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "Suite of Workspace add-ons automating Form-to-PDF invoicing, structured Docs meeting minutes with action items, and sidebar legal clause risk scoring.",
    },
    {
      slug: "workspace-ai-publishing-and-research-suite",
      title: "Workspace AI Ghostwriter, Pitch Deck & SEO Suite",
      subtitle: "Docs-to-CMS Publisher, Slides Pitch Architect & Multi-Language Translator",
      slice: [62, 82],
      featuredOnHome: false,
      featuredOrder: 99,
      summary:
        "End-to-end Workspace productivity extensions covering Docs-to-WordPress publishing, Slides deck generation, format-preserving translation, and Apps Script debugging.",
    },
  ];

  for (const chunk of addonChunks) {
    const imgs = addonFiles.slice(chunk.slice[0], chunk.slice[1]);
    if (imgs.length === 0) continue;
    projects.push({
      id: `addon-${chunk.slug}`,
      slug: chunk.slug,
      title: chunk.title,
      subtitle: chunk.subtitle,
      categoryId: "google-addons-development",
      categoryLabel: "Google Workspace Add-ons",
      year: "2022–2026",
      role: "Full-Stack & Google Workspace Add-ons Developer",
      clientOrContext: "Addins Expert & Brivya Solutions Production Archive",
      summary: chunk.summary,
      problem:
        "Teams live inside Gmail, Docs, Sheets, and Slides—constant context switching into external AI tabs breaks formatting, security, and workflow velocity.",
      solution:
        "Engineered native Google Apps Script & CardService/HTMLService sidebars powered by OpenAI and Gemini APIs that read and write directly inside Workspace documents.",
      architectureNotes: [
        "Google Apps Script + Workspace Add-on Sidebar UI (HTMLService / CardService)",
        "Prompt orchestration with structured JSON validation and quota-safe batching",
        "Direct integration across Gmail, Docs, Sheets, Slides, Drive, and Calendar APIs",
      ],
      stack: ["Google Apps Script", "Workspace APIs", "JavaScript / TypeScript", "OpenAI / Gemini"],
      metrics: [{ label: "UI Captures", value: String(imgs.length).padStart(2, "0") }],
      coverImage: imgs[0],
      gallery: makeGallery(imgs),
      featuredOnHome: chunk.featuredOnHome,
      featuredOrder: chunk.featuredOrder,
      status: "published",
      kind: "production",
    });
  }

  // 5. Google Ads & Performance Marketing (31 real screenshots grouped into verified campaign portfolios)
  if (gadsFiles.length > 0) {
    const gadsGroups = [
      {
        slug: "google-ads-regional-service-campaigns",
        title: "Google Ads — Regional Service & Lead Generation Sprints",
        subtitle: "MT Enterprise, Homexa Kuwait, Asif Kayani Lawyer & Bahrain Movers",
        imgs: gadsFiles.slice(0, 16),
        summary:
          "Live Google Ads Search campaign builds and performance consoles engineered for high-intent regional service businesses across Pakistan, Kuwait, Bahrain, and the UAE.",
      },
      {
        slug: "google-ads-conversion-scaling-archive",
        title: "Google Ads — Search Scaling & Conversion Tracking Suite",
        subtitle: "Multi-Account Keyword Architecture, CPC Optimization & Lead Reporting",
        imgs: gadsFiles.slice(16),
        summary:
          "Verified Google Ads account telemetry showing impression share, CPC control, search intent segmentation, and qualified lead volume.",
      },
    ];

    for (const g of gadsGroups) {
      if (g.imgs.length === 0) continue;
      projects.push({
        id: `gads-${g.slug}`,
        slug: g.slug,
        title: g.title,
        subtitle: g.subtitle,
        categoryId: "google-ads",
        categoryLabel: "Google Ads & Performance Marketing",
        year: "2025–2026",
        role: "Performance Marketing & Conversion Systems Lead",
        clientOrContext: "Brivya Solutions Growth Campaigns",
        summary: g.summary,
        problem:
          "Service businesses frequently waste ad budget on broad keywords without call/WhatsApp conversion tracking or dedicated landing pages.",
        solution:
          "Paired high-intent Search campaign segmentation with fast custom landing pages and clean conversion attribution.",
        architectureNotes: [
          "Exact & phrase-match intent clustering with negative keyword hygiene",
          "Direct landing page alignment for mobile call and WhatsApp conversion tracking",
        ],
        stack: ["Google Ads", "Conversion Tracking", "Keyword Architecture", "Landing Funnels"],
        metrics: [{ label: "Campaign Snapshots", value: String(g.imgs.length).padStart(2, "0") }],
        coverImage: g.imgs[0],
        gallery: makeGallery(g.imgs),
        featuredOnHome: false,
        featuredOrder: 99,
        status: "published",
        kind: "campaign",
      });
    }
  }

  // 6. Meta Ads & Social Growth (5 real screenshots)
  if (metaFiles.length > 0) {
    projects.push({
      id: "meta-ads-social-acquisition",
      slug: "meta-ads-messaging-and-call-funnels",
      title: "Meta Ads — Messaging & Direct Call Acquisition Funnels",
      subtitle: "Live Meta Ads Manager Campaign Performance & Cost-Per-Conversation Telemetry",
      categoryId: "meta-ads",
      categoryLabel: "Meta Ads & Social Growth",
      year: "2025–2026",
      role: "Meta Ads Strategist",
      clientOrContext: "Brivya Solutions Client Acquisition",
      summary:
        "Targeted Facebook and Instagram engagement and call-generation campaigns captured directly from Meta Ads Manager, optimizing cost per messaging conversation and local reach.",
      problem:
        "Local service providers need predictable inbound conversations and phone calls rather than vanity impressions.",
      solution:
        "Structured direct-to-WhatsApp/Messenger and click-to-call Meta campaigns with tight budget pacing and creative iteration.",
      architectureNotes: [
        "Direct-to-messaging and call-placed conversion objectives",
        "Continuous cost-per-conversation and local reach monitoring",
      ],
      stack: ["Meta Ads Manager", "WhatsApp Click-to-Chat", "Call Campaigns"],
      metrics: [{ label: "Verified Captures", value: String(metaFiles.length).padStart(2, "0") }],
      coverImage: metaFiles[0],
      gallery: makeGallery(metaFiles),
      featuredOnHome: false,
      featuredOrder: 99,
      status: "published",
      kind: "campaign",
    });
  }

  // 7. Microsoft Office Add-in Development (Coming Soon entry, honest per blueprint)
  projects.push({
    id: "office-addin-suite-coming-soon",
    slug: "microsoft-office-365-ai-addins-suite",
    title: "Microsoft Office 365 AI Add-ins Suite",
    subtitle: "Office.js Task Panes for Excel, Word, Outlook & PowerPoint",
    categoryId: "office-addin-development",
    categoryLabel: "Microsoft Office Add-ins",
    year: "2026",
    role: "Add-in Architect",
    clientOrContext: "Expanding Practice · Coming Soon",
    summary:
      "Upcoming Office.js React task-pane extensions for Excel financial auditing & SQL querying, Word legal contract redlining, Outlook triage, and PowerPoint report automation.",
    problem:
      "Enterprise teams standardized on Microsoft 365 need the same AI automation inside Excel, Word, Outlook, and PowerPoint without exporting sensitive files.",
    solution:
      "Architecting Office.js + OOXML task panes tailored for enterprise spreadsheet, document, email, and slide workflows.",
    architectureNotes: [
      "Office.js task panes with React + TypeScript",
      "OOXML document manipulation & live WebSocket data streaming",
    ],
    stack: ["Office.js", "React", "TypeScript", "OOXML", "OpenAI / Gemini"],
    metrics: [{ label: "Status", value: "Coming Soon" }],
    coverImage: "/images/hero/ai-agents-bottom-right-hero.webp",
    gallery: [],
    featuredOnHome: false,
    featuredOrder: 99,
    status: "coming-soon",
    kind: "concept",
  });

  return projects;
}

function buildArticles() {
  const now = "2026-12-07";
  return [
    {
      id: "art-saas-architecture",
      slug: "how-i-approach-full-stack-saas-architecture",
      title: "How I Approach Full-Stack SaaS Architecture",
      subtitle:
        "Lessons from designing multi-screen SaaS products, deterministic backends, and interfaces that feel engineered rather than templated.",
      excerpt:
        "Why strong SaaS engineering starts with clear domain boundaries, relational data integrity, and UI density matched to the real operator—not generic dashboard chrome.",
      publishedAt: now,
      updatedAt: now,
      readTime: "6 min read",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "SaaS Architecture"],
      coverImage: "/images/products/vaultpulse/vaultpulse-showcase.webp",
      status: "published",
      sections: [
        {
          heading: "1. Start With the Operational Bottleneck, Not the UI Kit",
          body: [
            "Most failed SaaS builds fail before the first React component is written. Teams pick a generic dashboard template, wire a handful of CRUD endpoints, and then try to force real operational complexity into identical three-column cards.",
            "Across the six digital products we designed at Brivya Solutions—VaultPulse, ProofGrid, FieldFlow, SignalDock, RelayDesk, and VoiceBook AI—every visual layout came directly from the operator's daily failure mode. A FinOps controller watching hourly LLM token spikes needs high-density dark telemetry and circuit-breaker thresholds. A field HVAC technician standing in direct sunlight needs large single-tap dispatch status controls and voice-to-quote capture.",
          ],
        },
        {
          heading: "2. Typed Boundaries Between Next.js, APIs, and PostgreSQL",
          body: [
            "Using Next.js App Router with strict TypeScript allows server components to fetch directly from the data boundary while keeping mutations explicit and validated. Every workflow that touches billing, seat reclamation, or compliance evidence must be idempotent and auditable.",
            "When integrating AI steps into a SaaS backend, I treat model outputs as untrusted inputs: validate against strict schemas, attach source citations or confidence scores, and insert human-approval gates before mutating external systems.",
          ],
          codeSnippet: {
            language: "typescript",
            caption: "Schema-gated mutation pattern with audit metadata",
            code: `export async function applyPolicyAction(input: unknown, actorId: string) {
  const parsed = PolicyActionSchema.parse(input);
  return db.transaction(async (tx) => {
    const record = await tx.updatePolicy(parsed.id, parsed.state);
    await tx.insertAuditLog({ actorId, entityId: record.id, diff: parsed });
    return record;
  });
}`,
          },
        },
        {
          heading: "3. Performance and Visual Restraint as Engineering Proof",
          body: [
            "A software product's own frontend is the fastest signal of how carefully its backend was built. Eliminating layout shift, keeping JavaScript bundles lean, supporting reduced motion, and structuring metadata cleanly aren't polish—they are core engineering discipline.",
          ],
        },
      ],
    },
    {
      id: "art-workspace-addons-ai",
      slug: "engineering-google-workspace-addons-and-ai-workflows",
      title: "Engineering Google Workspace Add-ons & AI Automation Systems",
      subtitle:
        "Building production extensions inside Gmail, Google Docs, and Sheets where teams already work—without fragile prompt chains.",
      excerpt:
        "Working full-time as a full-stack developer at Addins Expert and shipping dozens of Workspace add-ons taught me how to turn native documents into reliable AI workflows.",
      publishedAt: now,
      updatedAt: now,
      readTime: "7 min read",
      tags: ["Google Workspace", "Apps Script", "AI Automation", "Full-Stack"],
      coverImage: "/images/projects/google-addons-development/001-screenshot-2026-01-25-014435.webp",
      status: "published",
      sections: [
        {
          heading: "1. Meet Users Inside Docs, Sheets, and Gmail",
          body: [
            "Since 2022, working as a full-stack developer at Addins Expert has reinforced one consistent truth: adoption skyrockets when automation lives inside the document or inbox people already keep open all day.",
            "Instead of forcing an agency manager or analyst to copy-paste client briefs or 5,000 spreadsheet rows into an external chat tab, a well-built Google Workspace Add-on reads the active document or sheet range, runs structured AI processing, and writes formatted outputs—or Gmail drafts—directly back in place.",
          ],
        },
        {
          heading: "2. Solving Apps Script Quotas, Latency, and Formatting",
          body: [
            "Google Apps Script execution limits (such as 6-minute run caps and URLFetch payload constraints) require careful engineering when paired with modern LLM APIs.",
            "For heavier workflows—like analyzing multi-tab sales variance in Sheets, running OCR/contract clause audits in Docs, or orchestrating WhatsApp & email sequences—we offload long-running state and queuing to external Node/Python endpoints while keeping the Workspace sidebar responsive with progressive status logs.",
          ],
        },
        {
          heading: "3. Human Review Before External Side Effects",
          body: [
            "Whether generating personalized cold-outreach emails, drafting vendor quotation requests when inventory drops below a 15-day threshold, or flagging high-risk contract clauses, the cleanest architecture always separates AI drafting from execution. Creating a Gmail draft, highlighting risk lines in a sidebar meter, or presenting an approval queue keeps the operator in command while removing 80% of manual busywork.",
          ],
        },
      ],
    },
  ];
}

const store = {
  settings: {
    fullName: "Ahmed Touqeer Raan",
    headline: "Founder & CEO · Brivya Solutions",
    subHeadline: "Full-Stack Software Engineer · AI Systems & Workspace Automation",
    location: "Mozzamabad, Sargodha, Punjab, Pakistan",
    email: "ahmedtouqeer2812@gmail.com",
    formspreeEndpoint: "https://formspree.io/f/mjyrvpwd",
    companyName: "Brivya Solutions",
    companyUrl: "https://www.brivyasols.live/",
    employerName: "Addins Expert",
    employerUrl: "https://addinexpert.com/",
    availabilityText: "Available for select engineering leadership, SaaS builds & AI architecture",
    bioShort:
      "Ahmed Touqeer Raan is a Full-Stack Software Engineer based in Mozzamabad, Sargodha, Punjab, Pakistan, working at Addins Expert since 2022 and serving as Founder & CEO of Brivya Solutions.",
    bioLong: [
      "I began learning software development in 2020 and stepped into production full-stack engineering at Addins Expert in 2022—building Google Workspace Add-ons, web applications, and automated business tools while completing my ICS at Superior College Kot Momin (2022–2024) and ADP IT at Riphah International University (2024–2026).",
      "In 2026, I founded Brivya Solutions to bring full-stack engineering, AI agents, cloud infrastructure, Google Workspace add-ons, and measurable performance marketing together under one roof.",
      "My approach is straightforward: treat every software product as connected architecture—from clean database schemas and deterministic backend workflows down to restrained, high-craft interfaces that prove engineering quality on first scroll.",
    ],
    portraitDark: "/images/portrait/portrait-dark.webp",
    portraitLight: "/images/portrait/portrait-light.webp",
    portraitAlt: "/images/portrait/portrait-alt.webp",
    youtubeUrl: "",
    cvUrl: "",
    allowSearchIndexing: true,
  },
  timeline: [
    {
      id: "ms-2020",
      period: "2020 – 2022",
      yearMarker: "2020",
      title: "Foundations in Software Engineering",
      organization: "Independent Study & Core Systems",
      location: "Sargodha, Punjab, Pakistan",
      type: "learning",
      summary:
        "Mastered JavaScript, TypeScript, modern web architecture, backend APIs, and database design through intensive hands-on building.",
      highlights: [
        "Built foundational full-stack web applications and REST APIs",
        "Focused on clean HTML/CSS layout systems and relational data modeling",
      ],
      image: "/images/portrait/study.webp",
    },
    {
      id: "ms-2022-work",
      period: "2022 – Present",
      yearMarker: "2022",
      title: "Full-Stack Developer",
      organization: "Addins Expert",
      organizationUrl: "https://addinexpert.com/",
      location: "Remote · Pakistan",
      type: "career",
      summary:
        "Engineering production full-stack web systems, custom Google Workspace Add-ons, and AI-powered business productivity extensions.",
      highlights: [
        "Built and shipped Workspace Add-ons across Gmail, Docs, Sheets, and Slides",
        "Integrated OpenAI/Gemini APIs with Apps Script, Node.js, and relational backends",
      ],
      image: "/images/projects/google-addons-development/020-screenshot-2026-01-29-133128.webp",
    },
    {
      id: "ms-2022-edu",
      period: "2022 – 2024",
      yearMarker: "2022",
      title: "ICS (Intermediate in Computer Science)",
      organization: "Superior College, Kot Momin",
      location: "Kot Momin, Sargodha, Punjab",
      type: "learning",
      summary:
        "Completed formal computer science studies alongside full-time software engineering work.",
      highlights: [
        "Core computer science fundamentals, algorithms, and database concepts",
      ],
      image: "/images/portrait/superior.webp",
    },
    {
      id: "ms-2024-edu",
      period: "2024 – 2026",
      yearMarker: "2024",
      title: "ADP IT (Associate Degree in Information Technology)",
      organization: "Riphah International University",
      location: "Pakistan",
      type: "learning",
      summary:
        "Advanced academic specialization in software engineering, information systems, networking, and enterprise application architecture—complemented by building the Riphah International College Kot Momin web portal.",
      highlights: [
        "Applied enterprise systems engineering directly into live institutional builds",
        "Engineered the Riphah International College (Kot Momin Campus) web platform",
      ],
      image: "/images/projects/web-development/college-web/01-whatsapp-image-2026-11-27-at-10-01-11-pm-4.webp",
    },
    {
      id: "ms-2026-brivya",
      period: "2026 – Present",
      yearMarker: "2026",
      title: "Founder & Chief Executive Officer",
      organization: "Brivya Solutions",
      organizationUrl: "https://www.brivyasols.live/",
      location: "Sargodha, Punjab, Pakistan · Global",
      type: "company",
      summary:
        "Founded Brivya Solutions to architect custom software, six proprietary SaaS products, AI business automation systems, cloud platforms, and growth engineering.",
      highlights: [
        "Leading architecture across 6 proprietary SaaS products (VaultPulse to VoiceBook AI)",
        "Delivering full-stack web, AI agents, Workspace add-ons, and cloud systems",
      ],
      image: "/images/products/vaultpulse/vaultpulse-showcase.webp",
    },
  ],
  education: [
    {
      id: "edu-adp-it",
      period: "2024 – 2026",
      degree: "Associate Degree Program in Information Technology (ADP IT)",
      institution: "Riphah International University",
      location: "Pakistan",
      focus: "Software Engineering, Information Systems, Cloud & Database Architecture",
      status: "2024–2026",
    },
    {
      id: "edu-ics",
      period: "2022 – 2024",
      degree: "Intermediate in Computer Science (ICS)",
      institution: "Superior College, Kot Momin",
      location: "Kot Momin, Sargodha, Punjab, Pakistan",
      focus: "Computer Science, Programming Fundamentals & Mathematics",
      status: "Completed",
    },
  ],
  profiles: [
    {
      id: "prof-linkedin",
      platform: "LinkedIn",
      handle: "ahmed-touqeer-raan",
      url: "https://www.linkedin.com/in/ahmed-touqeer-raan-4105503a7/",
      description: "Executive profile, engineering roles & Brivya leadership",
      visible: true,
    },
    {
      id: "prof-github",
      platform: "GitHub",
      handle: "@ahmeen2812",
      url: "https://github.com/ahmeen2812",
      description: "Source repositories, full-stack experiments & tooling",
      visible: true,
    },
    {
      id: "prof-x",
      platform: "X (Twitter)",
      handle: "@ahmedtouqeerr",
      url: "https://x.com/ahmedtouqeerr",
      description: "Engineering notes, product launches & architecture threads",
      visible: true,
    },
    {
      id: "prof-instagram",
      platform: "Instagram",
      handle: "@ahmedtouqeerraan",
      url: "https://www.instagram.com/ahmedtouqeerraan/",
      description: "Studio updates, founder journey & build logs",
      visible: true,
    },
    {
      id: "prof-facebook",
      platform: "Facebook",
      handle: "ahmedtouqeerraan",
      url: "https://www.facebook.com/ahmedtouqeerraan",
      description: "Official public page & company updates",
      visible: true,
    },
    {
      id: "prof-tiktok",
      platform: "TikTok",
      handle: "@ahmedtouqeerraan",
      url: "https://www.tiktok.com/@ahmedtouqeerraan",
      description: "Short engineering walkthroughs & AI demos",
      visible: true,
    },
  ],
  products: buildProducts(),
  projects: buildProjects(),
  articles: buildArticles(),
  updatedAt: new Date().toISOString(),
};

const outDir = path.join(ROOT, "src", "data");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "seed.json"), JSON.stringify(store, null, 2), "utf8");
console.log(
  `Seed written: ${store.products.length} products, ${store.projects.length} projects, ${store.articles.length} articles.`
);
