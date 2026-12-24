import type {
  BeachBlastSlide,
  BrandCampaignPost,
  BrandExperienceItem,
  CraftSkillItem,
  FilmProject,
  InstagramGridItem,
  KitbashLetterItem,
  MakingOfChapter,
  ProcessDrawerItem
} from '../types/portfolio';

export const ARTIST_PROFILE = {
  fullName: 'Yashwanth Mukkara',
  shortName: 'Yashwanth M',
  roleTitle: 'Scriptwriter · Director · Editor · Lead Actor',
  badgeCode: 'NO. 001 — CINEMA ISSUE',
  locationTag: 'HYDERABAD & KANCHEEPURAM — FILMMAKER / EDITOR / ACTOR',
  email: 'yashpostbox9666@gmail.com',
  phone: '8639196516',
  instagramHandle: '@yashh_is_hhere',
  instagramUrl: 'https://www.instagram.com/yashh_is_hhere/',
  instagramVisionsHandle: '@yash_visions',
  instagramVisionsUrl: 'https://www.instagram.com/yash_visions/',
  instagramSquadHandle: '@_skibidi_squad__',
  instagramSquadUrl: 'https://www.instagram.com/_skibidi_squad__/',
  education: 'B.Tech in Electronics & Communication Engineering (ECE) · IIITDM Kancheepuram (2022–2026)',
  community: 'IIITDM Kancheepuram Cinematics Club & Skibidi Squad',
  resumeUrl: './Yashwanth_Mukkara_Resume.pdf',
  heroPortrait: './media/photos/hero-portrait.jpg',
  heroVideo: './media/videos/yashwanth_og_vid.mp4',
  skyCloudsBackdrop: './media/art/sky-clouds.jpg',
  screeningRoomBackdrop: './media/art/screening-room.jpg',
  typewriterStatuses: [
    'currently: writing original screenplays',
    'currently: editing all reels & micro-shorts',
    'currently: directing indie short films',
    'currently: creating ad reels & brand campaigns',
    'currently: honored by IIITDM Cinematics Club'
  ]
} as const;

export const CRAFT_SKILLS: CraftSkillItem[] = [
  {
    id: 'skill-narrative-edit',
    category: 'POST-PRODUCTION',
    title: 'Narrative & Micro-Short Editing',
    detail: 'Edited The Parallel One 1-min micro-short from rough assembly to final rhythm lock, pacing, and glitch title cuts.',
    badge: 'SHORT FILM EDITOR'
  },
  {
    id: 'skill-reel-edit',
    category: 'SHORT-FORM CUTS',
    title: 'Reel Editing & Beat-Sync Pacing',
    detail: 'Edited every action, collab, and aesthetic reel across @yashh_is_hhere and @yash_visions with tight audio-hit timing.',
    badge: 'ALL REELS EDITED'
  },
  {
    id: 'skill-sfx-grade',
    category: 'FINISHING',
    title: 'SFX Layering & Color Grading',
    detail: 'Sculpting impact sound cues, risers, 35mm monochrome contrast, and warm tungsten looks for high-retention storytelling.',
    badge: 'SFX & COLOR'
  },
  {
    id: 'skill-story-act',
    category: 'ON-SET CRAFT',
    title: 'Screenwriting, Direction & Lead Acting',
    detail: 'Co-writing ensemble scripts, directing micro-shorts, and anchoring emotional and action beats as lead performer.',
    badge: 'WRITER · DIRECTOR · ACTOR'
  },
  {
    id: 'skill-digital-marketing',
    category: 'DIGITAL MARKETING · BRAND GROWTH',
    title: 'Social Media Lead Generation & Ad Creatives',
    detail: 'Designing high-converting visual campaigns across Instagram, Facebook & LinkedIn plus promotional brochures, posters, banners, Instagram Reels & YouTube Shorts.',
    badge: 'LEADS GEN · REELS · AD CREATIVES'
  },
  {
    id: 'skill-brand-design',
    category: 'BRANDING & VENTURE DESIGN',
    title: 'Brand Identity, Pitch Decks & UI Mockups',
    detail: 'Building startup branding assets, investor pitch decks, visual infographics, sustainable product concepts, and early prototype UI mockups.',
    badge: 'BRAND ASSETS · PITCH DECKS · UI'
  }
];

export const BRAND_EXPERIENCES: BrandExperienceItem[] = [
  {
    id: 'exp-sri-hari-hara',
    organization: 'Sri Hari Hara Properties Private Limited',
    period: 'Nov 2024 – Present',
    roleTitle: 'Social Media Leads Generation by Content Creation',
    categoryBadge: 'REAL ESTATE · PERFORMANCE CONTENT',
    deliverables: ['Instagram Reels', 'YouTube Shorts', 'Brochures', 'Posters & Banners', 'Instagram / FB / LinkedIn'],
    highlights: [
      'Designed visual content for social media (Instagram, Facebook, LinkedIn), boosting brand visibility and audience engagement.',
      'Created marketing materials including brochures, posters, banners, and video ad creatives (Instagram Reels and YouTube Shorts) for company and brand promotions.',
      'Partnered with the marketing team to develop digital campaign strategies that increased qualified leads.'
    ],
    reelsSlotNote: '7 live campaign creatives embedded below (@sriharihara_properties)'
  },
  {
    id: 'exp-beach-blast',
    organization: 'Beach Blast',
    stageTag: 'Incubation Stage',
    period: 'Aug 2024 – Present',
    roleTitle: 'Founder | Digital Marketing Specialist',
    categoryBadge: 'CLEAN-TECH VENTURE · BRANDING',
    deliverables: ['Brand Identity', 'Investor Pitch Decks', 'Infographics', 'Product Visuals', 'Prototype UI Mockups'],
    highlights: [
      'Designed branding assets and visual concepts for an innovative air-based beach cleaning product.',
      'Created pitch decks, infographics, and promotional materials to support digital marketing and investor outreach.',
      'Contributed to sustainable product design visuals and UI mockups for early-stage hardware and digital prototypes.'
    ],
    reelsSlotNote: 'Interactive 10-slide ThinkStartup deck, 3D CAD prototype, surveys & concept video below'
  }
];

