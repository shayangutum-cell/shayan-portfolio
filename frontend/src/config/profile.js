/**
 * Centralized Profile & Website Configuration
 * All personal details, navigation items, skills, services, and fallback data
 * can be edited directly here or dynamically fetched from the Django backend.
 */

export const PROFILE_CONFIG = {
  name: "Shayan Ali",
  firstName: "Shayan",
  lastName: "Ali",
  title: "Full-Stack Developer & AI Developer",
  shortTitle: "Full Stack Web Developer & AI Enthusiast",
  tagline: "I build modern web applications and intelligent digital solutions. Turning ideas into real projects.",
  
  about: {
    heading: "About Me",
    bio: "I'm Shayan Ali, a Computer Science student at Karakoram International University (KIU). I love building web applications, working with modern technologies, and exploring AI tools. I am always eager to learn new skills and take on exciting challenges.",
    location: "remote work",
    subLocation: "Sikandarabad Nagar, Pakistan",
    education: "BS Computer Science (KIU)",
    university: "Karakoram International University (KIU)",
    currentStatus: "3rd Semester",
    careerGoal: "Building impactful full-stack applications, robust backend architectures, and intelligent AI-augmented digital experiences.",
  },

  skills: [
    {
      id: 1,
      name: "Python",
      icon: "python",
      color: "from-blue-500 to-yellow-500",
      description: "Backend APIs, AI integration, scripts",
    },
    {
      id: 2,
      name: "React.js",
      icon: "react",
      color: "from-cyan-400 to-blue-500",
      description: "Modern single-page applications, hooks",
    },
    {
      id: 3,
      name: "C++",
      icon: "cpp",
      color: "from-blue-600 to-indigo-600",
      description: "Data structures, algorithms, problem solving",
    },
    {
      id: 4,
      name: "Tailwind CSS",
      icon: "tailwind",
      color: "from-cyan-400 to-teal-400",
      description: "Responsive layouts, sleek glassmorphism",
    },
    {
      id: 5,
      name: "GitHub",
      icon: "github",
      color: "from-slate-400 to-slate-200",
      description: "Version control, Git workflows, collaboration",
    },
    {
      id: 6,
      name: "Problem Solving",
      icon: "problem-solving",
      color: "from-purple-500 to-pink-500",
      description: "Algorithmic thinking, clean architecture",
    },
  ],

  technologyInterests: [
    "Full-Stack Web Development",
    "Artificial Intelligence",
    "Large Language Models (LLMs)",
    "Workflow Automation",
    "Backend Development",
  ],

  services: [
    {
      id: 1,
      title: "Frontend Development",
      description: "Creating responsive, accessible, pixel-perfect user interfaces with React and Tailwind CSS.",
      icon: "layout",
    },
    {
      id: 2,
      title: "React.js Development",
      description: "Architecting interactive single-page applications with clean state management and micro-interactions.",
      icon: "react",
    },
    {
      id: 3,
      title: "Backend Development",
      description: "Developing scalable REST APIs, secure authentication, and optimized data workflows.",
      icon: "server",
    },
    {
      id: 4,
      title: "Django Development",
      description: "Building production-grade web backends with Django and Django REST Framework.",
      icon: "django",
    },
    {
      id: 5,
      title: "AI Integration",
      description: "Empowering web applications with LLM APIs (Gemini, OpenAI), smart automation, and prompt engineering.",
      icon: "bot",
    },
    {
      id: 6,
      title: "Website Development",
      description: "End-to-end full stack development from design to deployment with modern best practices.",
      icon: "globe",
    },
  ],

  projects: [
    {
      id: 1,
      title: "DevTrack",
      subtitle: "Project Management Platform",
      description: "Project management learning platform. Frontend in React, backend with Django and structured SQL queries.",
      technologies: ["React", "Django", "SQL", "Tailwind CSS"],
      githubUrl: "https://github.com",
      liveDemoUrl: "",
      icon: "check-circle",
      featured: true,
      isExample: true,
    },
    {
      id: 2,
      title: "AI Chatbot",
      subtitle: "AI-Powered Assistant",
      description: "A sleek conversational assistant utilizing Gemini LLM API with streaming chat UI and markdown support.",
      technologies: ["React", "Gemini API", "Tailwind CSS", "Python"],
      githubUrl: "https://github.com",
      liveDemoUrl: "",
      icon: "message-square",
      featured: true,
      isExample: true,
    },
    {
      id: 3,
      title: "Student Portal",
      subtitle: "Management System",
      description: "Student application and academic records management system with dynamic forms and role permissions.",
      technologies: ["React", "Django REST", "PostgreSQL", "Tailwind CSS"],
      githubUrl: "https://github.com",
      liveDemoUrl: "",
      icon: "graduation-cap",
      featured: true,
      isExample: true,
    },
    {
      id: 4,
      title: "Portfolio Website",
      subtitle: "Modern Portfolio",
      description: "This portfolio website with modern glassmorphism design, glowing neon orbs, and Django REST APIs.",
      technologies: ["React", "Tailwind CSS", "Framer Motion", "Django"],
      githubUrl: "https://github.com",
      liveDemoUrl: "",
      icon: "code",
      featured: true,
      isExample: false,
    },
  ],

  contact: {
    email: "shayanali33@gmail.com",
    location: "remote work (Sikandarabad Nagar, Pakistan)",
    linkedin: "https://linkedin.com/in/shayan-ali",
    linkedinHandle: "linkedin.com/in/shayan-ali",
    github: "https://github.com",
    youtube: "https://youtube.com",
  },

  navLinks: [
    { name: "Home", path: "/", href: "#home" },
    { name: "About", path: "/about", href: "#about" },
    { name: "Projects", path: "/projects", href: "#projects" },
    { name: "Skills", path: "/skills", href: "#skills" },
    { name: "Services", path: "/services", href: "#services" },
    { name: "Contact", path: "/contact", href: "#contact" },
  ],
};

export const INITIAL_PROFILE = {
  name: PROFILE_CONFIG.name,
  professional_title: PROFILE_CONFIG.title,
  introduction: PROFILE_CONFIG.tagline,
  biography: PROFILE_CONFIG.about.bio,
  location: PROFILE_CONFIG.about.location,
  education: PROFILE_CONFIG.about.education,
  semester: PROFILE_CONFIG.about.currentStatus,
  email: PROFILE_CONFIG.contact.email,
  github_url: PROFILE_CONFIG.contact.github,
  linkedin_url: PROFILE_CONFIG.contact.linkedin,
  avatar: null,
  cv_file: null,
};
