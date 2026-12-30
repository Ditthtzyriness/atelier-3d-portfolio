export type ProjectCategory =
  | 'All'
  | '3D & WebGL'
  | 'Web Platforms'
  | 'Design Systems'
  | 'Industrial Digital';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  client: string;
  role: string;
  category: Exclude<ProjectCategory, 'All'>;
  coverImage: string;
  coverAlt: string;
  summary: string;
  challenge: string;
  approach: string;
  craft: string;
  outcome: string;
  stack: string[];
  deliverables: string[];
  metrics: ProjectMetric[];
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
}

export interface Capability {
  number: string;
  title: string;
  summary: string;
  details: string[];
  timeline: string;
}

export interface ProcessStep {
  phase: string;
  title: string;
  description: string;
  output: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
}

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
  project: string;
}

export interface JournalPost {
  slug: string;
  date: string;
  readTime: string;
  category: string;
  title: string;
  excerpt: string;
  content: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PORTFOLIO = {
  brand: {
    name: 'Atelier',
    monogram: 'AT',
    fullName: 'Raka Pratama',
    role: 'Creative Director & Design Engineer',
    location: 'Jakarta / Tokyo',
    timezone: 'Asia/Jakarta',
    availability: 'Available for Q1 2027 commissions',
    email: 'hello@atelier.studio',
    tagline:
      'Crafting tactile digital products, real-time 3D experiences, and enduring design systems.',
    heroLead:
      'Independent studio partnering with ambitious founders and cultural institutions to turn complex engineering into quiet, memorable interfaces.',
    copyrightYear: '2026',
  },

  socials: [
    { label: 'GitHub', href: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'Are.na', href: 'https://are.na' },
  ],

  metrics: [
    { value: '09+', label: 'Years crafting digital products' },
    { value: '48', label: 'Shipped launches worldwide' },
    { value: '14', label: 'Industry design recognitions' },
    { value: '99', label: 'Average Lighthouse performance' },
  ],

  projects: [
    {
      slug: 'kuro-audio-synthesizer',
      index: '01',
      title: 'Kuro Audio',
      subtitle: 'Interactive 3D modular synthesizer launch experience',
      year: '2026',
      client: 'Kuro Acoustics Lab',
      role: 'Creative Direction, 3D Engineering',
      category: '3D & WebGL',
      coverImage: '/images/kuro-audio.jpg',
      coverAlt: 'Minimalist matte black modular audio synthesizer on honed basalt stone',
      summary:
        'A tactile browser-based flagship launch where musicians rotate anodized hardware modules, inspect signal routing, and audition real-time spatial patches.',
      challenge:
        'Hardware launches often flatten sculpted industrial design into static hero photos. Kuro needed visitors to feel the weight of knurled aluminum dials and analog warmth before ordering.',
      approach:
        'We engineered a lightweight procedural WebGL stage tuned for 60fps on both desktop and mobile GPUs, pairing physically inspired lighting with restrained editorial pacing.',
      craft:
        'Custom camera damping, scroll-linked focal transitions, reduced-motion fallbacks, and an instant audio-reactive indicator system designed with zero visual clutter.',
      outcome:
        'Batch one sold out within 38 hours of release while keeping the initial JavaScript payload light enough for instant mobile browsing.',
      stack: ['React', 'TypeScript', 'Three.js', 'Framer Motion', 'Web Audio API'],
      deliverables: ['Launch Website', '3D Hardware Viewer', 'Design System', 'Motion Guidelines'],
      metrics: [
        { label: 'Avg. Session', value: '4m 18s' },
        { label: 'Pre-orders', value: '38 hrs' },
        { label: 'Performance', value: '98 / 100' },
      ],
      liveUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      repoUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      featured: true,
    },
    {
      slug: 'solis-coastal-pavilion',
      index: '02',
      title: 'Solis Pavilion',
      subtitle: 'Architectural monograph and spatial archive platform',
      year: '2025',
      client: 'Solis Architects',
      role: 'Lead Designer, Frontend Architect',
      category: 'Web Platforms',
      coverImage: '/images/solis-pavilion.jpg',
      coverAlt: 'Brutalist concrete and warm travertine coastal pavilion overlooking the ocean',
      summary:
        'A serene digital monograph documenting ten years of coastal concrete architecture, sunlight studies, and material essays with editorial rhythm.',
      challenge:
        'The studio had over 1,200 high-resolution photographs and CAD drawings trapped in a slow legacy CMS that failed to convey the stillness of their physical spaces.',
      approach:
        'We replaced dense gallery grids with paced full-bleed chapters, generous negative space, and a hairline typographic index that allows instant filtering by material, decade, or region.',
      craft:
        'Progressive image decoding, silky route transitions, keyboard-friendly navigation, and dual Obsidian / Studio Paper themes inspired by print monographs.',
      outcome:
        'Time on archive pages tripled and inbound residential inquiries rose sharply within the first quarter after launch.',
      stack: ['React', 'TypeScript', 'Vite', 'Framer Motion', 'CSS Custom Properties'],
      deliverables: ['Digital Monograph', 'Editorial CMS Architecture', 'Typographic System'],
      metrics: [
        { label: 'Inquiry Lift', value: '+64%' },
        { label: 'Time on Page', value: '3m 52s' },
        { label: 'Bounce Drop', value: '-41%' },
      ],
      liveUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      repoUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      featured: true,
    },
    {
      slug: 'verve-optics-lab',
      index: '03',
      title: 'Verve Optics',
      subtitle: 'Precision cinema lens configurator and visual catalogue',
      year: '2025',
      client: 'Verve Precision GmbH',
      role: 'Interaction Design, WebGL Development',
      category: 'Industrial Digital',
      coverImage: '/images/verve-optics.jpg',
      coverAlt: 'Precision optical glass lenses and brushed titanium rings on linen and slate',
      summary:
        'An editorial comparison tool for cinematographers evaluating optical coating characteristics, focal lengths, and titanium mount tolerances.',
      challenge:
        'Technical spec sheets alienated creative directors while marketing sites stripped away the optical rigor lens engineers cared about.',
      approach:
        'We unified macro studio photography with crisp monospace data tables and side-by-side optical characteristic drawers, maintaining effortless clarity across every screen width.',
      craft:
        'Micro-spring drawer mechanics, tactile hairline sliders, print-ready specification export layouts, and zero layout shift during media swaps.',
      outcome:
        'Adopted globally by 22 rental houses as their primary client-facing reference during pre-production camera tests.',
      stack: ['TypeScript', 'React', 'Three.js', 'Framer Motion'],
      deliverables: ['Interactive Catalogue', 'Spec Comparison Tool', 'Art Direction'],
      metrics: [
        { label: 'Rental Partners', value: '22+' },
        { label: 'LCP Speed', value: '0.9s' },
        { label: 'Demo Bookings', value: '+52%' },
      ],
      liveUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      repoUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      featured: true,
    },
    {
      slug: 'forma-design-system',
      index: '04',
      title: 'Forma System',
      subtitle: 'Multi-brand token architecture and component foundation',
      year: '2024',
      client: 'Forma Collective',
      role: 'Systems Architect, Principal Engineer',
      category: 'Design Systems',
      coverImage: '/images/forma-system.jpg',
      coverAlt: 'Matte ceramic geometric blocks, smoked glass swatches, and brass ruler arranged neatly',
      summary:
        'A cohesive CSS-variable design system uniting four international product teams under one typographic, motion, and accessibility grammar.',
      challenge:
        'Rapid product growth left four engineering teams maintaining divergent UI libraries with inconsistent spacing, contrast failures, and slow onboarding.',
      approach:
        'We distilled 140 legacy primitives down to 32 battle-tested, accessible components governed by semantic color, motion, and density tokens.',
      craft:
        'Zero-runtime CSS architecture, automated documentation pages, keyboard focus choreography, and strict WCAG AA contrast verification across both light and dark modes.',
      outcome:
        'Cut new feature UI assembly time nearly in half while eliminating visual drift across desktop and mobile releases.',
      stack: ['TypeScript', 'React', 'Vanilla CSS', 'Design Tokens', 'Storybook'],
      deliverables: ['Token Architecture', 'Component Library', 'Documentation Portal'],
      metrics: [
        { label: 'Ship Velocity', value: '2.1x' },
        { label: 'Bundle Drop', value: '-38%' },
        { label: 'Accessibility', value: 'WCAG AA' },
      ],
      liveUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      repoUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      featured: true,
    },
    {
      slug: 'mora-electric-mobility',
      index: '05',
      title: 'Mora EV',
      subtitle: 'Sculptural electric coupe reveal and editorial story',
      year: '2024',
      client: 'Mora Mobility',
      role: 'Creative Technologist, Motion Director',
      category: '3D & WebGL',
      coverImage: '/images/mora-mobility.jpg',
      coverAlt: 'Matte obsidian electric coupe rear fender curve with thin warm amber light bar',
      summary:
        'A cinematic digital reveal highlighting aerodynamic surface tension, light signature studies, and sustainable interior craft for a flagship electric coupe.',
      challenge:
        'Launching a debut electric vehicle without physical showroom units meant the browser experience had to earn the same emotional reverence as an unveiling stage.',
      approach:
        'Chiaroscuro lighting, calm editorial pacing, and choreographed scroll transitions let every silhouette line speak for itself without distracting overlays.',
      craft:
        'GPU-composited scroll parallax, responsive aspect-ratio framing, progressive video/image loading, and zero-jank frame pacing across mobile devices.',
      outcome:
        'Featured across major international design publications and generated over 18,000 waitlist reservations in the launch week.',
      stack: ['React', 'Three.js', 'Framer Motion', 'TypeScript', 'Vite'],
      deliverables: ['Reveal Microsite', 'Motion Choreography', 'Waitlist Experience'],
      metrics: [
        { label: 'Waitlist', value: '18k+' },
        { label: 'Press Mentions', value: '34' },
        { label: 'Frame Rate', value: '60 fps' },
      ],
      liveUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      repoUrl: 'https://github.com/Ditthtzyriness/atelier-3d-portfolio',
      featured: true,
    },
  ] as Project[],

  capabilities: [
    {
      number: '01',
      title: 'Art Direction & Brand Web',
      summary:
        'Editorial websites and flagship digital narratives built with Swiss typographic discipline, custom photography direction, and unmistakable point of view.',
      details: [
        'Digital Brand Systems',
        'Typographic Hierarchy',
        'Editorial Page Architecture',
        'Interactive Case Studies',
      ],
      timeline: '4 – 8 weeks',
    },
    {
      number: '02',
      title: '3D & Creative Engineering',
      summary:
        'Real-time WebGL sculptures, tactile product viewers, and physically inspired motion engineered for effortless 60fps performance across devices.',
      details: [
        'Three.js & Shaders',
        'Interactive Lighting & Materials',
        'Scroll-Linked Choreography',
        'Reduced-Motion Fallbacks',
      ],
      timeline: '3 – 6 weeks',
    },
    {
      number: '03',
      title: 'Design Systems & Architecture',
      summary:
        'Scalable CSS-variable token architectures and accessible React component foundations that let product teams ship faster without visual drift.',
      details: [
        'Multi-Theme Token Design',
        'Accessible UI Primitives',
        'Comprehensive Documentation',
        'Vercel / CI Optimization',
      ],
      timeline: '4 – 10 weeks',
    },
  ] as Capability[],

  process: [
    {
      phase: '01',
      title: 'Discover',
      description:
        'We audit your positioning, audience, and existing touchpoints to strip away noise and define the single story worth remembering.',
      output: 'Creative Brief & Direction',
    },
    {
      phase: '02',
      title: 'Architect',
      description:
        'Wireframes, typographic scales, motion language, and technical budgets are mapped together before a single production pixel is coded.',
      output: 'Design Tokens & Prototype',
    },
    {
      phase: '03',
      title: 'Craft',
      description:
        'Iterative design engineering unites responsive layout, Three.js scenes, micro-interactions, and accessibility directly in the browser.',
      output: 'Production Codebase',
    },
    {
      phase: '04',
      title: 'Launch',
      description:
        'Thorough performance profiling, cross-browser polish, complete documentation, and zero-config deployment to Vercel or your platform of choice.',
      output: 'Live Release & Handoff',
    },
  ] as ProcessStep[],

  testimonials: [
    {
      quote:
        'Rarely do you meet someone who thinks with the restraint of a Swiss typographer and ships production Three.js code with zero compromise on speed.',
      author: 'Kenji Takahashi',
      role: 'Founder & Industrial Designer',
      company: 'Kuro Acoustics Lab',
    },
    {
      quote:
        'Our new monograph finally feels like walking through one of our buildings. Quiet, tactile, effortless — and inquiries climbed almost immediately.',
      author: 'Elena Morales',
      role: 'Managing Partner',
      company: 'Solis Architects',
    },
    {
      quote:
        'Forma System unified four product squads in under two months. The documentation alone saved our engineering team hundreds of hours this year.',
      author: 'David Lindholm',
      role: 'VP of Engineering',
      company: 'Forma Collective',
    },
  ] as Testimonial[],

  experience: [
    {
      period: '2023 — Present',
      role: 'Founder & Principal Design Engineer',
      company: 'Atelier Studio',
      location: 'Jakarta / Remote',
      summary:
        'Leading independent product, editorial web, and real-time 3D commissions for hardware founders, architects, and modern software teams.',
    },
    {
      period: '2020 — 2023',
      role: 'Staff Creative Technologist',
      company: 'Kuro Interactive',
      location: 'Tokyo',
      summary:
        'Architected design systems and WebGL product storytelling platforms powering global launches with sub-second load budgets.',
    },
    {
      period: '2018 — 2020',
      role: 'Senior Product Designer',
      company: 'Nordic Digital Lab',
      location: 'Singapore',
      summary:
        'Directed multi-platform interface systems and interactive prototyping workflows across fintech and mobility clients.',
    },
  ] as ExperienceItem[],

  awards: [
    { year: '2026', title: 'Site of the Day', organization: 'Awwwards', project: 'Kuro Audio' },
    { year: '2025', title: 'Developer Award', organization: 'Awwwards', project: 'Solis Pavilion' },
    { year: '2025', title: 'FWA of the Day', organization: 'The FWA', project: 'Verve Optics' },
    { year: '2024', title: 'Best Design System', organization: 'CSS Design Awards', project: 'Forma System' },
    { year: '2024', title: 'Honoree — Automotive', organization: 'Webby Awards', project: 'Mora EV' },
  ] as AwardItem[],

  toolkit: [
    {
      group: 'Interface & Motion',
      items: ['React 19', 'TypeScript', 'Framer Motion', 'Vanilla CSS', 'Design Tokens'],
    },
    {
      group: '3D & Creative Code',
      items: ['Three.js', 'WebGL Shaders', 'Procedural Geometry', 'Canvas API', 'Web Audio'],
    },
    {
      group: 'Delivery & Tooling',
      items: ['Vite', 'Vercel Edge', 'Git & GitHub Actions', 'WCAG Accessibility', 'Core Web Vitals'],
    },
  ],

  journal: [
    {
      slug: 'restraint-in-3d-web-design',
      date: 'Dec 2026',
      readTime: '5 min read',
      category: '3D Engineering',
      title: 'Why Restraint Makes 3D Websites Feel Expensive',
      excerpt:
        'Most WebGL sites fail not because the shader is too simple, but because everything competes for attention at once.',
      content: [
        'Great architectural photography teaches a quiet lesson: light only feels dramatic when the surrounding room stays dark. The same rule governs real-time 3D on the web.',
        'Instead of flooding the viewport with glowing meshes and jittery particles, anchor your composition around a single sculpted form with honest material response. Give it room to breathe inside clear typographic margins.',
        'Performance is part of luxury. Clamping device pixel ratio, pausing animation loops when tabs are hidden, and honoring prefers-reduced-motion ensures your craft respects every visitor and battery on earth.',
      ],
    },
    {
      slug: 'editorial-typography-for-engineers',
      date: 'Nov 2026',
      readTime: '4 min read',
      category: 'Typography',
      title: 'Pairing Editorial Serif With Technical Grotesk',
      excerpt:
        'Practical ratios for tracking, line-height, and optical balance when combining expressive display serifs with modern UI fonts.',
      content: [
        'When a single italic serif phrase sits inside a tight geometric sans-serif headline, the eye immediately reads hierarchy and human warmth without needing a single extra color.',
        'Set large grotesk headlines with negative letter-spacing (-0.035em to -0.045em) and tight leading (0.98 to 1.08). Give metadata labels in monospace generous tracking (0.12em to 0.16em) so structure stays calm and scannable.',
        'Resist the urge to highlight words with CSS gradients. Pure tonal contrast between warm bone ink and matte obsidian always ages better.',
      ],
    },
    {
      slug: 'zero-env-open-source-templates',
      date: 'Oct 2026',
      readTime: '3 min read',
      category: 'Architecture',
      title: 'Designing Zero-Config Templates Anyone Can Ship',
      excerpt:
        'Why removing unnecessary environment variables, API keys, and hidden build steps turns a portfolio repo into a lasting community tool.',
      content: [
        'Open-source templates often ask too much before a user sees their first pixel: sign up for three headless services, copy a dozen secrets into .env, and debug build plugins.',
        'By keeping every piece of content in a single typed file, styling cleanly with CSS custom properties, and shipping ready-made Vercel SPA rewrites, anyone can fork, personalize, and deploy in under three minutes.',
      ],
    },
  ] as JournalPost[],

  faqs: [
    {
      question: 'Do I need any .env variables or API keys to run or deploy this?',
      answer:
        'None at all. Everything runs client-side with zero secrets, zero external CMS dependencies, and zero backend setup. Simply push to GitHub and connect to Vercel.',
    },
    {
      question: 'How do I customize the content and replace projects with my own?',
      answer:
        'Open src/data/portfolio.ts. Every name, bio, project case study, experience entry, testimonial, FAQ, and social link lives cleanly inside that single typed file.',
    },
    {
      question: 'Is this portfolio template free for personal and commercial use?',
      answer:
        'Yes. It is released under the MIT License — fork it, restyle it, ship your personal site or client showcase freely.',
    },
    {
      question: 'Does the 3D scene work smoothly on mobile and reduced-motion setups?',
      answer:
        'Yes. The Three.js hero scene caps pixel ratio automatically, responds gently to pointer/touch movement, handles resizing cleanly, and gracefully slows or freezes motion when prefers-reduced-motion is enabled.',
    },
  ] as FaqItem[],
} as const;