export const SRI_HARI_HARA_POSTS: BrandCampaignPost[] = [
  {
    id: 'shh-1',
    shortcode: 'DWVqzygEj50',
    projectSeries: 'Indraprastha Phase II',
    formatLabel: 'CAMPAIGN POSTER',
    mediaType: 'post',
    title: 'Indraprastha – The Divine Village (Phase II)',
    location: 'Hajipally, Shadnagar Town',
    dateLabel: 'Mar 26, 2026',
    collaborators: '@sriharihara_properties × @ms.deva69',
    captionExcerpt:
      'Premium villa plots in a gated community at Hajipally, Shadnagar featuring CC roads, underground drainage, children’s park & rainwater harvesting.',
    keySpecs: ['Starting ₹24 Lakhs', '147 – 300 Sq. Yds', 'Gated Community'],
    permalink: 'https://www.instagram.com/p/DWVqzygEj50/',
    embedUrl: 'https://www.instagram.com/p/DWVqzygEj50/embed/'
  },
  {
    id: 'shh-2',
    shortcode: 'DWVos2Pko0z',
    projectSeries: 'Maitreya @ Fourth City',
    formatLabel: 'GROWTH AD',
    mediaType: 'post',
    title: 'Maitreya @ Fourth City – Premium Villa Plots',
    location: 'Srisailam Highway · Fourth City Belt',
    dateLabel: 'Mar 25, 2026',
    collaborators: '@sriharihara_properties × @ms.deva69',
    captionExcerpt:
      'DTCP & TS RERA approved layout 25 mins from Airport along Srisailam Highway with 40 & 30 ft CC roads and 100% Vastu planning.',
    keySpecs: ['Starting ₹22 Lakhs', '167 – 600 Sq. Yds', 'DTCP & TS RERA'],
    permalink: 'https://www.instagram.com/p/DWVos2Pko0z/',
    embedUrl: 'https://www.instagram.com/p/DWVos2Pko0z/embed/'
  },
  {
    id: 'shh-3',
    shortcode: 'DWRZBxZkucy',
    projectSeries: 'Indraprastha Phase II',
    formatLabel: 'AI VISUAL AD',
    mediaType: 'post',
    title: 'Indraprastha Phase II – HMDA Infrastructure Highlight',
    location: 'Hajipally Village, Shadnagar Town',
    dateLabel: 'Mar 24, 2026',
    collaborators: '@sriharihara_properties × @ms.deva69',
    captionExcerpt:
      'AI-assisted campaign visual showcasing HMDA & RERA approved gated villa plots with ready 40 & 33 ft CC roads and avenue plantation.',
    keySpecs: ['Starting ₹24 Lakhs', 'HMDA & RERA', 'Ready Infrastructure'],
    permalink: 'https://www.instagram.com/p/DWRZBxZkucy/',
    embedUrl: 'https://www.instagram.com/p/DWRZBxZkucy/embed/'
  },
  {
    id: 'shh-4',
    shortcode: 'DWOsxKMEkJU',
    projectSeries: 'Gachibowli Commercial',
    formatLabel: 'COMMERCIAL AD',
    mediaType: 'post',
    title: '1,500 Sq. Yds Commercial Plot – Near WIPRO Campus',
    location: 'Gachibowli, Hyderabad IT Corridor',
    dateLabel: 'Mar 23, 2026',
    collaborators: '@sriharihara_properties × @ms.deva69',
    captionExcerpt:
      '100 ft road-facing, East-facing landmark commercial parcel adjacent to WIPRO campus designed for corporate HQ or retail hub inquiries.',
    keySpecs: ['1,500 Sq. Yds', '₹2L / Sq. Yd', '100 ft Road-Facing'],
    permalink: 'https://www.instagram.com/p/DWOsxKMEkJU/',
    embedUrl: 'https://www.instagram.com/p/DWOsxKMEkJU/embed/'
  },
  {
    id: 'shh-5',
    shortcode: 'DWNx0W_EiTI',
    projectSeries: 'Maitreya @ Fourth City',
    formatLabel: 'INVESTMENT AD',
    mediaType: 'post',
    title: 'Maitreya @ Fourth City – Corridor Connectivity Ad',
    location: 'Srisailam Highway Growth Belt',
    dateLabel: 'Mar 22, 2026',
    collaborators: '@sriharihara_properties × @ms.deva69',
    captionExcerpt:
      'Lead-generation creative spotlighting ORR & Airport connectivity, underground utilities, and water connection to every plot.',
    keySpecs: ['Starting ₹22 Lakhs', '167 – 600 Sq. Yds', 'ORR & Airport Access'],
    permalink: 'https://www.instagram.com/p/DWNx0W_EiTI/',
    embedUrl: 'https://www.instagram.com/p/DWNx0W_EiTI/embed/'
  },
  {
    id: 'shh-6',
    shortcode: 'DWNr8lEkgQY',
    projectSeries: 'Indraprastha Phase II',
    formatLabel: 'AI CONCEPT POSTER',
    mediaType: 'post',
    title: 'Shadnagar Growth Corridor – Immediate Registration',
    location: 'Shadnagar Town, Telangana',
    dateLabel: 'Mar 22, 2026',
    collaborators: '@sriharihara_properties × @ms.deva69',
    captionExcerpt:
      'Conversion-focused AI ad visual targeting weekend-home and future-villa buyers with 100% Vastu and immediate registration messaging.',
    keySpecs: ['Starting ₹25 Lakhs', '147 – 300 Sq. Yds', 'Immediate Registration'],
    permalink: 'https://www.instagram.com/p/DWNr8lEkgQY/',
    embedUrl: 'https://www.instagram.com/p/DWNr8lEkgQY/embed/'
  },
  {
    id: 'shh-7',
    shortcode: 'DD2BrPIS0jz',
    projectSeries: 'Maitreya @ Fourth City',
    formatLabel: '4-SLIDE CAROUSEL',
    mediaType: 'carousel',
    title: 'SpaceVision’s Maitreya – Launch Brochure Carousel',
    location: 'Srisailam Highway · Hyderabad',
    dateLabel: 'Dec 21, 2024',
    collaborators: '@sriharihara_properties',
    captionExcerpt:
      'Four-slide digital brochure highlighting Fourth City proximity, Srisailam Highway & Regional Ring Road links, 25 mins from Shamshabad Airport.',
    keySpecs: ['4-Slide Carousel', 'DTCP Approved', '25m to RGIA Airport'],
    permalink: 'https://www.instagram.com/p/DD2BrPIS0jz/',
    embedUrl: 'https://www.instagram.com/p/DD2BrPIS0jz/embed/'
  }
];

