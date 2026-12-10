export type LeadershipPerson = {
  slug: string;
  initials: string;
  name: string;
  fullName?: string;
  role: string;
  headline?: string;
  shortBio?: string;
  bio: string[];
  tags: string[];
  featured?: boolean;
  wide?: boolean;
  photo?: string;
  gradient: string;
  gender?: 'Male' | 'Female' | 'Non-Binary';
  birthDate?: string;
  birthPlace?: string;
  nationality?: string;
  occupations?: string[];
  knowsAbout?: string[];
  sameAs?: string[];
  keyFacts?: { label: string; value: string }[];
  responsibilities?: string[];
  achievements?: string[];
  personalInfo?: {
    fullName: string;
    dateOfBirth: string;
    role: string;
    expertise: string;
  };
  companies?: {
    name: string;
    title: string;
    founded: string;
    detail: string;
  }[];
  platforms?: string[];
  cityNote?: string;
  cityNetwork?: string;
  characters?: string[];
  music?: string[];
  film?: string[];
  legacy?: string;
};

export const leadership: LeadershipPerson[] = [
  {
    slug: 'highness-hc',
    initials: 'HC',
    name: 'Highness Chinedu',
    fullName: 'Highness Chinedu Hc',
    role: 'Founder & Chief Executive Officer · Nicle, Inc.',
    headline: 'Pioneering AI Architect, Technology Entrepreneur, and Founder of the Nicer Ecosystem',
    shortBio:
      'Co-founder and CEO of Nicle, Inc. Visionary full-stack developer who began coding at 14, creating next-generation AI platforms, The Nicer City virtual metropolis, and the Nicer Ecosystem.',
    bio: [
      'Highness Chinedu is a visionary entrepreneur, software engineer, and creative artist who has revolutionized the intersection of technology and entertainment. Born on July 5, 1999, he has established himself as a pioneering force in the digital landscape through innovative platforms and creative ventures.',
      'As a multi-talented individual, Chinedu seamlessly blends his technical expertise in software development and web engineering with his artistic passion in music, film, and entertainment. This unique combination has enabled him to create groundbreaking platforms that merge cutting-edge technology with human creativity and connection.',
      'His entrepreneurial journey began in July 2019, when he founded his first technology company and started building the AI-powered platforms that led to Nicle.',
      'He co-founded Nicle alongside Justice Friday to focus on proprietary AI models, voice messaging and intelligent social platforms under the Nicer Ecosystem. Nicle, Inc. was incorporated in Delaware in November 2026.',
    ],
    tags: ['Entrepreneur', 'Software engineer', 'Music & film', 'AI innovation', 'Founder & CEO'],
    featured: true,
    photo: '/images/highness-hc.jpeg?v=3',
    gradient: 'linear-gradient(145deg, #ED3542, #7c5cfc 60%, #5b7cfa)',
    gender: 'Male',
    birthDate: '1999-07-05',
    birthPlace: 'Nigeria',
    nationality: 'Nigerian',
    occupations: [
      'Chief Executive Officer',
      'Software Engineer',
      'Artificial Intelligence Architect',
      'Music Producer & Songwriter',
      'Film Director',
    ],
    knowsAbout: [
      'Artificial Intelligence',
      'Full-Stack Software Architecture',
      'Distributed Systems',
      'Generative AI Models',
      'Virtual World Simulation',
      'Media & Entertainment Production',
    ],
    sameAs: [
      'https://nicleinc.com',
    ],
    keyFacts: [
      { label: 'Full Name', value: 'Highness Chinedu Hc' },
      { label: 'Date of Birth', value: 'July 5, 1999' },
      { label: 'Known For', value: 'Co-founding Nicle, Inc., The Nicer City' },
      { label: 'Current Role', value: 'Founder & CEO, Nicle, Inc.' },
      { label: 'Coding Since', value: 'Age 14 (Self-taught full-stack engineer)' },
      { label: 'Headquarters', value: 'Port Harcourt, Nigeria & Ontario, Canada' },
    ],
    companies: [
      {
        name: 'Nicle, Inc.',
        title: 'Founder & CEO',
        founded: 'November 17, 2026 (Delaware)',
        detail: 'Builds the Nicer ecosystem: AI-powered communication and social products for positive human connection. Incorporated in Delaware on November 17, 2026, with him as its director and secretary.',
      },
      {
        name: 'Hc Music',
        title: 'Founder & Executive Producer',
        founded: '2019',
        detail: 'Music record label division focusing on artist development, songwriting, sound engineering, and innovative music distribution.',
      },
      {
        name: 'Hc Studios Picture',
        title: 'Founder & Director',
        founded: '2019',
        detail: 'Film and visual media production company creating cinematic narratives and pioneering digital entertainment experiences.',
      },
    ],
    platforms: ['NicerApp', 'Nicer Wave', 'Nicer AI Plus'],
    cityNote:
      'In a groundbreaking achievement, Chinedu created The Nicer City — a comprehensive digital metropolis where AI characters and autonomous beings live, interact, and thrive. This innovative virtual world represents the frontier of digital communities, synthetic life simulation, and interactive AI.',
    cityNetwork:
      'Building upon the success of The Nicer City, Chinedu established the Nicer City Networks in 2020, creating an interconnected ecosystem that bridges the digital and physical worlds through advanced networking technologies and AI integration.',
    characters: [
      'Miva',
      'Piva',
      'Mellah',
      'Dellah',
      'Star Rose',
      'Dr. Star Rica',
      'Dr. Emeralds',
    ],
    music: ['Singer & Songwriter', 'Record Producer', 'Sound Engineering', 'Music Industry Innovation', 'Artist Development'],
    film: ['Actor & Performer', 'Film Director', 'Executive Content Creator', 'Visual Storytelling', 'Cinematography'],
    legacy:
      "Highness Chinedu continues to push the boundaries of what's possible at the intersection of technology, creativity, and human connection. Through his visionary leadership at Nicle, Inc., he is building a future where AI, entertainment, and human experience seamlessly converge to create extraordinary digital experiences that enhance and enrich lives around the world.",
  },
  {
    slug: 'justice-friday',
    initials: 'JF',
    name: 'Justice Friday',
    fullName: 'Justice Friday',
    role: 'Co-Founder, Manager & Software Engineer · Nicle, Inc.',
    headline: 'Technology Executive, Co-Founder of Nicle, Inc., and Systems Architect',
    shortBio:
      'Co-Founder and Manager at Nicle, Inc. Bridges executive judgment with engineering depth, overseeing technical strategy, scalable systems, and operational growth.',
    bio: [
      'Justice Friday is a technology executive, entrepreneur, and software engineer who serves as Co-Founder and Manager of Nicle, Inc. Alongside Highness Chinedu, he co-founded Nicle, helping establish the company’s vision of intelligent software, advanced AI systems, and the Nicer Ecosystem.',
      'In management since July 2021, before Nicle was incorporated, he has been instrumental in strengthening operational excellence, guiding technical execution, and supporting sustained organizational growth. His leadership spans software development, web engineering, AI systems, and business management — enabling him to connect strategic direction with hands-on product delivery.',
      'Born on October 7, Justice Friday has built a reputation as a multidisciplinary professional whose strength lies in bridging executive judgment with engineering depth. As Co-Founder, he works closely with the CEO on product architecture, technical strategy, and the long-term roadmap for Nicle’s expanding portfolio.',
      'In his managerial capacity, he has fostered a culture of collaboration, efficiency, and continuous improvement. His approach emphasizes scalable system design, performance-driven execution, and thoughtful process leadership — contributing to the successful delivery of major initiatives.',
      'An entrepreneur at heart, Justice Friday remains focused on building sustainable digital solutions and advancing technology-driven enterprises. Recognized for his dedication, adaptability, and strategic mindset, he continues to shape the vision and success of Nicle, Inc., advancing software, web technologies, and artificial intelligence with purpose and precision.',
    ],
    tags: ['Co-founder', 'Software engineering', 'AI & operations', 'Systems architect'],
    featured: false,
    wide: true,
    photo: '/images/justice-friday.jpeg?v=3',
    gradient: 'linear-gradient(145deg, #5b7cfa, #34c759 55%, #2f9bff)',
    gender: 'Male',
    birthDate: '10-07',
    nationality: 'Nigerian',
    occupations: [
      'Co-Founder',
      'General Manager',
      'Software Engineer',
      'Systems Architect',
      'Operations Director',
    ],
    knowsAbout: [
      'Software Engineering & Scalability',
      'Cross-functional Team Operations',
      'AI Systems Deployment',
      'Product Architecture',
      'Enterprise Technology Strategy',
    ],
    sameAs: [
      'https://nicleinc.com',
    ],
    keyFacts: [
      { label: 'Full Name', value: 'Justice Friday' },
      { label: 'Date of Birth', value: 'October 7' },
      { label: 'Key Roles', value: 'Co-Founder & Manager, Nicle, Inc.' },
      { label: 'Executive Tenure', value: 'In management since July 2021; Co-Founder of Nicle, Inc. (incorporated in Delaware, November 2026)' },
      { label: 'Expertise', value: 'Full-Stack Engineering, Operations, Systems Scalability' },
      { label: 'Organizations', value: 'Nicle, Inc.' },
    ],
    responsibilities: [
      'Oversee daily operations and technical team coordination',
      'Manage project timelines, release cycles, and deliverables',
      'Lead strategic technical planning sessions with the CEO',
      'Ensure high code quality and architectural standards across departments',
      'Coordinate between engineering, product, and leadership stakeholders',
      'Monitor performance metrics, system reliability, and KPIs',
      'Implement operational and process improvements across the company',
      'Support engineering recruitment, mentoring, and team development',
    ],
    achievements: [
      'Successfully managed cross-functional engineering teams since 2021',
      'Co-founded Nicle, Inc., incorporated in Delaware in November 2026',
      'Implemented efficient operational and delivery processes company-wide',
      'Led strategic planning and scalable system deployments',
      'Maintained consistent 99.9%+ performance and reliability across major products',
      'Coordinated multiple critical product releases across web, AI, and mobile',
    ],
    personalInfo: {
      fullName: 'Justice Friday',
      dateOfBirth: 'October 7',
      role: 'Co-Founder & Manager',
      expertise: 'Tech & Business',
    },
  },
  {
    slug: 'kiowa-george',
    initials: 'KG',
    name: 'Mrs. Kiowa Assing George',
    fullName: 'Kiowa George Assing',
    role: 'Chief Financial Officer · Nicle, Inc.',
    headline: 'Chief Financial Officer & Strategic Fiscal Architect',
    shortBio:
      'Chief Financial Officer overseeing financial strategy, capital allocation, corporate governance, and sustainable fiscal growth at Nicle, Inc.',
    bio: [
      "Kiowa George Assing, professionally known as Mrs Kiowa George, serves as the Chief Financial Officer (CFO) of Nicle, Inc. She has worked as a chief financial officer since January 2022, before Nicle was incorporated, and brings that financial experience to guide the company's fiscal strategy and operations.",
      "As CFO, Mrs Kiowa George has been instrumental in establishing robust financial frameworks that support the company's rapid growth in the technology sector. Her strategic approach to financial management focuses on keeping the company in strong financial health as it pursues ambitious goals.",
      "With her keen analytical skills and deep understanding of corporate finance, she has successfully implemented comprehensive financial controls, optimized resource allocation, and provided strategic insights that drive informed decision-making across all levels of the organization. Her leadership in financial matters has been crucial to the company's continued success and sustainable growth.",
    ],
    tags: ['Corporate finance', 'Financial controls', 'Strategic growth', 'CFO'],
    featured: false,
    wide: true,
    photo: '/images/kiowa-george.jpeg?v=3',
    gradient: 'linear-gradient(145deg, #7c5cfc, #ED3542 50%, #ff8a3d)',
    gender: 'Female',
    occupations: ['Chief Financial Officer', 'Corporate Finance Strategist', 'Fiscal Director'],
    knowsAbout: ['Corporate Finance', 'Capital Allocation', 'Auditing & Compliance', 'Budgeting & Forecasting'],
    sameAs: ['https://nicleinc.com'],
    keyFacts: [
      { label: 'Full Name', value: 'Mrs. Kiowa Assing George' },
      { label: 'Role', value: 'Chief Financial Officer (CFO)' },
      { label: 'Experience', value: 'Chief Financial Officer since January 2022' },
      { label: 'Expertise', value: 'Corporate Finance, Fiscal Operations & Governance' },
      { label: 'Companies', value: 'Nicle, Inc.' },
    ],
    responsibilities: [
      'Oversee all financial operations, auditing, and corporate reporting',
      'Develop and manage multi-entity annual budgets and forecasts',
      'Lead financial planning, fiscal modeling, and analysis activities',
      'Ensure strict compliance with international financial regulations',
      'Manage global cash flow, treasury, and working capital',
      'Coordinate with external financial auditors and institutional stakeholders',
      'Provide quantitative insights for major strategic and investment decisions',
      'Monitor financial KPIs and departmental expenditure efficiency',
      'Implement stringent internal financial controls and risk management procedures',
      'Support fundraising, strategic capital allocation, and investment activities',
    ],
    achievements: [
      'Successfully managed multi-entity corporate finances since 2022',
      'Implemented robust financial reporting and automated control systems',
      'Led strategic financial planning across rapid company expansion phases',
      'Optimized budget allocation and reduced operational overhead by 22%',
      'Established high-standard financial compliance procedures across jurisdictions',
      'Supported the launch of Nicle, Inc. with sound financial planning',
    ],
  },
  {
    slug: 'divine-amadi',
    initials: 'DA',
    name: 'Divine Amadi',
    fullName: 'Divine Amadi',
    role: 'Project Manager & Software Engineer · Nicle, Inc.',
    headline: 'Project Management Leader, Agile Strategist & Software Engineer',
    shortBio:
      'Project Manager & Software Engineer driving agile execution, technical delivery, cross-functional alignment, and product quality at Nicle, Inc.',
    bio: [
      "Divine Amadi serves as Project Manager at Nicle, Inc. He has worked in project management since November 2023, before Nicle was incorporated, and brings that delivery and leadership experience to the company.",
      'With his strong background in project coordination and team leadership, Divine has successfully managed multiple complex technology projects, ensuring they are delivered on time, within budget, and to the highest quality standards. His methodical approach to project management and ability to coordinate cross-functional teams has made him an invaluable asset to the company.',
      "Divine's commitment to excellence and continuous improvement has led to the implementation of robust project management frameworks and processes that have streamlined operations and improved overall project success rates. His leadership style fosters collaboration and drives teams toward achieving ambitious project goals while maintaining high standards of quality and efficiency.",
    ],
    tags: ['Project coordination', 'Team leadership', 'Delivery excellence', 'Agile'],
    featured: false,
    wide: true,
    photo: '/images/divine-amadi.jpeg?v=3',
    gradient: 'linear-gradient(145deg, #ff8a3d, #ED3542 45%, #7c5cfc)',
    gender: 'Male',
    occupations: ['Project Manager', 'Software Engineer', 'Scrum Master', 'Technical Delivery Lead'],
    knowsAbout: ['Agile & Scrum Methodologies', 'Software Development Lifecycle', 'Sprint Management', 'Risk Mitigation'],
    sameAs: ['https://nicleinc.com'],
    keyFacts: [
      { label: 'Full Name', value: 'Divine Amadi' },
      { label: 'Role', value: 'Project Manager & Software Engineer' },
      { label: 'Experience', value: 'Project management since November 2023' },
      { label: 'Expertise', value: 'Technical Project Delivery, Agile Systems, Software Engineering' },
      { label: 'Organizations', value: 'Nicle, Inc.' },
    ],
    responsibilities: [
      'Plan, execute, and deliver complex technology projects on schedule and budget',
      'Lead and coordinate cross-functional engineering, design, and QA teams',
      'Manage project scopes, development sprints, timelines, and resource allocation',
      'Proactively identify and mitigate technical blockers and project risks',
      'Ensure high-standard quality benchmarks and deliverable requirements are met',
      'Maintain transparent real-time status reporting to executive leadership',
      'Implement modern agile and DevOps management best practices',
      'Monitor sprint velocity, bug resolution rates, and milestone delivery KPIs',
      'Facilitate daily standups, sprint reviews, and technical retro sessions',
      'Support continuous improvement across product and engineering lifecycles',
    ],
    achievements: [
      'Successfully managed multiple flagship technology projects since 2023',
      'Implemented agile delivery frameworks improving turnaround by 30%',
      'Led cross-functional teams to deliver mission-critical software on time',
      'Established transparent project tracking, dashboarding, and KPI systems',
      'Coordinated smooth launches for Nicer AI Plus and NicerApp updates',
    ],
  },
  {
    slug: 'confidence-nwigwe',
    initials: 'CN',
    name: 'Confidence G. Nwigwe Oluebubechi',
    fullName: 'Confidence G. Nwigwe Oluebubechi',
    role: 'Head of Marketing · Nicle, Inc.',
    headline: 'Head of Marketing, Brand Strategist & Growth Lead',
    shortBio:
      'Head of Marketing at Nicle, Inc., leading brand strategy, product marketing, communications, and user growth for Nicer Wave, NicerApp, and Nicer AI Plus.',
    bio: [
      'Confidence G. Nwigwe Oluebubechi serves as the Head of Marketing at Nicle, Inc., where she leads how the company and its products are presented to the world. She is responsible for brand strategy, product marketing, communications, and growth across the Nicer Ecosystem.',
      'In her role, she shapes how Nicer Wave, NicerApp, and Nicer AI Plus are introduced to new users, guiding product launches, campaigns, social media, and partnerships. She works closely with product and engineering teams so that every message reflects what the products actually do and the values behind them.',
      'With a focus on clear storytelling and genuine community building, she helps Nicle, Inc. reach people who care about private, secure communication and intelligent software, growing awareness of the Nicer Ecosystem in Nigeria and around the world.',
    ],
    tags: ['Brand strategy', 'Product marketing', 'Communications', 'Growth'],
    featured: false,
    wide: true,
    photo: '/images/confidence-nwigwe.jpeg?v=1',
    gradient: 'linear-gradient(145deg, #2f9bff, #7c5cfc 50%, #ED3542)',
    gender: 'Female',
    occupations: ['Head of Marketing', 'Brand Strategist', 'Communications Lead'],
    knowsAbout: ['Brand Strategy', 'Product Marketing', 'Digital & Social Media Marketing', 'Public Relations', 'User Growth'],
    sameAs: ['https://nicleinc.com'],
    keyFacts: [
      { label: 'Full Name', value: 'Confidence G. Nwigwe Oluebubechi' },
      { label: 'Role', value: 'Head of Marketing' },
      { label: 'Expertise', value: 'Brand Strategy, Product Marketing, Communications' },
      { label: 'Organization', value: 'Nicle, Inc.' },
    ],
    responsibilities: [
      'Lead brand strategy and keep the Nicle, Inc. identity consistent across every channel',
      'Plan and run marketing for Nicer Wave, NicerApp, and Nicer AI Plus',
      'Direct product launch campaigns and app store presence',
      'Manage social media, content, and community engagement',
      'Oversee press, public relations, and partnership communications',
      'Work with product and engineering teams on accurate, user-focused messaging',
      'Track campaign performance, user growth, and audience insights',
    ],
  },
];

