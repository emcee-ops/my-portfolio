/**
 * Portfolio Data Configuration
 * --------------------------------------------------------------------------
 * Edit this single file to update your bio, resume PDF URL, social links,
 * hero flip-card photos, project mockups, and full case study pages.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brand: "JHUNMAR",
    fullName: "Mc Jhunmar M. Vidas",
    role: "UI/UX Designer",
    location: "Taguig City, Metro Manila",
    email: "vidasmcjhunmar@gmail.com",
    bioShort:
      "UI/UX designer crafting minimalist, user-centered digital experiences.",
    bioExtended: [
      "I'm Mc Jhunmar M. Vidas, a Google UX Design Certified designer based in Taguig City, Metro Manila. I focus on turning complex digital flows into calm, intuitive, and accessible interfaces rooted in real user needs.",
      "Across mobile banking, community apps, e-commerce, and productivity tools, my work combines sharp editorial hierarchy with pragmatic research—using AI-assisted synthesis, low-fidelity wireframing, reusable Figma design systems, and unmoderated usability testing via Maze to ship thoughtful experiences."
    ],
    // Replace with your real PDF path, e.g. "assets/Mc-Jhunmar-Vidas-Resume.pdf"
    resumeUrl: "#resume",
    portrait: "assets/cutout-2.png",
    stats: [
      { value: "1yr+", label: "Experience" },
      { value: "4", label: "Projects" }
    ],
    socials: [
      {
        id: "gmail",
        label: "Gmail",
        handle: "vidasmcjhunmar@gmail.com",
        href: "mailto:vidasmcjhunmar@gmail.com",
        copyable: true
      },
      {
        id: "facebook",
        label: "Facebook",
        handle: "Facebook",
        href: "https://facebook.com/",
        external: true
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "Instagram",
        href: "https://instagram.com/",
        external: true
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "LinkedIn",
        href: "https://linkedin.com/",
        external: true
      }
    ],
    capabilities: [
      "User Research & Synthesis",
      "Information Architecture",
      "Wireframing & Rapid Prototyping",
      "UI Systems & Components",
      "Responsive Web & Mobile Design",
      "Unmoderated Usability Testing (Maze)",
      "Heuristic Evaluation",
      "Accessibility & Contrast Design"
    ],
    tools: [
      "Figma",
      "Maze",
      "FigJam",
      "Notion",
      "HTML / CSS Basics",
      "AI Research Workflows"
    ],
    credentials: [
      {
        title: "Google UX Design Professional Certificate",
        org: "Coursera / Google",
        period: "Certified"
      },
      {
        title: "Independent UI/UX Designer",
        org: "Taguig City, Metro Manila",
        period: "1yr+ Experience"
      }
    ]
  },

  /**
   * 6 Interactive 3D Hero Flip Cards
   * Back faces feature art-directed studio crops of Jhunmar's transparent cutout portrait.
   */
  heroCards: [
    {
      id: "hero-1",
      label: "Google UX Design Certified",
      image: "assets/cutout-1.png",
      alt: "Side-profile portrait of Mc Jhunmar M. Vidas on light studio gray",
      variant: "light",
      slot: "col1-top"
    },
    {
      id: "hero-2",
      label: "Minimalist",
      image: "assets/cutout-2.png",
      alt: "Editorial portrait of Mc Jhunmar M. Vidas on charcoal studio backdrop",
      variant: "dark",
      slot: "col2-top"
    },
    {
      id: "hero-3",
      label: "User Interface",
      image: "assets/cutout-3.png",
      alt: "Close-up detail of wristwatch and green-trimmed tote strap",
      variant: "outline",
      slot: "col3-mid"
    },
    {
      id: "hero-4",
      label: "User Experience",
      image: "assets/cutout-4.png",
      alt: "Full-body minimalist cutout portrait of Mc Jhunmar M. Vidas",
      variant: "outline",
      slot: "col1-mid"
    },
    {
      id: "hero-5",
      label: "Prototyping",
      image: "assets/cutout-5.png",
      alt: "Pleated trousers, watch, and canvas tote bag detail",
      variant: "light",
      slot: "col2-mid"
    },
    {
      id: "hero-6",
      label: "Usability Testing",
      image: "assets/cutout-6.png",
      alt: "Minimalist sneakers and canvas tote bag on dark studio floor",
      variant: "dark",
      slot: "col2-bot"
    }
  ],

  /**
   * 4 Portfolio Projects & Dedicated Case Study Data
   * To drop in your real screenshot image for any card, set `image: "assets/your-file.png"`.
   * When `image` is null, a clean borderless monochrome UI mockup renders automatically.
   */
  projects: [
    {
      slug: "konek2card",
      title: "konek2CARD",
      shortDescription:
        "Mobile banking redesign focused on clearer Home, Cash-out, Transfer, Savings, and MPIN flows.",
      category: "Mobile Banking Redesign",
      year: "2025",
      role: "Lead UI/UX Designer",
      platform: "iOS & Android",
      tools: "Figma, Maze",
      image: null,
      externalPage: null,
      mockupType: "konek2card",
      overview:
        "konek2CARD serves everyday microfinance and banking customers who need dependable access to balances, cash-outs, transfers, and savings. This redesign strips back visual clutter and reorganizes core flows so high-frequency tasks take fewer taps and feel noticeably calmer and safer.",
      problem:
        "Users encountered dense home dashboards, ambiguous cash-out and transfer entry points, and inconsistent feedback during MPIN verification—causing hesitation during sensitive money-moving tasks.",
      solution:
        "Introduced a structured balance-first Home screen, unified primary quick actions (Cash-out, Transfer, Savings), clearer step-by-step confirmation sheets, and a calm, high-contrast MPIN keypad designed for quick one-handed entry.",
      highlights: [
        {
          title: "Balance-First Home",
          detail: "Clear visual hierarchy surfacing available balance, recent activity, and one-tap banking actions without overwhelming users."
        },
        {
          title: "Streamlined Cash-out & Transfer",
          detail: "Reduced unnecessary screens with progressive disclosure, clear fee summaries, and explicit recipient confirmation states."
        },
        {
          title: "Savings Visibility",
          detail: "Grouped savings goals and progress clearly inside a dedicated tab to encourage habitual saving."
        },
        {
          title: "Focused MPIN Verification",
          detail: "Enlarged touch targets, unambiguous error messaging, and calmer spacing to lower accidental mistaps."
        }
      ],
      metrics: [
        { value: "5", label: "Core Flows Redesigned" },
        { value: "3x", label: "Clearer Action Hierarchy" },
        { value: "100%", label: "Mobile-First System" }
      ]
    },
    {
      slug: "furry-app",
      title: "Furry App",
      shortDescription:
        "Pet care and social update mobile application designed for effortless tracking and community sharing.",
      category: "Pet Care & Social Mobile App",
      year: "2025",
      role: "Product & UI/UX Designer",
      platform: "iOS & Android",
      tools: "Figma, FigJam",
      image: "assets/furry-thumbnail.jpg",
      externalPage: null,
      // Replace with your live Figma prototype URL
      prototypeUrl: "#prototype",
      mockupType: "furry",
      approaches: [
        {
          index: "01",
          image: "assets/furry-approach-1.jpg",
          title: "Ask and Answered of our verified vet",
          caption:
            "Pin and visually separate verified vet comments so users immediately spot expert advice over community comments."
        },
        {
          index: "02",
          image: "assets/furry-approach-2.jpg",
          title: "Schedule Appointment for your trusted vet nearby",
          caption:
            "Turn a post into a private vet visit in one tap, with clear prices, automatic pet details, and timely reminders."
        },
        {
          index: "03",
          image: "assets/furry-approach-3.jpg",
          title: "Use it as Fur Parent or Veterinarian",
          caption:
            "Tailored onboarding paths built for both pet parents and veterinarians from day one."
        },
        {
          index: "04",
          image: "assets/furry-approach-4.jpg",
          title: "Post, Comment, Interact & Customize Pet Profile",
          caption:
            "A fun social pet feed paired with a built-in Health Card so key details stay attached."
        }
      ],
      overview:
        "Furry App brings daily pet care routines—feeding, vaccinations, vet reminders, and milestone logs—together with a warm, distraction-free community feed where pet parents can share updates effortlessly.",
      problem:
        "Pet owners often juggle scattered reminder apps, paper vaccination cards, and noisy general social media groups just to keep track of their pet's health and share moments with fellow owners.",
      solution:
        "Designed a unified pet profile dashboard with quick-log care cards alongside a clean, photo-forward social feed tailored specifically to pet milestones, tips, and local community updates.",
      highlights: [
        {
          title: "At-a-Glance Care Tracker",
          detail: "Daily checklists for meals, meds, walks, and upcoming vet appointments grouped under each pet's profile."
        },
        {
          title: "Community Update Feed",
          detail: "Minimalist chronological feed designed for sharing milestones, photos, and practical care notes without clutter."
        },
        {
          title: "Multi-Pet Switching",
          detail: "Effortless profile switcher allowing households with multiple pets to log care updates in seconds."
        },
        {
          title: "Friendly Minimal Visual System",
          detail: "High legibility, soft spacing, and crisp iconography that balances utility with warmth."
        }
      ],
      metrics: [
        { value: "2-in-1", label: "Tracker + Social Feed" },
        { value: "4", label: "Primary Nav Sections" },
        { value: "Low", label: "Daily Logging Friction" }
      ]
    },
    {
      slug: "bytebazaar",
      title: "ByteBazaar",
      shortDescription:
        "Responsive gaming e-commerce platform validated with unmoderated usability testing via Maze.",
      category: "Responsive E-Commerce Web App",
      year: "2025",
      role: "UI/UX Designer & Researcher",
      platform: "Desktop & Mobile Web",
      tools: "Figma, Maze",
      image: null,
      externalPage: null,
      mockupType: "bytebazaar",
      overview:
        "ByteBazaar is a responsive gaming gear and PC peripherals storefront built to help players compare specs quickly, filter compatible hardware, and check out smoothly across desktop and mobile screens.",
      problem:
        "Many gaming e-commerce stores overwhelm shoppers with aggressive banners, cramped spec tables, and confusing checkout paths—slowing down product discovery and hurting purchase confidence.",
      solution:
        "Created a structured, distraction-free catalog grid with crisp filter controls, transparent spec summaries, and a frictionless checkout flow—then validated key journeys through unmoderated usability testing in Maze.",
      highlights: [
        {
          title: "Clean Discovery Grid",
          detail: "Sharp, consistent product cards that highlight pricing, key specs, and stock status at a glance."
        },
        {
          title: "Responsive Breakpoints",
          detail: "Adaptive navigation, filter drawers, and checkout layouts engineered seamlessly from desktop down to mobile."
        },
        {
          title: "Maze Usability Validation",
          detail: "Tested realistic shopping tasks unmoderated to spot navigation friction, filter hesitation, and cart drop-offs."
        },
        {
          title: "Refined Checkout Clarity",
          detail: "Simplified order summary and shipping steps after reviewing heatmaps and click-path data."
        }
      ],
      metrics: [
        { value: "Maze", label: "Usability Validated" },
        { value: "3", label: "Responsive Breakpoints" },
        { value: "Fast", label: "Filter-to-Cart Flow" }
      ]
    },
    {
      slug: "noted",
      title: "NOTED",
      shortDescription:
        "Minimalist dark-themed productivity and note-taking web app with nested folders and focus timers.",
      category: "Productivity Web Application",
      year: "2025",
      role: "UI/UX Designer",
      platform: "Web Application",
      tools: "Figma, Notion",
      image: null,
      externalPage: null,
      mockupType: "noted",
      overview:
        "NOTED is a dark-themed workspace crafted for students, designers, and makers who want distraction-free writing paired with nested folder organization and built-in focus timers—all inside one serene monochrome canvas.",
      problem:
        "Users constantly context-switch between heavyweight note tools and separate Pomodoro timer apps, breaking flow during deep study or project planning sessions.",
      solution:
        "Unified a keyboard-friendly Markdown-inspired editor, clean collapsible nested folders, and an understated ambient focus timer inside a calm, low-glare dark interface.",
      highlights: [
        {
          title: "Nested Folder Architecture",
          detail: "Infinite clean hierarchy with instant search and pinned quick-access notes to keep sprawling workspaces tidy."
        },
        {
          title: "Built-In Focus Timer",
          detail: "Subtle Pomodoro timer docked unobtrusively inside the workspace so deep work stays unbroken."
        },
        {
          title: "Calm Dark Theme",
          detail: "Carefully tuned surface elevations and typography contrast reduce eye strain during extended writing sessions."
        },
        {
          title: "Zero-Clutter Editor",
          detail: "Generous reading measure and progressive toolbars keep the cursor and ideas front and center."
        }
      ],
      metrics: [
        { value: "Dark", label: "Editorial Workspace" },
        { value: "∞", label: "Nested Folder Depth" },
        { value: "25m", label: "Built-In Focus Mode" }
      ]
    }
  ],

  /**
   * 6 "How I work?" Process Steps
   */
  process: [
    {
      title: "Know the problem",
      description:
        "Identify the core user problems and pain points they are experiencing before jumping into visuals, ensuring every design decision solves a real need."
    },
    {
      title: "Identify existing platforms",
      description:
        "Analyze existing apps or sites with a similar concept to uncover usability gaps and opportunities that can shape smarter, differentiated features."
    },
    {
      title: "Conduct AI-assisted research",
      description:
        "Use AI tools to synthesize user insights, structure flows, and accelerate competitive research so I can validate ideas faster and focus on high-impact problem solving."
    },
    {
      title: "Sketch wireframes",
      description:
        "Map out ideas and information architecture through low-fidelity sketches and wireframes to explore how the product should look and function before committing to high-fidelity UI."
    },
    {
      title: "Build the design system & UI",
      description:
        "Translate validated wireframes into clean, accessible, minimalist interfaces—building reusable components, typography scales, and interactive prototypes in Figma."
    },
    {
      title: "Conduct usability testing",
      description:
        "Run unmoderated usability tests (e.g., via Maze) and heuristic reviews to uncover friction points, filter realistic priorities, and iterate on the experience until it feels effortless."
    }
  ]
};
