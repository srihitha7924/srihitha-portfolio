/**
 * ALL portfolio text lives in this file. Edit the values below to change
 * what the site shows; the page layout never needs to be touched.
 * Leave a link as "" to hide its button.
 */

import portrait from "@/assets/srihitha-portrait.jpg.asset.json";
import coverChatbot from "@/assets/cover-rag-chatbot.jpg";
import coverSocial from "@/assets/cover-social-platform.jpg";
import coverBookstorePhp from "@/assets/cover-bookstore-php.jpg";
import coverBookstoreWeb from "@/assets/cover-bookstore-web.jpg";

export type SkillIcon =
  "code" | "markup" | "style" | "script" | "data" | "git" | "editor" | "server" | "cloud";

export type Project = {
  title: string;
  label: string; // small badge on the cover, "" for none
  summary: string;
  points: string[];
  tags: string[];
  image: string; // cover picture, "" shows a coloured panel
  github: string;
  demo: string;
};

export const portfolio = {
  // ---------- Top of the page ----------
  shortName: "Srihitha",
  initials: "SD",
  firstLine: "Sai Srihitha",
  secondLine: "Dasari",
  fullName: "Dasari Venkata Sai Srihitha",
  status: "Open to frontend roles",
  role: "Frontend Developer",
  intro:
    "Computer Science student at Lakireddy Bali Reddy College of Engineering with a strong foundation in HTML, CSS, JavaScript and databases. I build web applications and have hands-on experience with the MERN stack and an AI-powered RAG chatbot.",
  photo: portrait.url,
  badges: [
    { title: "2 Internships", note: "AI & MERN stack" },
    { title: "B.Tech CSE", note: "Class of 2026" },
  ],
  resumeUrl: "https://drive.google.com/file/d/1p_vzB7-tyc2XmzB2G17rZ4HQB2VfT31u/view?usp=sharing",
  // direct-download link for the "Download Resume" button; leave "" to reuse resumeUrl
  resumeDownloadUrl: "https://drive.google.com/uc?export=download&id=1p_vzB7-tyc2XmzB2G17rZ4HQB2VfT31u",

  // ---------- Links ----------
  email: "saisrihithadasari@gmail.com",
  phone: "+91 62814 35052",
  linkedin: "https://www.linkedin.com/in/dasari-venkata-sai-srihitha-07a1892ba",
  github: "https://github.com/srihitha7924",
  githubUsername: "srihitha7924", // shows the GitHub activity section when filled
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
  location: "Chimakurthy, Andhra Pradesh",

  // ---------- About ----------
  about:
    "I'm a Frontend Developer with a strong foundation in programming, web development, databases and software development. I have hands-on experience building web applications using HTML, CSS, JavaScript, PHP, MySQL and the MERN stack, along with practical experience developing an AI-powered RAG chatbot. I enjoy solving problems and learning new technologies to build effective software.",
  stats: [
    { value: "8.84", label: "CGPA out of 10" },
    { value: "2", label: "Internships" },
    { value: "4", label: "Certifications" },
    { value: "2026", label: "B.Tech graduate" },
  ],
  softSkills: ["Communication", "Teamwork", "Time Management", "Adaptability"],
  languages: "", // e.g. "Telugu (Native) · English (Fluent)"

  education: [
    {
      period: "2022 – 2026",
      title: "B.Tech, Computer Science and Engineering",
      place: "Lakireddy Bali Reddy College of Engineering · CGPA 8.84 / 10",
    },
    {
      period: "Jun 2020 – May 2022",
      title: "Intermediate",
      place: "Sri Sai Ram Junior College · GPA 7.06 / 10",
    },
    {
      period: "Apr 2019 – Mar 2020",
      title: "Secondary School (10th)",
      place: "Sri Chaitanya Techno School · GPA 9.76 / 10",
    },
  ],

  experience: [
    {
      period: "May 2025 – Jun 2025",
      title: "AI & RAG Chatbot Intern",
      place: "Jaaji Software Technologies",
      points: [
        "Developed an AI-powered RAG chatbot for context-aware question answering.",
        "Implemented semantic retrieval using LangChain, ChromaDB and HuggingFace Embeddings.",
        "Integrated LLaMA 3 with Ollama for generating relevant responses.",
      ],
      tags: ["Python", "LangChain", "LLaMA 3", "ChromaDB", "HuggingFace Embeddings"],
    },
    {
      period: "Jun 2024 – Jul 2024",
      title: "MERN Stack Intern",
      place: "Social Media Platform Development",
      points: [
        "Developed a social media platform with authentication, posts, likes and follow features.",
        "Built the frontend with React.js and the backend with Node.js and Express.js using MongoDB.",
        "Implemented chat, notifications and CRUD functionality.",
      ],
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
    },
  ],

  certifications: [
    {
      name: "AI & RAG Chatbot Internship – Jaaji Software Technologies",
      url: "https://1drv.ms/b/c/673d740a5639ae25/IQC90zqYImgsQJB-e6TFpds4AYxhAanUnQN_40GI1IPeB_I?e=GYBEs5",
    },
    {
      name: "MERN Stack Internship",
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

  // ---------- Skills ----------
  techSkills: [
    { name: "HTML", icon: "markup" },
    { name: "CSS", icon: "style" },
    { name: "JavaScript", icon: "script" },
    { name: "Python", icon: "code" },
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
      title: "AI-Powered RAG Chatbot",
      label: "Internship",
      summary:
        "A context-aware question answering chatbot built during my internship at Jaaji Software Technologies.",
      points: [
        "Semantic retrieval with LangChain, ChromaDB and HuggingFace Embeddings",
        "LLaMA 3 with Ollama for generating relevant responses",
      ],
      tags: ["Python", "LangChain", "LLaMA 3", "ChromaDB"],
      image: coverChatbot,
      github: "https://github.com/srihitha7924/jaajitech-rag-chatbot",
      demo: "",
    },
    {
      title: "Social Media Platform",
      label: "Internship",
      summary:
        "A social media platform with authentication, posts, likes and follow features, built as a MERN stack intern.",
      points: [
        "React.js frontend with a Node.js and Express.js backend on MongoDB",
        "Chat, notifications and CRUD functionality",
      ],
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
      image: coverSocial,
      github: "",
      demo: "",
    },
    {
      title: "Online Book Store (PHP & MySQL)",
      label: "",
      summary: "An online bookstore with login, cart, profile and order management.",
      points: [
        "CRUD operations and database integration using PHP and MySQL",
        "Separate user and admin functionality for store management",
      ],
      tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "XAMPP"],
      image: coverBookstorePhp,
      github: "",
      demo: "",
    },
    {
      title: "Online Book Store (HTML, CSS & JavaScript)",
      label: "",
      summary: "A responsive online bookstore for browsing and displaying books.",
      points: [
        "Interactive navigation and client-side features using JavaScript",
        "Clean, responsive pages designed with HTML and CSS",
      ],
      tags: ["HTML", "CSS", "JavaScript"],
      image: coverBookstoreWeb,
      github: "",
      demo: "",
    },
  ] as Project[],

  // ---------- Contact ----------
  contactLine: "I'm looking for frontend developer roles and internships. Reach out any time.",
};