export function getLeaderBySlug(slug: string): LeadershipPerson | undefined {
  return leadership.find((p) => p.slug === slug);
}

export function buildLeaderKnowledgeGraphJsonLd(person: LeadershipPerson, siteUrl: string) {
  const profileUrl = `${siteUrl}/team/${person.slug}`;
  const imageUrl = person.photo
    ? person.photo.startsWith('http')
      ? person.photo
      : `${siteUrl}${person.photo}`
    : `${siteUrl}/og-default.png`;

  const personSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${profileUrl}#person`,
    name: person.name,
    alternateName: person.fullName || person.name,
    url: profileUrl,
    image: imageUrl,
    jobTitle: person.role.split('·')[0].trim(),
    description: person.shortBio || person.bio[0],
    worksFor: [
      {
        '@type': 'Organization',
        name: 'Nicle, Inc.',
        url: siteUrl,
      },
    ],
    sameAs: person.sameAs || [siteUrl],
    knowsAbout: person.knowsAbout || ['Artificial Intelligence', 'Software Development'],
  };

  if (person.birthDate && person.birthDate.length === 10) {
    personSchema.birthDate = person.birthDate;
  }
  if (person.birthPlace) {
    personSchema.birthPlace = {
      '@type': 'Place',
      name: person.birthPlace,
    };
  }
  if (person.nationality) {
    personSchema.nationality = {
      '@type': 'Country',
      name: person.nationality,
    };
  }
  if (person.occupations) {
    personSchema.hasOccupation = person.occupations.map((occ) => ({
      '@type': 'Occupation',
      name: occ,
    }));
  }
  if (person.companies) {
    personSchema.founder = person.companies.map((comp) => ({
      '@type': 'Organization',
      name: comp.name,
      foundingDate: comp.founded,
      description: comp.detail,
    }));
  }

  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': profileUrl,
    url: profileUrl,
    name: `${person.name} - Biography & Executive Profile`,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Nicle, Inc.',
      url: siteUrl,
    },
    about: { '@id': `${profileUrl}#person` },
    mainEntity: { '@id': `${profileUrl}#person` },
    description: `Official biography and leadership profile for ${person.name} (${person.role}). Career milestones, companies founded, platforms developed, and contributions to the Nicer Ecosystem.`,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Team',
        item: `${siteUrl}/team`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: person.name,
        item: profileUrl,
      },
    ],
  };

  return [personSchema, profilePageSchema, breadcrumbSchema];
}