export const BEACH_BLAST_DECK_SLIDES: BeachBlastSlide[] = [
  {
    slideNumber: 1,
    kicker: 'SLIDE 01 · BRAND IDENTITY',
    title: 'Beach Blast — Effortless Sand Removal, Ultimate Freshness!',
    summaryBullets: [
      'Air-based walk-in sand removal booth designed for high-footfall beaches, resorts & tourism zones.',
      'Visual identity system combining sun, ocean wave motif, navy typography, and product mascot/booth mockup.'
    ],
    metricBadge: 'THINKSTARTUP DECK',
    visualAsset: {
      src: './media/beachblast/beachblast-concept-booth.png',
      caption: 'Beach Blast Branded Product Booth Concept & Logomark',
      kind: 'image'
    }
  },
  {
    slideNumber: 2,
    kicker: 'SLIDE 02 · PROBLEM STATEMENT',
    title: 'Sand: A Sticky Problem at Every Beach (n = 53 Surveyed)',
    summaryBullets: [
      '64.2% of beachgoers struggle with wet sand clinging to skin and 45.3% cite discomfort while changing clothes.',
      '34% track loose sand into cars & homes; traditional towel wiping is messy and nearby public showers are scarce.'
    ],
    metricBadge: '53 SURVEY RESPONSES',
    visualAsset: {
      src: './media/beachblast/beachblast-survey-painpoints.png',
      caption: 'Primary User Research — Beach Visit Pain Points (n = 53)',
      kind: 'image'
    }
  },
  {
    slideNumber: 3,
    kicker: 'SLIDE 03 · OUR SOLUTION',
    title: 'Enclosed Air-Blast Pod Concept & Walkthrough Video',
    summaryBullets: [
      'Step-in ventilated booth with multi-angle directional air nozzles that remove dry and damp sand in seconds.',
      'Zero wasted freshwater compared to beach showers while keeping sand safely contained on the shoreline.'
    ],
    metricBadge: 'CONCEPT DEMO VIDEO',
    visualAsset: {
      src: './media/beachblast/beachblast-pitch-video.mp4',
      caption: 'Beach Blast ThinkStartup Embedded Concept Demo Video',
      kind: 'video'
    }
  },
  {
    slideNumber: 4,
    kicker: 'SLIDE 04 · PRODUCT FEATURES',
    title: 'User-Validated Feature Priorities',
    summaryBullets: [
      'Top respondent priorities: Effective sand removal (69.8%), Easy beach/parking access (54.7%), Eco-friendly operation (49.1%).',
      'Engineered for quick <1 minute sessions (39.6%) with optional fresh scent/cooling and private changing comfort.'
    ],
    metricBadge: '69.8% TOP PRIORITY',
    visualAsset: {
      src: './media/beachblast/beachblast-survey-features.png',
      caption: 'Primary User Research — Desired Pod Features (n = 53)',
      kind: 'image'
    }
  },
  {
    slideNumber: 5,
    kicker: 'SLIDE 05 · COMPETITOR EDGE',
    title: '3D Prototype Concept vs Existing Alternatives',
    summaryBullets: [
      'Early 3D wheeled CAD cabin mockup built for rapid shoreline deployment and enclosed user privacy.',
      'First-mover advantage: no enclosed, hygienic air-based beach cleaning pod exists vs poorly maintained showers & towels.'
    ],
    metricBadge: '3D CAD PROTOTYPE',
    visualAsset: {
      src: './media/beachblast/beachblast-cad-prototype.jpg',
      caption: 'Early 3D CAD Wheeled Cabin Prototype Mockup',
      kind: 'image'
    }
  },
  {
    slideNumber: 6,
    kicker: 'SLIDE 06 · USP & IMPACT',
    title: 'Sustainability, Comfort & High Social Impact',
    summaryBullets: [
      'Eliminates heavy coastal water waste by replacing fresh-water rinses with high-efficiency closed-cabin airflow.',
      'Built for accessible coastal deployment with clean aesthetic branding and zero single-use wipes.'
    ],
    metricBadge: 'ECO-FIRST DESIGN',
    visualAsset: {
      src: './media/beachblast/beachblast-concept-booth.png',
      caption: 'Sustainable Shoreline Pod Visual Identity',
      kind: 'image'
    }
  },
  {
    slideNumber: 7,
    kicker: 'SLIDE 07 · FEASIBILITY & UNIT ECONOMICS',
    title: 'Solar-Hybrid Airflow Architecture & 2–3 Month Break-Even',
    summaryBullets: [
      'Technical stack: PV solar array -> DC-AC -> Battery storage -> PID-controlled high-velocity fan inside Sand Dryer Cabin.',
      'Business model: ₹30–₹50 pay-per-use pricing targeting 2–3 month break-even plus franchises, leases & digital sponsorships.'
    ],
    metricBadge: '₹30–₹50 · 2–3 MO ROI',
    visualAsset: {
      src: './media/beachblast/beachblast-system-diagram.png',
      caption: 'PV Solar + Battery + PID Airflow System Architecture Diagram',
      kind: 'image'
    }
  },
  {
    slideNumber: 8,
    kicker: 'SLIDE 08 · TRACTION ROADMAP',
    title: '6-Stage Venture Execution Pipeline',
    summaryBullets: [
      'Stage 1: Market Feasibility & 53-User Validation -> Stage 2: Product Development -> Stage 3: Partnership Initiation.',
      'Stage 4: Beachfront Pilot Programs -> Stage 5: User Feedback Integration -> Stage 6: Fundraising & Commercial Entry.'
    ],
    metricBadge: '6 EXECUTION STAGES',
    visualAsset: {
      src: './media/beachblast/beachblast-cad-prototype.jpg',
      caption: 'Incubation Development & Pilot Prototyping Visual',
      kind: 'image'
    }
  },
  {
    slideNumber: 9,
    kicker: 'SLIDE 09 · FUTURE SCOPE',
    title: 'Connected Coastal Ecosystem & Safety Extensions',
    summaryBullets: [
      'Global franchise/resort scaling, in-cabin digital sponsor screens, mobile booking & rewards app, and kids/pets/athletes pods.',
      'Trackable Visitor Entry Tags and AI-assisted drowning detection & smart coastal emergency alerts.'
    ],
    metricBadge: 'RESORTS + AI SAFETY',
    visualAsset: {
      src: './media/beachblast/beachblast-system-diagram.png',
      caption: 'Modular Smart Pod Expansion Blueprint',
      kind: 'image'
    }
  },
  {
    slideNumber: 10,
    kicker: 'SLIDE 10 · FOUNDING TEAM',
    title: 'ThinkStartup Venture Leadership',
    summaryBullets: [
      'Sai Rishitha Chalamalasetti — Founder | Yashwanth Mukkara — Co-Founder & Digital Marketing Specialist.',
      'Full creative direction of brand identity, primary market research infographics, pitch deck design & prototype UI visuals.'
    ],
    metricBadge: 'CO-FOUNDER',
    visualAsset: {
      src: './media/beachblast/beachblast-concept-booth.png',
      caption: 'Beach Blast ThinkStartup Presentation',
      kind: 'image'
    }
  }
];

