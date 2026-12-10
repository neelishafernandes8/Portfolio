/**
 * ============================================================================
 * Portfolio Configuration — Neelisha Fernandes
 * Source of truth: Completed Portfolio Information Workbook
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: 'Neelisha Fernandes',
    // Export Neelisha-Fernandes-Resume.pdf into assets/resume/ and set path below
    resumeUrl: '',
    credlyUrl: 'https://www.credly.com/users/neelisha-fernandes',
    social: [
      {
        id: 'github',
        label: 'GitHub',
        displayValue: '@neelishafernandes8',
        url: 'https://github.com/neelishafernandes8',
        isPlaceholder: false,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        displayValue: 'Neelisha Fernandes',
        url: 'https://www.linkedin.com/in/neelisha-fernandes-208b87321/',
        isPlaceholder: false,
      },
    ],
  },

  /**
   * Technical Skills (Workbook Section 4 — no ratings or percentages)
   */
  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: 'code',
      skills: ['Java', 'Python', 'C', 'JavaScript'],
    },
    {
      id: 'web',
      title: 'Web Technologies',
      icon: 'globe',
      skills: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: 'server',
      skills: ['Python Flask', 'Node.js', 'Express.js'],
    },
    {
      id: 'database',
      title: 'Database Technologies',
      icon: 'database',
      skills: ['PostgreSQL', 'SQLite', 'SQL'],
    },
    {
      id: 'analytics',
      title: 'Data Analytics',
      icon: 'chart',
      skills: ['Microsoft Power BI'],
    },
    {
      id: 'tools',
      title: 'Development Tools',
      icon: 'wrench',
      skills: [
        'Visual Studio Code',
        'Eclipse IDE',
        'Postman',
        'pgAdmin',
        'SQLite Database Browser',
      ],
    },
  ],

  /**
   * Featured Projects — Exactly 3 Projects (Workbook Section 5)
   */
  projects: [
    {
      id: 'cakegenie',
      title: 'CakeGenie – AI-Powered Cake Recommendation Website',
      category: 'web-ai',
      badge: 'Full-Stack · Web & AI',
      image: 'assets/images/projects/cakegenie-home.jpg',
      imageAlt: 'CakeGenie AI-powered cake recommendation website homepage screenshot',
      summary:
        'An AI-powered cake recommendation website designed to help customers explore cake options and receive personalized recommendations.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'Python Flask',
        'SQLite',
        'Gemini API',
      ],
      featuresLabel: 'Key Features',
      features: [
        'AI-powered cake recommendations',
        'Gemini API chatbot integration',
        'Cake browsing and selection',
        'Flask backend',
        'SQLite database management',
        'Customer and admin workflows',
        'AI-supported administrative insights',
      ],
      screenshots: [
        {
          title: 'Website Homepage',
          src: 'assets/images/projects/cakegenie-home.jpg',
          alt: 'CakeGenie homepage with Create Your Perfect Cake hero and AI recommendation banner',
        },
        {
          title: 'Cake Customizer & Genie Chatbot',
          src: 'assets/images/projects/cakegenie-chatbot.jpg',
          alt: 'CakeGenie Customize Your Cake interface with Genie AI chatbot assistant',
        },
        {
          title: 'Admin Analytics Dashboard',
          src: 'assets/images/projects/cakegenie-admin.jpg',
          alt: 'CakeGenie admin dashboard showing orders, revenue, and daily sales chart',
        },
      ],
      githubUrl: 'https://github.com/neelishafernandes8/CakeGenie-AI-Project',
      demoUrl: '',
      demoLabel: '',
      isEditable: false,
    },
    {
      id: 'hostel-management',
      title: 'Hostelite – Hostel Management Website',
      category: 'academic',
      badge: 'Full-Stack · Academic Project',
      image: 'assets/images/projects/hostel-home.jpg',
      imageAlt: 'Hostelite Hostel Management System landing page screenshot',
      summary:
        'A digital-first hostel management platform bringing resident records, room allocation, fee management, complaints, notices, and communication into one unified web portal.',
      technologies: ['HTML', 'CSS', 'Django', 'Python Flask', 'MySQL'],
      featuresLabel: 'Main Modules & Implemented Views',
      features: [
        'User Management, Room & Hostel Management, and Communication System',
        'Student Portal with room availability, complaints, payments, and notices',
        'Admin Panel dashboard tracking total students, available rooms, pending complaints & fees',
        'Payments & Billing with fee tracking, maintenance requests, and announcements',
      ],
      screenshots: [
        {
          title: 'Hostelite Landing Page',
          src: 'assets/images/projects/hostel-home.jpg',
          alt: 'Hostelite landing page with dashboard login and account creation',
        },
        {
          title: 'Student Portal — Room Management',
          src: 'assets/images/projects/hostel-rooms.png',
          alt: 'Hostelite Student Portal showing All Rooms table with capacity and availability',
        },
        {
          title: 'Admin Panel — Dashboard Overview',
          src: 'assets/images/projects/hostel-admin.png',
          alt: 'Hostelite Admin Panel overview with student, room, complaint, and fee KPIs',
        },
      ],
      editableSectionsLabel: 'Repository Details',
      editableSections: [
        { title: 'Project Folder', status: 'HOSTELITE-' },
      ],
      githubUrl: 'https://github.com/neelishafernandes8/Hostelite-',
      demoUrl: '',
      demoLabel: '',
      isEditable: false,
    },
    {
      id: 'power-bi-analytics',
      title: 'Power BI – Global Development & Economic Analysis 2023',
      category: 'analytics',
      badge: 'Microsoft Power BI',
      image: 'assets/images/projects/powerbi-environment.jpg',
      imageAlt: 'Power BI Global Environment and Population Analysis dashboard screenshot',
      summary:
        'Analyzes and visualizes global development indicators from the World-Data-2023 dataset across countries, enabling comparison of economic performance, population, employment, healthcare, education, and environmental trends.',
      technologies: ['Microsoft Power BI', 'World-Data-2023 Dataset'],
      featuresLabel: 'KPIs, Visualizations & Key Insights',
      features: [
        '13 KPIs: Population, GDP, Unemployment, Min Wage, CPI Change, Life Expectancy, Infant Mortality, Physicians, Primary/Tertiary Education, CO2, Forested Area & Land Area',
        'Visuals: Cards, Clustered Bar/Column, Stacked Area, Line, Scatter, Donut, Treemap, Funnel, Gauge, Map, Waterfall, Decomposition Tree & Country Slicers',
        'Insights: Compares countries across economic development, healthcare, education, and environmental conditions',
      ],
      screenshots: [
        {
          title: 'Global Environment & Population Analysis',
          src: 'assets/images/projects/powerbi-environment.jpg',
          alt: 'Power BI dashboard page showing Global CO2 Emissions map, Land Area distribution, and Population decomposition tree',
        },
        {
          title: 'Global Health & Education Analysis',
          src: 'assets/images/projects/powerbi-health.jpg',
          alt: 'Power BI dashboard page showing Life Expectancy, Maternal Mortality treemap, Physicians scatter plot, and Education enrollment charts',
        },
      ],
      editableSectionsLabel: 'Project File',
      editableSections: [
        { title: 'PBIX File', status: 'project.pbix (attach to assets/ if sharing file)' },
      ],
      githubUrl: '',
      demoUrl: '',
      demoLabel: '',
      isEditable: false,
    },
  ],

  /**
   * Certifications & Professional Learning (Workbook Section 6)
   */
  certifications: [
    {
      id: 'ibm-getting-started-genai',
      issuer: 'IBM SkillsBuild',
      title: 'Getting Started with Generative AI',
      date: 'Issued 17 November 2026',
      status: 'Certificate Attached',
      description:
        'Completion certificate (PLAN-BAEFCCAAD520) earned on IBM SkillsBuild covering foundational generative AI concepts.',
      fileUrl: 'assets/certificates/ibm-getting-started-generative-ai.pdf',
      fileLabel: 'View Certificate PDF',
      verifyUrl: 'https://www.credly.com/users/neelisha-fernandes',
      verifyLabel: 'View on Credly',
      featured: true,
    },
    {
      id: 'ibm-genai-in-action',
      issuer: 'IBM SkillsBuild',
      title: 'Generative AI in Action',
      date: 'Issued 5 November 2026',
      status: 'Completed',
      description:
        'Applied generative AI learning path completed on IBM SkillsBuild.',
      fileUrl: '',
      verifyUrl: 'https://www.credly.com/users/neelisha-fernandes',
      verifyLabel: 'View on Credly',
      featured: false,
    },
    {
      id: 'redhat-ad141',
      issuer: 'Red Hat Academy',
      title: 'Python Programming with Red Hat (AD141 - RHA) - Ver. 9.0',
      date: 'January 2026',
      status: 'Completed',
      description:
        'Red Hat Academy Python programming training course (AD141 - RHA, Version 9.0).',
      fileUrl: '',
      verifyUrl: 'https://www.credly.com/users/neelisha-fernandes',
      verifyLabel: 'View on Credly',
      featured: false,
    },
    {
      id: 'google-accredible',
      issuer: 'Google for Education',
      title: 'Gemini Certified Educator',
      date: 'Verified Credential',
      status: 'Verified Link',
      description:
        'Official Google for Education Gemini Certified Educator credential hosted on Accredible.',
      fileUrl: '',
      verifyUrl: 'https://edu.google.accredible.com/e13e989a-5d4a-46ad-ab55-b9739e6c21f8',
      verifyLabel: 'Verify Credential',
      featured: false,
    },
    {
      id: 'google-accredible-2',
      issuer: 'Google for Education',
      title: 'Gemini Certified Student',
      date: 'Verified Credential',
      status: 'Verified Link',
      description:
        'Official Google for Education Gemini Certified Student credential hosted on Accredible.',
      fileUrl: '',
      verifyUrl: 'https://edu.google.accredible.com/eb47b378-d8ba-4a90-8036-38b6673269a6#acc.ugE8lj0J',
      verifyLabel: 'Verify Credential',
      featured: false,
    },
  ],

  /**
   * Contact Details (Workbook Section 1)
   */
  contact: [
    {
      id: 'email',
      label: 'Professional Email',
      value: 'Neelishafernandes8@gmail.com',
      url: 'mailto:neelishafernandes8@gmail.com',
      isPlaceholder: false,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: '7249216848',
      url: 'tel:+917249216848',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/neelisha-fernandes-208b87321',
      url: 'https://www.linkedin.com/in/neelisha-fernandes-208b87321/',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/neelishafernandes8',
      url: 'https://github.com/neelishafernandes8',
      isPlaceholder: false,
    },
  ],
};
