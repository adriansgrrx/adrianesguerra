export const projectsData = [
  {
    id: 20,
    slug: "online-store",
    title: "Online Store",
    subtitle: "White-Label E-Commerce Storefront & Admin",
    description:
      "White-label e-commerce platform for Philippine SMBs with guest delivery checkout, atomic live stock tracking, a mobile-ready admin portal, CMS controls, and automated order emails.",
    image: "/Featured/OnlineStore/online-store-main.png",
    demoUrl: "https://growth.adrianesguerra.site/",
    githubUrl: "#",
    type: "Web App",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Zustand",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary",
      "Resend",
      "Cloudflare Turnstile",
    ],
  },
  {
    id: 1,
    slug: "snaptrash",
    title: "SnapTrash",
    subtitle: "Empowering citizens for cleaner cities",
    awardBadge: "AppCon '24 Most Creative Award",
    description:
      "AI-powered waste detection mobile app featuring real-time YOLOv8 classification and geolocation mapping, awarded Most Creative at AppCon 2024.",
    image: "/Featured/SnapTrash/snaptrash-main.jpg",
    demoUrl: "https://www.facebook.com/share/1AAApwNGoX/",
    githubUrl: "#",
    type: "Mobile App",
    technologies: ["Flutter", "Dart", "YOLOv8", "Roboflow", "Firebase", "Mapbox API"],
  },
  {
    id: 12,
    slug: "langnote",
    title: "LangNote",
    subtitle: "Personal Notebook Web App",
    description:
      "A clean, minimalist personal notebook web application designed for creating, organizing, and managing personal notes with secure user authentication.",
    image: "/Featured/LangNote/langnote-main.jpg",
    demoUrl: "https://www.mylangnote.me/",
    githubUrl: "https://github.com/adriansgrrx/LangNote",
    type: "Web App",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "TailwindCSS",
      "JavaScript",
    ],
  },
  {
    id: 13,
    slug: "langdays",
    title: "LangDays",
    subtitle: "Celebration",
    description:
      "Interactive fullstack web application created to celebrate a birthday with a photo gallery and password-protected access.",
    image: "/Featured/LangDays/langdays-main.jpg",
    demoUrl: "https://www.langdays.page/",
    githubUrl: "https://github.com/adriansgrrx/LangDays",
    type: "Web App",
    technologies: ["MongoDB", "JavaScript", "Node.js", "React.js", "Express.js", "TailwindCSS"],
  },
  {
    id: 2,
    slug: "as3ds-sorting-defect-detection",
    title: "Undergraduate Thesis: AS3Ds Automation",
    subtitle: "Automated Sorting & Defect Detection of Electronic Components",
    awardBadge: "Undergraduate Thesis • 83% mAP",
    description:
      "YOLOv8-based computer vision system achieving 83% mAP in sorting electronic components and detecting defects with Arduino and edge accelerators.",
    image: "/Featured/AS3D/AS3D-2.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/adriansgrrx/EcompDetection",
    type: "AI System",
    technologies: [
      "Python",
      "YOLOv8",
      "OpenCV",
      "Roboflow",
      "Arduino Boards",
      "Raspberry Pi",
      "Google USB Coral",
      "ESP32",
    ],
  },
  {
    id: 5,
    slug: "gomommy-pregnancy-companion",
    title: "GoMommy",
    subtitle: "Pregnancy Companion Mobile App",
    awardBadge: "Native Android App",
    description:
      "Native Android companion app built in Kotlin to support mothers and expectant women with intuitive navigation and maternal health tracking.",
    image: "/Featured/GoMommy/gomommy-1.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/applife2023/GoMommy",
    type: "Mobile App",
    technologies: ["Android Studio", "Kotlin", "XML", "Firebase"],
  },
];