export const INSTAGRAM_HIGHLIGHTS = [
  { label: 'Farewell ❤️', image: './media/photos/bts-beach-2.jpg', url: 'https://www.instagram.com/yashh_is_hhere/' },
  { label: 'Pondicherry 💅', image: './media/photos/bts-beach-1.jpg', url: 'https://www.instagram.com/yashh_is_hhere/' },
  { label: '🎞️✨ Cinema Reels', image: './media/photos/ig-cover-3.jpg', url: 'https://www.instagram.com/yash_visions/' },
  { label: 'MAD x 808 Crew', image: './media/photos/bts-night-quarry.jpg', url: 'https://www.instagram.com/_skibidi_squad__/' },
  { label: '808 Cuts', image: './media/photos/still-808-earphone.jpg', url: 'https://www.instagram.com/yashh_is_hhere/' }
];

export const PROCESS_DRAWERS: ProcessDrawerItem[] = [
  {
    id: 'premise',
    stepNumber: '01',
    label: 'PREMISE',
    headline: '01 · STORY & PREMISE',
    description: 'Start with a razor-sharp human conflict before writing a single line of dialogue.',
    metricTag: 'HOOK SCAN 94%'
  },
  {
    id: 'screenplay',
    stepNumber: '02',
    label: 'SCRIPT',
    headline: '02 · SCREENPLAY & PACING',
    description: 'Shape tension, rhythm, and scene beats in collaborative writers rooms.',
    metricTag: 'DRAFT REV v4'
  },
  {
    id: 'act_direct',
    stepNumber: '03',
    label: 'PERFORM',
    headline: '03 · LEAD ACTING & DIRECTION',
    description: 'Step into the character, align crew framing, and anchor emotional stakes on set.',
    metricTag: 'TAKE LOCKED 99%'
  },
  {
    id: 'edit_cut',
    stepNumber: '04',
    label: 'EDIT & CUT',
    headline: '04 · VIDEO EDITING, SFX & SCREENING',
    description: 'Cut the timeline, sync SFX & color grade — personally editing all reels and The Parallel One short film.',
    metricTag: 'EDITOR · AWARD WINNER'
  }
];

