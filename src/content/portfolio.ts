
/**
 * ALL portfolio text lives in this file.
 * Edit the values below to change what the site shows.
 * Leave a link as "" to hide its button.
 */

import portrait from "@/assets/srihitha-portrait.jpg.asset.json";
import coverChatbot from "@/assets/cover-rag-chatbot.jpg";
import coverSocial from "@/assets/cover-social-platform.jpg";
import coverBookstoreWeb from "@/assets/cover-bookstore-web.jpg";

export type SkillIcon =
  | "code"
  | "markup"
  | "style"
  | "script"
  | "data"
  | "git"
  | "editor"
  | "server"
  | "cloud";

export type Project = {
  title: string;
  label: string;
  summary: string;
  points: string[];
  tags: string[];
  image: string;
  github: string;
  demo: string;
};

export const portfolio = {
  // ---------- Personal Details ----------

  shortName: "Srihitha",
  initials: "SD",
  firstLine: "Sai Srihitha",
  secondLine: "Dasari",
  fullName: "Dasari Venkata Sai Srihitha",

  status: "Open to frontend roles",
  role: "Frontend Developer",

  intro:
    "Frontend Developer with a strong foundation in programming, web development, databases, and software development. Hands-on experience in building responsive web applications using HTML, CSS, and JavaScript, along with practical experience in MERN stack development and AI-powered RAG chatbot development.",

  photo: portrait.url,

  badges: [
    { title: "2 Internships", note: "AI & MERN Stack" },
    { title: "B.Tech CSE", note: "2022 – 2026" },
  ],

  // ---------- Resume ----------

  resumeUrl:
    "https://drive.google.com/file/d/1p_vzB7-tyc2XmzB2G17rZ4HQB2VfT31u/view?usp=sharing",

  resumeDownloadUrl:
    "https://drive.google.com/uc?export=download&id=1p_vzB7-tyc2XmzB2G17rZ4HQB2VfT31u",

  // ---------- Contact & Social Links ----------

  email: "saisrihithadasari@gmail.com",
  phone: "+91 6281435052",

  linkedin:
    "https://linkedin.com/in/dasari-venkata-sai-srihitha-07a1892ba",

  github: "https://github.com/srihitha7924",
  githubUsername: "srihitha7924",

  location: "Chimakurthy, Andhra Pradesh",

  // ---------- GitHub Activity ----------

  githubActivity: {
    heading: "GitHub activity",
    intro: "My public repositories, languages and contributions on GitHub.",
    repositories: "Public repositories",
    followers: "Followers",
    profile: "Open profile →",
    stats: "Repository stats",
    stars: "Stars earned",
    forks: "Repository forks",
    languages: "Top languages",
    languageNote: "By primary language of my original repositories",
    calendar: "Contribution calendar",
    calendarAlt: "GitHub contribution calendar",
    calendarUrl: "https://ghchart.rshah.org/1f7a72/",
  },

  // ---------- About ----------

  about:
    "I'm a Frontend Developer with a strong foundation in programming, web development, databases, and software development. I have hands-on experience building responsive web applications using HTML, CSS, and JavaScript. During my internships, I worked on an AI-powered RAG chatbot and a MERN stack social media platform. I enjoy solving problems and developing effective software solutions.",

  stats: [
    { value: "8.84", label: "CGPA out of 10" },
    { value: "2", label: "Internships" },
    { value: "4", label: "Certifications" },
    { value: "2026", label: "Graduation Year" },
  ],

  softSkills: [
    "Communication",
    "Teamwork",
    "Time Management",
    "Adaptability",
  ],

  languages: "",

  // ---------- Education ----------

  education: [
    {
      period: "2022 – 2026",
      title: "B.Tech – Computer Science and Engineering",
      place: "Lakireddy Bali Reddy College of Engineering · CGPA: 8.84 / 10",
    },
  ],

  // ---------- Internship Experience ----------

  experience: [
    {
      period: "May 15, 2025 – June 26, 2025",
      title: "AI & RAG Chatbot Intern",
      place: "Jaaji Software Technologies",

      points: [
        "Developed an AI-powered RAG chatbot for context-aware question answering using JaajiTech website data.",
        "Implemented document processing and semantic retrieval using LangChain and ChromaDB.",
        "Integrated HuggingFace embeddings and LLaMA 3 through Ollama to generate relevant responses.",
      ],

      tags: [
        "Python",
        "LangChain",
        "LLaMA 3",
        "ChromaDB",
        "HuggingFace Embeddings",
        "Ollama",
      ],
    },

    {
      period: "June 24, 2024 – July 20, 2024",
      title: "MERN Stack Intern",
      place: "Social Media Platform Development",

      points: [
        "Developed a social media platform with authentication, posts, likes, and follow features.",
        "Built the frontend with React.js and backend with Node.js and Express.js using MongoDB.",
        "Implemented chat, notifications, and CRUD functionalities.",
      ],

      tags: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
      ],
    },
  ],

  // ---------- Certifications ----------

  certifications: [
    {
      name: "AI & RAG Chatbot Internship – Jaaji Software Technologies",
      url: "https://1drv.ms/b/c/673d740a5639ae25/IQC90zqYImgsQJB-e6TFpds4AYxhAanUnQN_40GI1IPeB_I?e=GYBEs5",
    },

    {
      name: "MERN Stack Internship Certificate",
      url: "https://1drv.ms/b/c/673d740a5639ae25/IQDDxrPyIU3bT6IEm9gI9MneAcPsm97zYp5rrwuJ5vg2CoU?e=fnhUhk",
    },

    {
      name: "Front-End Web Development – Infosys Springboard",
      url: "https://1drv.ms/b/c/673d740a5639ae25/IQAAtskkm_GbRK41p-UAkx6XAZUeqvL4MO2QNlr_Jnhw3Xg?e=5RYQyU",
    },

    {
      name: "Generative AI with Python",
      url: "https://drive.google.com/file/d/18pU8NvDBbtuNBHjIw2D0dge8Ex2h64rX/view?usp=sharing",
    },
  ],

  // ---------- Technical Skills ----------

  techSkills: [
    { name: "HTML", icon: "markup" },
    { name: "CSS", icon: "style" },
    { name: "JavaScript", icon: "script" },
    { name: "Python (Basics)", icon: "code" },
    { name: "SQL", icon: "data" },
  ] as { name: string; icon: SkillIcon }[],

  tools: [
    { name: "VS Code", icon: "editor" },
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "cloud" },
    { name: "XAMPP", icon: "server" },
  ] as { name: string; icon: SkillIcon }[],

  // ---------- Projects ----------

  projects: [
    {
      title: "AI & RAG Chatbot",
      label: "Internship Project",

      summary:
        "An AI-powered RAG chatbot developed during my internship at Jaaji Software Technologies for context-aware question answering using JaajiTech website data.",

      points: [
        "Implemented document processing and semantic retrieval using LangChain and ChromaDB.",
        "Integrated HuggingFace embeddings and LLaMA 3 through Ollama to generate relevant responses.",
      ],

      tags: [
        "Python",
        "LangChain",
        "LLaMA 3",
        "ChromaDB",
        "HuggingFace Embeddings",
        "Ollama",
      ],

      image: coverChatbot,

      github:
        "https://github.com/srihitha7924/jaajitech-rag-chatbot",

      demo:
        "https://jaajitech-rag-chatbot.streamlit.app/",
    },

    {
      title: "Online Book Store",
      label: "Web Development Project",

      summary:
        "A responsive online bookstore developed using HTML, CSS, and JavaScript for browsing and displaying books.",

      points: [
        "Developed a responsive online bookstore for browsing and displaying books.",
        "Added interactive navigation and client-side features using JavaScript.",
        "Designed clean and responsive pages using HTML and CSS.",
      ],

      tags: [
        "HTML",
        "CSS",
        "JavaScript",
      ],

      image: coverBookstoreWeb,

      github:
        "https://github.com/srihitha7924/Online-Book-Store",

      demo:
        "https://online-book-store-srihitha.netlify.app/",
    },

    {
      title: "Fashion & Lifestyle E-commerce Website",
      label: "Team Project",

      summary:
        "A Fashion & Lifestyle E-commerce website developed using HTML and CSS with responsive pages for a better shopping experience.",

      points: [
        "Developed a Fashion & Lifestyle E-commerce website using HTML and CSS.",
        "Created Login, Registration, and Product Details pages.",
        "Designed responsive layouts for desktop, tablet, and mobile views.",
        "Collaborated with team members using Git and GitHub.",
      ],

      tags: [
        "HTML",
        "CSS",
        "Git",
        "GitHub",
      ],

      image: coverSocial,

      github:
        "https://github.com/tarunkumarteja/fashion-lifestyle-Ecommerce",

      demo:
        "https://lifestyle-fashion.netlify.app/",
    },
  ] as Project[],

  // ---------- Contact Section ----------

  contactLine:
    "I'm looking for frontend developer roles. Feel free to reach out for opportunities and collaborations.",
};
