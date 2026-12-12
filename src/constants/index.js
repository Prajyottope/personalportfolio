import {
  herobg,
  code,
  concepts,
  ideas,
  civicBloomTracker,
  fakeNewsDetector,
  personalPortfolio,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "achievement",
    title: "Achievement",
  },
  {
    id: "contact",
    title: "Contact",
  },
];


const achievements = [
  {
    title: ["Competitive Programming & Problem Solving"],
    company_name: "LeetCode",
    icon: code,
    iconBg: "#E6DEDD",
    date: "LeetCode (1675 Highest Rating)",
    points: [
      "Solved 600+ problems on LeetCode using Java, covering Arrays, Strings, Trees, Graphs, Dynamic Programming, and other algorithmic patterns.",
      "Achieved a highest LeetCode contest rating of 1675 through consistent participation in competitive programming contests.",
    ],
  },
  {
    title: ["VIT-AP University"],
    company_name: "VIT-AP University",
    icon: ideas,
    iconBg: "#E6DEDD",
    date: "Jan 2024 – Jun 2028",
    points: [
      "B.Tech in Computer Science and Engineering (CSE Core) — Andhra Pradesh, India.",
      "Core CS Fundamentals: Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks, and Computer Architecture.",
    ],
  },
  {
    title: ["Janta Vidyalaya, Pimplad"],
    company_name: "Janta Vidyalaya, Pimplad",
    icon: concepts,
    iconBg: "#E6DEDD",
    date: "Nashik, Maharashtra, India",
    points: ["Secondary Education."],
  },
];

const testimonials = [
  {
    testimonial:
      "Strong foundation in Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks, Computer Architecture, and Basic System Design.",
    name: "Core CS Fundamentals",
    designation: "B.Tech CSE Core",
    company: "VIT-AP University",
    image: ideas,
  },
  {
    testimonial:
      "Solved 600+ problems on LeetCode using Java across Arrays, Strings, Trees, Graphs, and Dynamic Programming, achieving a highest contest rating of 1675.",
    name: "Competitive Programming",
    designation: "600+ Problems & 1675 Highest Rating",
    company: "LeetCode",
    image: code,
  },
  {
    testimonial:
      "Teamwork, Collaboration, Communication, Problem Solving, Adaptability, and Leadership. Languages: English, Hindi, and Marathi.",
    name: "Soft Skills & Languages",
    designation: "English, Hindi, Marathi",
    company: "Interpersonal Skills",
    image: concepts,
  },
];

const projects = [
  {
    name: "Civic Bloom Tracker",
    description:
      "Full-stack web application built with React.js, TypeScript, and Tailwind CSS that enables users to report and track civic initiatives, integrated with PostgreSQL, Supabase, REST APIs, and CI/CD deployment workflows.",    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "TypeScript",
        color: "violet-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "green-text-gradient",
      },
      {
        name: "PostgreSQL",
        color: "orange-text-gradient",
      },
      {
        name: "Supabase",
        color: "pink-text-gradient",
      },
    ],
    image: civicBloomTracker,
    images: [civicBloomTracker],
    features: [
      "Developed a full-stack web application using React.js, TypeScript, and Tailwind CSS that enables users to report and track civic initiatives.",      "Designed relational database schemas and implemented data workflows in PostgreSQL and Supabase, ensuring structured data management and integrity.",
      "Integrated frontend components with backend services and REST APIs to support reliable data exchange.",
      "Set up CI/CD deployment workflows and applied software engineering principles to improve maintainability and scalability.",
    ],
  },
  {
    name: "Fake News / Misinformation Detector",
    description:
      "NLP-powered application using Python and machine learning to analyze news articles and flag potential misinformation, featuring TF-IDF feature extraction, Flask/FastAPI REST APIs, a React.js frontend with PostgreSQL history tracking, and Docker deployment.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "Flask/FastAPI",
        color: "green-text-gradient",
      },
      {
        name: "React.js",
        color: "violet-text-gradient",
      },
      {
        name: "PostgreSQL",
        color: "orange-text-gradient",
      },
      {
        name: "Docker",
        color: "pink-text-gradient",
      },
    ],
    image: fakeNewsDetector,
    images: [fakeNewsDetector],
    features: [
      "Developed an NLP-powered application using Python and machine learning to analyze news articles and flag potential misinformation.",      "Implemented text preprocessing and TF-IDF feature extraction to convert raw text into meaningful classification features.",
      "Built REST APIs with Flask/FastAPI to process requests and return structured JSON predictions and credibility scores.",
      "Integrated a React.js frontend with PostgreSQL to maintain analysis history, and used Docker for deployment.",
    ],
  },
  {
    name: "Personal Portfolio Website",
    description:
      "Responsive personal portfolio website developed and deployed using React.js, HTML5, CSS3, and Tailwind CSS, featuring reusable component-based UI, responsive layouts, and optimized performance, accessibility, and cross-browser compatibility.",
    tags: [
      {
        name: "React.js",
        color: "blue-text-gradient",
      },
      {
        name: "HTML5",
        color: "orange-text-gradient",
      },
      {
        name: "CSS3",
        color: "violet-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "green-text-gradient",
      },
    ],
    image: personalPortfolio,
    images: [personalPortfolio],
    features: [
      "Developed and deployed a responsive personal portfolio website using React.js, HTML5, CSS3, and Tailwind CSS.",      "Designed reusable, component-based UI and responsive layouts.",
      "Optimized frontend performance, accessibility, and cross-browser compatibility.",
    ],
  },
];

const words = [
  { text: "Ideas", imgPath: ideas, font: "Arial, sans-serif" },
  {
    text: "Concepts",
    imgPath: concepts,
    font: "'Courier New', Courier, monospace",
  },
  { text: "Code", imgPath: code, font: "'Fira Mono', monospace" },
  {
    text: "Ideas",
    imgPath: ideas,
    font: "'Comic Sans MS', cursive, sans-serif",
  },
  { text: "Concepts", imgPath: concepts, font: "'Roboto', sans-serif" },
  { text: "Code", imgPath: code, font: "'Source Code Pro', monospace" },
  { text: "Ideas", imgPath: ideas, font: "Arial, sans-serif" },
  { text: "Concepts", imgPath: concepts, font: "'Georgia', serif" },
];

export { achievements, projects, testimonials, words };