export const FILM_PROJECTS: FilmProject[] = [
  {
    id: 'mad-x-808',
    tab: 'films',
    title: 'MAD x 808',
    year: '2025',
    tagline: 'Co-writing the narrative framework and delivering an intense lead performance in an award-winning short film.',
    roleSummary: 'Co-Scriptwriter · Lead Actor',
    tags: ['Short Film', 'Drama & Action', 'Co-Scriptwriter', 'Lead Actor', 'Award Winner'],
    posterImage: './media/photos/poster-mad-808.jpg',
    posterCaption: 'Official Poster — YASH in MAD x 808 (A Film by Dinesh Karthik)',
    accolade: 'Award-Winning Short Film · Skibidi Squad Presents',
    synopsis:
      'Collaborated closely with the writing room to craft the story spine of MAD x 808 while anchoring the emotional and dramatic arcs as the lead actor across outdoor campus dialogues and high-energy confrontation beats.',
    credits: [
      { label: 'My Roles', value: 'Co-Scriptwriter & Lead Actor' },
      { label: 'Written & Directed By', value: 'Dinesh Karthik (Skibidi Squad)' },
      { label: 'Lead Cast', value: 'Yashwanth, Bhavyasri, Chaitanya, Billa' },
      { label: 'Crew & Ensemble', value: 'Padmateja, Harsha, Akhil, Rahul, Bhargav, Sasank, Prabhas, Manikanta, Suryachandra' }
    ],
    galleryImages: [
      { src: './media/photos/poster-mad-808.jpg', caption: 'Official Release Poster' },
      { src: './media/photos/still-808-earphone.jpg', caption: 'Scene Still — Shared Earphone Beat' },
      { src: './media/photos/still-808-bench.jpg', caption: 'Scene Still — Bench Sequence' }
    ],
    videos: [
      { title: 'MAD x 808 — Live Hall Audience Response (Angle I)', src: './media/videos/808_response_video.mp4', badge: 'REACTION 01' },
      { title: 'MAD x 808 — Live Screening Audience Response (Angle II)', src: './media/videos/808_response_video2.mp4', badge: 'REACTION 02' }
    ],
    posterTheme: 'crimson'
  },
  {
    id: 'the-destiny',
    tab: 'films',
    title: 'THE DESTINY',
    year: '2025',
    tagline: 'Team-written high-stakes crime & ambition caper honored by the IIITDM Kancheepuram Cinematics Club.',
    roleSummary: 'Co-Scriptwriter · Lead Actor',
    tags: ['Short Film', 'Caper Thriller', 'IIITDM Cinematics Club', 'Lead Actor'],
    posterImage: './media/photos/poster-the-destiny.jpg',
    posterCaption: 'Official Poster — YASH & BILLA in The Destiny',
    accolade: 'Honored by IIITDM Kancheepuram Cinematics Club',
    synopsis:
      'Co-wrote pivotal dialogue and screenplay sequences in a team-driven writers room, then helmed the primary cast opposite Billa as an ambitious protagonist chasing fortune across grit and betrayal.',
    credits: [
      { label: 'My Roles', value: 'Co-Scriptwriter & Main Lead Cast' },
      { label: 'Written & Directed By', value: 'Dinesh Karthik' },
      { label: 'Starring', value: 'Yash & Billa (Skibidi Squad)' },
      { label: 'Honor', value: 'IIITDM Kancheepuram Cinematics Club Award' }
    ],
    galleryImages: [
      { src: './media/photos/poster-the-destiny.jpg', caption: 'The Destiny — Official Two-Shot Poster' },
      { src: './media/photos/bts-night-quarry.jpg', caption: 'The Destiny — Fight Scene BTS Wrap (Night Quarry)' }
    ],
    posterTheme: 'steel'
  },
  {
    id: 'the-parallel-one',
    tab: 'films',
    title: 'THE PARALLEL ONE',
    year: '2025',
    tagline: 'Writer, screenwriter, director, editor & solo lead in an award-winning 1-minute micro-short exploring alternate reality.',
    roleSummary: 'Writer · Director · Editor · Solo Lead',
    tags: ['1-Min Micro-Short', 'Sci-Fi Mystery', 'Director', 'Editor', 'Solo Lead', 'Award Winner'],
    posterImage: './media/photos/poster-parallel-one.jpg',
    posterCaption: 'Title Card — The Parallel One (Paraverse Guide)',
    accolade: 'Award-Winning 1-Minute Micro-Short',
    synopsis:
      'Conceived, scripted, directed, edited, and acted in a hyper-condensed 60-second speculative concept ("Paraverse Guide") — using razor-sharp timeline cuts, glitch typography, sound pacing, and tight framing to deliver an unforgettable twist inside a single minute.',
    credits: [
      { label: 'Story · Screenplay · Direction', value: 'Yashwanth Mukkara' },
      { label: 'Video Editing & Pacing', value: 'Yashwanth Mukkara' },
      { label: 'Lead Cast', value: 'Yashwanth Mukkara (Solo Lead)' },
      { label: 'Cinematography & Set Support', value: 'Padma Teja' },
      { label: 'Result', value: 'Award Winner — Condensing full arc in 60s' }
    ],
    galleryImages: [
      { src: './media/photos/poster-parallel-one.jpg', caption: 'Paraverse Guide Official Title Card' }
    ],
    instagramEmbedUrl: 'https://www.instagram.com/reel/DMxj7hKP7VZ/embed/',
    posterTheme: 'midnight'
  },
  {
    id: 'mad-808-audience-vol1',
    tab: 'reactions',
    title: 'MAD x 808 — Audience Response I',
    year: '2025',
    tagline: 'Live lecture-hall crowd cheering and standing reaction captured during the MAD x 808 campus screening.',
    roleSummary: 'Short Film Screening · Audience Reaction',
    tags: ['Audience Response', 'MAD x 808', 'Live Screening', 'Playable MP4'],
    posterImage: './media/photos/poster-mad-808.jpg',
    posterCaption: 'Live College Auditorium Audience Response — Angle I',
    previewVideoSrc: './media/videos/808_response_video.mp4',
    synopsis:
      'Real-time audience reaction filmed from the front-left of the packed IIITDM Kancheepuram lecture hall as viewers cheered and stood up during key confrontation moments of MAD x 808.',
    credits: [
      { label: 'Featured Short Film', value: 'MAD x 808 (2025)' },
      { label: 'Clip Type', value: 'Live Screening Audience Response (Angle I · 7s)' },
      { label: 'Yashwanth Roles in Film', value: 'Co-Scriptwriter & Lead Actor' }
    ],
    videos: [
      { title: 'MAD x 808 — Live Lecture Hall Reaction I', src: './media/videos/808_response_video.mp4', badge: 'LIVE 01' }
    ],
    posterTheme: 'crimson'
  },
  {
    id: 'mad-808-audience-vol2',
    tab: 'reactions',
    title: 'MAD x 808 — Audience Response II',
    year: '2025',
    tagline: 'Wide auditorium view showing all three screening projection displays and excited audience reactions.',
    roleSummary: 'Short Film Screening · Audience Reaction',
    tags: ['Audience Response', 'MAD x 808', 'Auditorium Screening', 'Playable MP4'],
    posterImage: './media/photos/poster-mad-808.jpg',
    posterCaption: 'Live College Auditorium Audience Response — Angle II',
    previewVideoSrc: './media/videos/808_response_video2.mp4',
    synopsis:
      'Wide rear-to-front hall shot capturing all three projection screens alongside spontaneous cheering in the middle rows during the MAD x 808 screening.',
    credits: [
      { label: 'Featured Short Film', value: 'MAD x 808 (2025)' },
      { label: 'Clip Type', value: 'Live Screening Audience Response (Angle II · 4s)' },
      { label: 'Yashwanth Roles in Film', value: 'Co-Scriptwriter & Lead Actor' }
    ],
    videos: [
      { title: 'MAD x 808 — Live Auditorium Reaction II', src: './media/videos/808_response_video2.mp4', badge: 'LIVE 02' }
    ],
    posterTheme: 'amber'
  },
  {
    id: 'og-elevator-reel',
    tab: 'experiments',
    title: 'OG — Elevator Cut',
    year: '2026',
    tagline: 'Symmetrical monochrome stillness, katana screen-presence choreography & tight edit test.',
    roleSummary: 'Lead Actor · Concept · Editor',
    tags: ['Screen Test', 'Katana Blocking', 'Self-Edited', 'Playable MP4'],
    posterImage: './media/photos/still-og-elevator.jpg',
    posterCaption: 'Frame Grab — Elevator Threshold Standoff',
    previewVideoSrc: './media/videos/yashwanth_og_vid.mp4',
    synopsis:
      'A high-contrast silhouette and motion test exploring posture, slow-burn tension inside a steel elevator frame, stylized katana choreography, and crisp cut pacing.',
    credits: [
      { label: 'Performer, Blocking & Edit', value: 'Yashwanth Mukkara' },
      { label: 'Framing Focus', value: 'Centered Corridor Symmetry & Rim Light' },
      { label: 'Instagram Handle', value: '@yashh_is_hhere / @yash_visions' }
    ],
    galleryImages: [
      { src: './media/photos/still-og-elevator.jpg', caption: 'Elevator Threshold Frame' },
      { src: './media/photos/still-og-duo.jpg', caption: 'Orange Tungsten Duo Still' }
    ],
    videos: [
      { title: 'Yashwanth — OG Elevator Cut', src: './media/videos/yashwanth_og_vid.mp4', badge: '3S CUT' }
    ],
    posterTheme: 'noir'
  },
  {
    id: 'orange-noir-dialogue',
    tab: 'experiments',
    title: 'Amber Noir — Scene Study',
    year: '2026',
    tagline: 'Warm tungsten wall staging & dual-actor intensity framing study.',
    roleSummary: 'Lead Actor · Mise-en-Scène',
    tags: ['Lighting Test', 'Noir Staging', 'Duo Chemistry'],
    posterImage: './media/photos/still-og-duo.jpg',
    posterCaption: 'Amber Tungsten Look Test',
    synopsis:
      'Single-source amber tungsten key light sculpted against weathered plaster to test stillness, posture symmetry, and antagonistic duo presence.',
    credits: [
      { label: 'Cast', value: 'Yashwanth & Co-Performer' },
      { label: 'Visual Key', value: 'Single Hard Amber Back-Edge Fill' }
    ],
    galleryImages: [
      { src: './media/photos/still-og-duo.jpg', caption: 'Amber Noir Framing Test' },
      { src: './media/photos/still-og-elevator.jpg', caption: 'Companion Elevator Test' }
    ],
    posterTheme: 'amber'
  }
];