export const profileData = {
  fullName: "Adrian Esguerra",
  roleTitle: "Computer Engineer",
  hero: {
    avatar: "/avatar.png",
    stats: [
      {
        id: "award",
        value: "AppCon '24",
        label: "Most Creative Award",
        detail: "National Tech Awardee",
        icon: "Award",
        accent: "#a8c7fa",
      },
      {
        id: "vertiv-award",
        value: "2 Spotlight Awards",
        label: "Ivy: MDM GenAI Chat Agent",
        detail: "CI & Innovation Award",
        icon: "Award",
        accent: "#a8c7fa",
      },
      {
        id: "projects",
        value: `${projectsData.length} ${projectsData.length === 1 ? "Project" : "Projects"}`,
        label: "Featured Works",
        detail: "AI, Web & Mobile",
        icon: "Code2",
        accent: "#d0bcff",
      },
    ],
  },
  about: {
    summary:
      "I am a computer engineer exploring agentic development and AI engineering, learning modern stacks to build practical tools that solve everyday and business challenges.",
  },
  contact: {
    heading: "Drop me a message",
    subheading:
      "Excited to bring my skills to a forward-thinking team and open to opportunities in AI and software engineering.",
    email: "adrianr.esguerra@gmail.com",
    phone: "(+63) 938 557 9510",
    phoneHref: "tel:+639385579510",
    location: "Taguig City, NCR",
    workPreference: "Open to on-site, hybrid, and remote opportunities",
  },
  socials: [
    {
      id: "github",
      href: "https://github.com/adriansgrrx",
    },
    {
      id: "linkedin",
      href: "https://www.linkedin.com/in/adrian-esguerra-44a899189/",
    },
    {
      id: "facebook",
      href: "https://www.facebook.com/adriansgrrx/",
    },
  ],
  seo: {
    title: "Adrian Esguerra – Computer Engineer",
    description:
      "Adrian Esguerra is a computer engineer exploring agentic development and AI engineering, learning modern stacks to build practical tools that solve everyday and business challenges.",
  },
};

export const projectTypes = [
  "All",
  "Mobile App",
  "AI System",
  "Web App",
  "Data Analysis",
];