export const KITBASH_LETTERS: KitbashLetterItem[] = [
  {
    letter: 'M',
    word: 'MISE-EN-SCÈNE',
    detail: 'Composing light, props, and blocking so every frame speaks before a word is uttered.',
    hardwareHint: '35MM GATE'
  },
  {
    letter: 'A',
    word: 'ACTING & PRESENCE',
    detail: 'Embodying the lead arc in MAD x 808, The Destiny, and The Parallel One.',
    hardwareHint: 'SLATE CHEVRON'
  },
  {
    letter: 'K',
    word: 'KATANA & CHOREOGRAPHY',
    detail: 'Physical precision and disciplined body language on camera.',
    hardwareHint: 'LIME TRIGGER'
  },
  {
    letter: 'I',
    word: 'IMPROVISATION',
    detail: 'Staying alive in the scene with co-actors when magic happens off-script.',
    hardwareHint: 'REC TALLY'
  },
  {
    letter: 'N',
    word: 'NARRATIVE EDITING',
    detail: 'Editing all reels and The Parallel One micro-short with tight pacing, rhythm, and 60-second twist timing.',
    hardwareHint: 'TIMELINE CUT'
  },
  {
    letter: 'G',
    word: 'GRIP & CREW SPIRIT',
    detail: 'Coordinating actors, DOPs, SFX artists, and location shoots from midnight quarries to dawns at the beach.',
    hardwareHint: 'CAMERA DIAL'
  },
  {
    letter: 'O',
    word: 'ON-SET DIRECTION',
    detail: 'Translating the written screenplay cleanly from writers room into final picture lock.',
    hardwareHint: 'F/1.4 OPTIC'
  },
  {
    letter: 'F',
    word: 'FINAL CUT & SOUND',
    detail: 'Pairing SFX hits, color grading, and dialogue clarity for reels and theatrical club screenings.',
    hardwareHint: 'TIMECODE LCD'
  }
];

export const MAKING_OF_CHAPTERS: MakingOfChapter[] = [
  {
    id: 'ch-1',
    index: '001',
    title: 'THE THRESHOLD STANDOFF',
    subtitle: 'OG Character Test · Elevator Silhouette',
    year: '2026',
    location: 'Elevator Set · Monochrome',
    coverImage: './media/photos/still-og-elevator.jpg',
    accentColor: '#1e293b',
    tapeLabel: 'LEAD REEL',
    storyNote: 'Constructed around dead-center corridor symmetry: pure stillness before the strike.',
    captionHandwritten: 'hold the breath before doors open',
    relatedProjectId: 'og-elevator-reel',
    videoSrc: './media/videos/yashwanth_og_vid.mp4'
  },
  {
    id: 'ch-2',
    index: '002',
    title: 'TUNGSTEN TWO-SHOT',
    subtitle: 'Orange Wall Chiaroscuro Look Test',
    year: '2026',
    location: 'Studio Room',
    coverImage: './media/photos/still-og-duo.jpg',
    accentColor: '#c2410c',
    tapeLabel: 'LOOK TEST',
    storyNote: 'Testing warm tungsten shadow contrast between two rivals leaning on bare drywall.',
    captionHandwritten: 'warm shadow & silence',
    relatedProjectId: 'orange-noir-dialogue'
  },
  {
    id: 'ch-3',
    index: '003',
    title: 'SHARED SCORE — MAD x 808',
    subtitle: 'Scene Still · Emotional Beat With Co-Actor',
    year: '2025',
    location: 'IIITDM Kancheepuram Canopy',
    coverImage: './media/photos/still-808-earphone.jpg',
    accentColor: '#15803d',
    tapeLabel: 'SCENE 14',
    storyNote: 'Intimate wired-earphone beat showcasing quiet vulnerability beneath the main conflict.',
    captionHandwritten: 'listen closely · take 03',
    relatedProjectId: 'mad-x-808'
  },
  {
    id: 'ch-4',
    index: '004',
    title: 'THE BENCH SEQUENCE',
    subtitle: 'Scene Still · Bench Blocking · MAD x 808',
    year: '2025',
    location: 'Campus Courtyard',
    coverImage: './media/photos/still-808-bench.jpg',
    accentColor: '#047857',
    tapeLabel: 'BLOCKING',
    storyNote: 'Natural afternoon backlight framed to let dialogue and micro-expressions carry the beat.',
    captionHandwritten: 'between cues on set',
    relatedProjectId: 'mad-x-808'
  },
  {
    id: 'ch-5',
    index: '005',
    title: 'THE DESTINY — FIGHT SCENE BTS WRAP',
    subtitle: 'Night Quarry Crew Wrap · The Destiny',
    year: '2025',
    location: 'Crushed Stone Quarry · Night Shoot',
    coverImage: './media/photos/bts-night-quarry.jpg',
    accentColor: '#3730a3',
    tapeLabel: 'FIGHT WRAP',
    storyNote: 'Fight scene BTS wrap at the crushed-stone quarry with the leather duffel bag prop, work floodlights, and the crew after midnight.',
    captionHandwritten: '02:15 AM — fight scene wrap!',
    relatedProjectId: 'the-destiny'
  },
  {
    id: 'ch-6',
    index: '006',
    title: 'PONDICHERRY COASTAL UNIT',
    subtitle: 'Ensemble Memory · Pondicherry Coast',
    year: '2025',
    location: 'Pondicherry Coastline',
    coverImage: './media/photos/bts-beach-1.jpg',
    accentColor: '#0369a1',
    tapeLabel: 'COASTAL',
    storyNote: 'Golden hour by the surf with the ensemble cast and friends outside campus.',
    captionHandwritten: 'salt air & storyboards'
  },
  {
    id: 'ch-7',
    index: '007',
    title: 'FAREWELL BEACH WRAP',
    subtitle: 'Full Collective Portrait on the Sand',
    year: '2025',
    location: 'Coastline Location',
    coverImage: './media/photos/bts-beach-2.jpg',
    accentColor: '#0f766e',
    tapeLabel: '007 · WRAP',
    storyNote: 'The collective portrait of the friends and crew who brought campus cinema to life together.',
    captionHandwritten: 'Write. Direct. Tell Stories.'
  }
];