export const skillCategories = [
  {
    id: "frontend",
    name: "Frontend",
    skills: [
      { name: "React", slug: "react" },
      { name: "TypeScript", slug: "typescript" },
      { name: "JavaScript", slug: "javascript" },
      { name: "HTML5", slug: "html5" },
      { name: "CSS3", slug: "css" },
      { name: "Vite", slug: "vite" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
      { name: "shadcn/ui", slug: "shadcnui" },
      { name: "Radix UI", slug: "radixui" },
      { name: "Zustand", icon: "Layers" },
      { name: "React Router", slug: "reactrouter" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    skills: [
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Express.js", slug: "express" },
      { name: "Python", slug: "python" },
      { name: "REST APIs", icon: "Webhook" },
      { name: "Zod", slug: "zod" },
      { name: "Multer", icon: "Upload" },
      { name: "JWT Authentication", slug: "jsonwebtokens" },
    ],
  },
  {
    id: "database",
    name: "Database",
    skills: [
      { name: "MongoDB", slug: "mongodb" },
      { name: "Mongoose", slug: "mongoose" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MySQL", slug: "mysql" },
      { name: "Firebase", slug: "firebase" },
    ],
  },
  {
    id: "cloud-devops-security",
    name: "Cloud, DevOps & Security",
    skills: [
      { name: "Cloudflare Workers", slug: "cloudflareworkers" },
      { name: "Cloudflare DNS", slug: "cloudflare" },
      { name: "Cloudflare Turnstile", slug: "cloudflare" },
      { name: "Render", slug: "render" },
      { name: "Cloudinary", slug: "cloudinary" },
      { name: "Resend", slug: "resend" },
      { name: "Wrangler", slug: "cloudflare" },
      { name: "Azure", icon: "Cloud" },
      { name: "Git", slug: "git" },
      { name: "GitHub", slug: "github" },
      { name: "CI/CD", icon: "Workflow" },
    ],
  },
  {
    id: "mobile-ai",
    name: "Mobile & AI Engineering",
    skills: [
      { name: "Flutter", slug: "flutter" },
      { name: "Dart", slug: "dart" },
      { name: "Kotlin", slug: "kotlin" },
      { name: "Android Studio", slug: "androidstudio" },
      { name: "YOLOv8 / OpenCV", slug: "opencv" },
      { name: "TensorFlow", slug: "tensorflow" },
      { name: "PyTorch", slug: "pytorch" },
      { name: "LangChain", slug: "langchain" },
    ],
  },
];

export const experiencesData = [
  {
    id: "vertiv",
    company: "Vertiv",
    role: "Service Support Coordinator II (Master Data Administrator)",
    period: "Feb 2026 – Present",
    location: "Mandaluyong City",
    description:
      "Handle creation, update, and maintenance of master data records within Vertiv’s “source of truth”, coordinating service timelines and developing GenAI process automations.",
    highlights: [
      "Coordinate with Field Service Engineers, Technicians, Order Entry, Contracts Team, etc. to ensure accurate service timelines and data alignment.",
      "Initiated “Ivy”, an AI-powered MDM Chat Agent, using Vertiv's GenAI platform as a team process improvement to streamline data management workflows, which later adopted by other teams to have their own.",
    ],
    tags: ["Master Data", "Vertiv GenAI", "Chat Agents", "Oracle EBS", "Data Alignment"],
  },
  {
    id: "general-motors",
    company: "General Motors Philippines, Inc.",
    role: "Server Analytics Intern",
    period: "Sep 2024 – Nov 2024",
    location: "BGC, Taguig",
    description:
      "Built automated analytics and data extraction workflows in KNIME and Python while managing Power BI dashboards for server infrastructure operations.",
    highlights: [
      "Assisted the team to process internal analytics requests, supporting back-office tasks.",
      "Gained hands-on experience with Power BI dashboards (server and cloud platforms).",
      "Extended internship beyond 300 hours due to consistent performance and adaptability to new tools.",
    ],
    tags: ["KNIME", "Python", "Power BI", "Data Extraction", "Automation"],
  },
  {
    id: "8box-parttime",
    company: "8Box Solutions, Inc.",
    role: "Part-Time Flutter Developer",
    period: "Dec 2023 – Jul 2024",
    location: "Ortigas-Center, Pasig City",
    description:
      "Contributed to the development of production mobile apps in Flutter, implementing API integrations and fixing bugs to improve reliability.",
    highlights: [
      "Worked closely with backend and design teams, ensuring features were delivered according to client requirements and project timelines.",
    ],
    tags: ["Flutter", "Dart", "RESTful APIs", "Mobile Development", "Agile"],
  },
  {
    id: "8box-intern",
    company: "8Box Solutions, Inc.",
    role: "Flutter Developer Intern",
    period: "Aug 2023 – Oct 2023",
    location: "Ortigas-Center, Pasig City",
    description:
      "Designed and tested reusable frontend components in Flutter that supported faster development in later projects.",
    highlights: [
      "Participated in Agile sprints, regularly contributing to the completion of client deliverables.",
    ],
    tags: ["Flutter", "Dart", "Component Design", "UI/UX", "Agile (Scrum)"],
  },
  {
    id: "kumon",
    company: "Kumon Learning Center",
    role: "Part-Time Math Tutor & Checker",
    period: "Apr 2023 – Jul 2023",
    location: "Doña Aurora, Quezon City",
    description:
      "Guided students in mastering fundamental math concepts through individualized support and encouragement.",
    highlights: [
      "Reviewed and corrected worksheets, helping students identify areas for improvement and build confidence in problem-solving.",
    ],
    tags: ["Mathematics", "Tutoring", "Mentorship", "Problem Solving"],
  },
];

export const achievementsData = [
  {
    id: "associate-data-engineer-sql",
    title: "Associate Data Engineer in SQL",
    description:
      "Professional certification validating SQL data manipulation, transformation, and relational pipeline fundamentals.",
    date: "Jul 2025",
    type: "Certification",
    expandedDescription:
      "Certified by Datacamp in SQL for Data Engineering, demonstrating proficiency in relational database operations, table structuring, advanced joins, indexing, and data pipeline transformations.",
    details: [
      "Validated skills in SQL data querying, filtering, and aggregation.",
      "Applied relational schema design, primary and foreign key constraints.",
      "Performed multi-table joins, subqueries, and window functions for analytical workloads.",
      "Issued by Datacamp.",
    ],
    technologies: ["SQL", "PostgreSQL", "Data Engineering", "Datacamp"],
  },
  {
    id: "oci-ai-foundations-2025",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    description:
      "Demonstrates foundational expertise in AI, ML, and Generative AI services on Oracle Cloud Infrastructure.",
    date: "Aug 2025 – Aug 2027",
    type: "Certification",
    expandedDescription:
      "Validates expertise in AI and ML fundamentals on Oracle Cloud Infrastructure, covering Generative AI architectures, LLMs, OCI AI services (vision, speech, language), and Vector Database integration.",
    details: [
      "Described the fundamentals of Generative AI, Large Language Models (LLMs), and their applications in modern computing.",
      "Differentiated between machine learning and deep learning architectures, including CNNs, RNNs, and LSTMs.",
      "Explored the Oracle AI stack covering infrastructure, data, machine learning, and AI services.",
      "Learned to leverage OCI AI Services, including OCI ML Services, OCI Generative AI, Oracle 23ai, and Oracle Select AI.",
      "Issued by Oracle (Valid: August 2025 – August 2027).",
    ],
    technologies: [
      "Oracle Cloud Infrastructure (OCI)",
      "OCI Generative AI",
      "Oracle 23ai Vector Database",
      "Machine Learning",
    ],
  },
  {
    id: "intro-ai-engineering",
    title: "Introduction to AI Engineering",
    description:
      "Comprehensive training on OpenAI APIs, prompt engineering, few-shot techniques, and AI safety practices.",
    date: "Aug 2025",
    type: "Certification",
    expandedDescription:
      "Hands-on training covering OpenAI APIs, prompt engineering strategies, token optimization, DALL·E 3 integration, and responsible AI safety guidelines.",
    details: [
      "Learned AI engineering fundamentals and how to interact with OpenAI APIs.",
      "Practiced making API calls, managing tokens, and configuring temperature and penalties.",
      "Explored prompt engineering methods including few-shot prompting and system instructions.",
      "Issued by Scrimba.",
    ],
    technologies: ["OpenAI API", "Prompt Engineering", "JavaScript", "Scrimba"],
  },
  {
    id: "intro-langchain-js",
    title: "Learn LangChain.js",
    description:
      "Course on building AI applications using LangChain.js, Supabase vector storage, embeddings, and custom chains.",
    date: "Aug 2025",
    type: "Certification",
    expandedDescription:
      "Hands-on course applying LangChain.js to develop retrieval-augmented workflows, Supabase vector embeddings, prompt templates, and modular RunnableSequences.",
    details: [
      "Explored app flow architecture for AI-powered applications.",
      "Implemented embeddings and vector search using Supabase.",
      "Structured modular prompt pipelines using RunnableSequence and RunnablePassthrough.",
      "Issued by Scrimba.",
    ],
    technologies: ["LangChain.js", "Supabase", "Embeddings", "JavaScript", "Scrimba"],
  },
  {
    id: "appcon-2024-most-creative",
    title: "AppCon 2024 – Most Creative Award",
    description:
      "Won Most Creative Award for SnapTrash, an AI-powered waste detection mobile app, in a national tech competition.",
    date: "Nov 2024 – Apr 2025",
    type: "Competition",
    expandedDescription:
      "Recognized with the Most Creative Award at AppCon 2024, a national tech innovation competition organized by OTis Philippines, Inc., for SnapTrash—an AI-powered waste detection mobile application with real-time YOLOv8 classification and geolocation.",
    details: [
      "Developed a mobile application for AI-powered waste detection with real-time classification and geolocation.",
      "Built a custom object detection model using YOLOv8 with a cross-functional team, showcasing teamwork.",
      "Won Most Creative Award at AppCon 2024, a national tech innovation competition by OTis Philippines, Inc.",
    ],
    technologies: ["Flutter", "Dart", "YOLOv8", "Roboflow", "Mapbox API", "Firebase"],
  },
  {
    id: "ccna-srwe",
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    description:
      "Cisco-certified training covering network switching, IP routing, VLANs, and wireless LAN configuration.",
    date: "Jul 2024",
    type: "Certification",
    expandedDescription:
      "Deepened knowledge in network switching, IP routing protocols, VLANs, and wireless network setup. Gained practical experience configuring and troubleshooting small-to-medium networks with Cisco Packet Tracer.",
    details: [
      "Configured and troubleshot VLANs, inter-VLAN routing, and STP in switched networks.",
      "Implemented static routing and dynamic routing protocols.",
      "Configured secure wireless LAN controllers and access points.",
      "Issued by Cisco.",
    ],
    technologies: ["Cisco Packet Tracer", "Routing & Switching", "VLANs", "WLAN", "Cisco"],
  },
  {
    id: "analyzing-data-tableau",
    title: "Analyzing Data in Tableau",
    description:
      "Data visualization training in Tableau for executive reporting, calculations, and exploratory analysis.",
    date: "Jul 2024",
    type: "Certification",
    expandedDescription:
      "Comprehensive training covering Tableau dashboard creation, calculated fields, statistical mapping, and interactive visual analytics for business intelligence.",
    details: [
      "Created interactive charts, dual-axis graphs, and geographic risk heatmaps.",
      "Built calculated fields, parameters, and table calculations.",
      "Structured executive dashboards communicating key operational metrics.",
      "Issued by Datacamp.",
    ],
    technologies: ["Tableau", "Data Visualization", "Business Intelligence", "Datacamp"],
  },
  {
    id: "tesda-ncii-cwd",
    title: "National Competency NCII | Creative Web Design",
    description:
      "National certificate validating technical competency in website design, HTML/CSS layouting, and responsiveness.",
    date: "May 2024",
    type: "Certification",
    expandedDescription:
      "A TESDA-accredited national certification validating competence in creative web design, semantic HTML/CSS, responsive UI layouting, and visual assets creation.",
    details: [
      "Demonstrated competency in HTML5/CSS3 layouting, responsiveness, and web standards.",
      "Built compliant web interfaces adhering to visual hierarchy principles.",
      "Passed official TESDA national competency assessment.",
      "Issued by TESDA.",
    ],
    technologies: ["HTML", "CSS", "MaterializeCSS", "JavaScript", "TESDA"],
  },
  {
    id: "data-manipulation-pandas",
    title: "Data Manipulation with Pandas",
    description:
      "Hands-on training in Python and Pandas for data wrangling, aggregation, and transformation.",
    date: "May 2024",
    type: "Certification",
    expandedDescription:
      "Focused on practical Python data analysis with Pandas, covering data extraction, cleaning, indexing, group-by operations, and exploratory analysis.",
    details: [
      "Performed data cleansing, missing value imputation, and reshaping on complex datasets.",
      "Executed group-by aggregations, slicing, and statistical summaries.",
      "Applied techniques directly to real-world analytical research.",
      "Issued by Datacamp.",
    ],
    technologies: ["Python", "Pandas", "Data Wrangling", "Datacamp"],
  },
  {
    id: "big-data-pyspark",
    title: "Big Data Fundamentals with PySpark",
    description:
      "Technical training on distributed data processing and large-scale transformations with Apache Spark and Python.",
    date: "Apr 2024",
    type: "Certification",
    expandedDescription:
      "Focused on big data architecture, distributed computation, and hands-on PySpark DataFrame operations on large datasets via Datacamp.",
    details: [
      "Learned RDDs and DataFrames for scalable distributed data processing in Apache Spark.",
      "Executed transformations, filtering, and actions on large data pipelines using PySpark.",
      "Combined Spark SQL with Python analytical scripts.",
      "Issued by Datacamp.",
    ],
    technologies: ["PySpark", "Apache Spark", "Python", "Big Data", "Datacamp"],
  },
  {
    id: "ccna-itn",
    title: "CCNA: Introduction to Networks",
    description:
      "Foundational networking certification covering IPv4/IPv6 architectures, Ethernet operations, and protocol stacks.",
    date: "Feb 2024",
    type: "Certification",
    expandedDescription:
      "Covered networking fundamentals, protocols, and devices under Cisco Networking Academy, including IP addressing schemes, subnetting, and switch/router initial configurations.",
    details: [
      "Configured switches and end devices to provide local and remote network access.",
      "Created IPv4 and IPv6 addressing schemes and verified connectivity.",
      "Analyzed OSI model layers and transport/network protocol behavior.",
      "Issued by Cisco.",
    ],
    technologies: ["Networking", "IPv4", "IPv6", "Cisco Packet Tracer", "Cisco"],
  },
  {
    id: "cyberph-vp-creatives",
    title: "CyberPH | VP for Creatives",
    description:
      "Oversees the organization’s creative direction and branding initiatives across digital platforms.",
    date: "Apr 2025 – Nov 2025",
    type: "Leadership",
    expandedDescription:
      "Served as Vice President for Creatives at CyberPH, directing the visual branding strategy and ensuring visually cohesive, engaging promotional materials across digital platforms.",
    details: [
      "Oversees the organization’s creative direction and branding initiatives.",
      "Ensured visually cohesive and engaging materials across digital platforms.",
      "Coordinated with student leadership on promotional campaigns and tech initiatives.",
    ],
    technologies: ["Creative Direction", "Branding", "Figma", "Digital Media"],
  },
  {
    id: "pup-icpep-graphic-lead",
    title: "ICpEP.SE PUP Manila | Graphic Design Lead",
    description:
      "Led the creation of visual materials for student events and campaigns, ensuring consistent branding.",
    date: "Sep 2024 – Sep 2025",
    type: "Leadership",
    expandedDescription:
      "Led the visual design team for the Institute of Computer Engineers of the Philippines Student Edition (ICpEP.SE) – PUP Manila, producing materials for student campaigns and events.",
    details: [
      "Led the creation of visual materials for student events and campaigns, ensuring consistent branding and effective communication.",
      "Supervised graphic design team members on design consistency and deadlines.",
      "Designed event banners, social media announcements, and promotional collateral.",
    ],
    technologies: ["Graphic Design", "Branding", "Canva", "Adobe Photoshop"],
  },
  {
    id: "pup-cehs-creative-director",
    title: "PUP CEHS | Creative Director for Publication",
    description:
      "Served as one of the leads in creating publication materials for social media, ensuring visual consistency.",
    date: "Sep 2024 – Sep 2025",
    type: "Leadership",
    expandedDescription:
      "Led publication design for the PUP College of Engineering Honor's Society (PUP CEHS), maintaining brand identity and timely distribution of official academic announcements.",
    details: [
      "Served as one of the leads in creating publication materials for social media.",
      "Ensured visual consistency and timely release of official announcements and event promotions.",
    ],
    technologies: ["Creative Direction", "Publication Design", "Branding"],
  },
  {
    id: "pup-cehs-assistant-cd",
    title: "PUP CEHS | Assistant Creative Director",
    description:
      "Supported publication design, layout, and promotional materials for academic events.",
    date: "Sep 2022 – Sep 2023",
    type: "Leadership",
    expandedDescription:
      "Assisted in creative layouts and graphic production for honor society initiatives and university events at PUP Manila.",
    details: [
      "Supported publication design, layout, and promotional materials for academic events.",
      "Assisted senior creative directors in preparing academic publicity collateral.",
    ],
    technologies: ["Publication Design", "Canva", "Photoshop"],
  },
];

export const achievementTypes = [
  "All",
  "Certification",
  "Leadership",
  "Competition",
];