export const INSTAGRAM_GRID_ITEMS: InstagramGridItem[] = [
  {
    id: 'ig-1',
    shortcode: 'DZXKTYoKg5s',
    mediaType: 'reel',
    title: 'SKIBIDI SQUAD × POVS MATTER',
    caption: 'Collab action reel with @povs_matter & @yashh_is_hhere.',
    collabLine: '@povs_matter × @yashh_is_hhere',
    creditsNote: 'Actor & Editor: Yashwanth Mukkara · Collab Reel',
    permalink: 'https://www.instagram.com/reel/DZXKTYoKg5s/',
    embedUrl: 'https://www.instagram.com/reel/DZXKTYoKg5s/embed/',
    badge: 'COLLAB REEL',
    localPosterFallback: './media/photos/ig-cover-1.jpg'
  },
  {
    id: 'ig-2',
    shortcode: 'DMxj7hKP7VZ',
    mediaType: 'reel',
    title: 'THE PARALLEL ONE (1-Min Micro-Short)',
    caption: '“Not every story needs an hour. Sometimes, a minute is all it takes to move hearts.”',
    collabLine: '@_skibidi_squad__ × @yash_visions',
    creditsNote: 'Writer, Director, Editor & Actor: @yash_visions',
    likesLabel: '145 LIKES',
    permalink: 'https://www.instagram.com/reel/DMxj7hKP7VZ/',
    embedUrl: 'https://www.instagram.com/reel/DMxj7hKP7VZ/embed/',
    badge: 'SHORT FILM',
    localPosterFallback: './media/photos/ig-cover-2.jpg'
  },
  {
    id: 'ig-3',
    shortcode: 'DNaDMWbzYHh',
    mediaType: 'reel',
    title: 'FIRESTORM — OG Recreation',
    caption: '⚡ Recreation of the Firestorm — Actor & Editor: Yashwanth',
    collabLine: '@povs_matter × @_skibidi_squad__',
    creditsNote: 'Actor & Editor: Yash · Cast: @_billa.praveen, @dinesh_molleti',
    likesLabel: '528 LIKES',
    permalink: 'https://www.instagram.com/reel/DNaDMWbzYHh/',
    embedUrl: 'https://www.instagram.com/reel/DNaDMWbzYHh/embed/',
    badge: 'ACTION REEL',
    localPosterFallback: './media/photos/ig-cover-3.jpg'
  },
  {
    id: 'ig-4',
    shortcode: 'DVP78LJEwIv',
    mediaType: 'reel',
    title: 'EDITOR × ACTOR',
    caption: 'Creative collaboration edit showcase.',
    collabLine: '@povs_matter × @yashh_is_hhere',
    creditsNote: 'Editor & Lead Performer: @yashh_is_hhere',
    permalink: 'https://www.instagram.com/reel/DVP78LJEwIv/',
    embedUrl: 'https://www.instagram.com/reel/DVP78LJEwIv/embed/',
    badge: 'ACTOR EDIT',
    localPosterFallback: './media/photos/ig-cover-4.jpg'
  },
  {
    id: 'ig-5',
    shortcode: 'DVcso2pE8Mk',
    mediaType: 'reel',
    title: 'Three Headed Dragon.. 🐲',
    caption: 'Squad action & dynamic cut experiment.',
    collabLine: '@povs_matter × @_billa.praveen',
    creditsNote: 'Editor & Performer: Yashwanth · Ensemble: @povs_matter',
    permalink: 'https://www.instagram.com/reel/DVcso2pE8Mk/',
    embedUrl: 'https://www.instagram.com/reel/DVcso2pE8Mk/embed/',
    badge: 'SQUAD CUT',
    localPosterFallback: './media/photos/ig-cover-5.jpg'
  },
  {
    id: 'ig-6',
    shortcode: 'DSC1YMVEaZq',
    mediaType: 'reel',
    title: 'Run 🔁 Run',
    caption: 'Kinetic motion pacing & framing reel.',
    collabLine: '@yashh_is_hhere',
    creditsNote: 'Actor & Editor: @yashh_is_hhere · VC: @beyondtheframes.teja',
    likesLabel: '152 LIKES',
    permalink: 'https://www.instagram.com/reel/DSC1YMVEaZq/',
    embedUrl: 'https://www.instagram.com/reel/DSC1YMVEaZq/embed/',
    badge: 'MOTION REEL',
    localPosterFallback: './media/photos/ig-cover-6.jpg'
  },
  {
    id: 'ig-7',
    shortcode: 'DRrah4hEd-O',
    mediaType: 'reel',
    title: 'Where’s your favorite escape? ✈️',
    caption: 'Aesthetic travel & cinematic mood cut.',
    collabLine: '@yashh_is_hhere × @tejasedits_official_',
    creditsNote: 'Actor & Editor: @yashh_is_hhere · VC: @povs_matter',
    likesLabel: '201 LIKES',
    permalink: 'https://www.instagram.com/reel/DRrah4hEd-O/',
    embedUrl: 'https://www.instagram.com/reel/DRrah4hEd-O/embed/',
    badge: 'AESTHETIC',
    localPosterFallback: './media/photos/ig-cover-7.jpg'
  },
  {
    id: 'ig-8',
    shortcode: 'DVJmOyZAdnm',
    mediaType: 'post',
    title: '35MM Monochrome Film Strip (Carousel)',
    caption: 'Black-and-white analog frame portrait series.',
    collabLine: '@yashh_is_hhere',
    creditsNote: 'Multi-slide Portrait Carousel · @yashh_is_hhere',
    likesLabel: '147 LIKES',
    permalink: 'https://www.instagram.com/p/DVJmOyZAdnm/',
    embedUrl: 'https://www.instagram.com/p/DVJmOyZAdnm/embed/',
    badge: '35MM CAROUSEL',
    localPosterFallback: './media/photos/ig-cover-8.jpg'
  },
  {
    id: 'ig-9',
    shortcode: 'DU3JWm1EdAS',
    mediaType: 'post',
    title: '⛅ Daylight Portrait Series (Carousel)',
    caption: 'Golden hour photo set.',
    collabLine: '@yashh_is_hhere',
    creditsNote: 'Pc: @sagatu.manishii',
    likesLabel: '152 LIKES',
    permalink: 'https://www.instagram.com/p/DU3JWm1EdAS/',
    embedUrl: 'https://www.instagram.com/p/DU3JWm1EdAS/embed/',
    badge: 'STILLS CAROUSEL',
    localPosterFallback: './media/photos/ig-cover-9.jpg'
  }
];
