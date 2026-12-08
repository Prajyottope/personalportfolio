// Skill names enum
export const SkillNames = {
  JAVA: "java",
  CPP: "cpp",
  C: "c",
  PYTHON: "python",
  JS: "js",
  TS: "ts",
  HTML: "html",
  CSS: "css",
  REACT: "react",
  TAILWIND: "tailwind",
  NODEJS: "nodejs",
  EXPRESS: "express",
  FLASK: "flask",
  FASTAPI: "fastapi",
  RESTAPI: "restapi",
  MYSQL: "mysql",
  POSTGRES: "postgres",
  MONGODB: "mongodb",
  SUPABASE: "supabase",
  GIT: "git",
  GITHUB: "github",
  DOCKER: "docker",
  CICD: "cicd",
};

// Skill type (for reference)
// id: number, name: string, label: string, shortDescription: string, color: string, icon: string

export const SKILLS = {
  java: {
    id: 1,
    name: "java",
    label: "Java",
    shortDescription:
      "Primary language for Data Structures & Algorithms, OOP, and 700+ LeetCode problem-solving solutions.",
    color: "#ea2d2e",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  cpp: {
    id: 2,
    name: "cpp",
    label: "C++",
    shortDescription:
      "Object-oriented and systems programming language used for algorithmic problem solving and core CS concepts.",
    color: "#00599c",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  },
  c: {
    id: 3,
    name: "c",
    label: "C",
    shortDescription:
      "Foundational procedural programming language for memory management, Operating Systems, and Computer Architecture.",
    color: "#a8b9cc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg",
  },
  python: {
    id: 4,
    name: "python",
    label: "Python",
    shortDescription:
      "Used for Machine Learning, NLP text preprocessing, TF-IDF feature extraction, and backend APIs.",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  js: {
    id: 5,
    name: "js",
    label: "JavaScript",
    shortDescription:
      "Core scripting language for interactive web interfaces and full-stack application development.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  ts: {
    id: 6,
    name: "ts",
    label: "TypeScript",
    shortDescription:
      "Strongly typed JavaScript superset used to build maintainable full-stack web applications like Civic Bloom Tracker.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  html: {
    id: 7,
    name: "html",
    label: "HTML5",
    shortDescription:
      "Semantic markup language for structuring accessible and responsive web applications.",
    color: "#e34c26",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  css: {
    id: 8,
    name: "css",
    label: "CSS3",
    shortDescription:
      "Stylesheet language for responsive layouts, animations, and cross-browser visual presentation.",
    color: "#264de4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  react: {
    id: 9,
    name: "react",
    label: "React.js",
    shortDescription:
      "Component-based frontend library used across full-stack projects including Civic Bloom Tracker and Portfolio.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  tailwind: {
    id: 10,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription:
      "Utility-first CSS framework for rapidly crafting responsive and reusable UI layouts.",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
  },
  nodejs: {
    id: 11,
    name: "nodejs",
    label: "Node.js",
    shortDescription:
      "Server-side JavaScript runtime for building scalable backend services and REST APIs.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  express: {
    id: 12,
    name: "express",
    label: "Express.js",
    shortDescription:
      "Minimalist Node.js web framework for designing structured backend routes and RESTful APIs.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  flask: {
    id: 13,
    name: "flask",
    label: "Flask",
    shortDescription:
      "Python web framework used to serve machine learning predictions and JSON credibility scores via REST APIs.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
  },
  fastapi: {
    id: 14,
    name: "fastapi",
    label: "FastAPI",
    shortDescription:
      "High-performance Python API framework used for ML inference endpoints and structured JSON responses.",
    color: "#009688",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
  },
  restapi: {
    id: 15,
    name: "restapi",
    label: "REST APIs",
    shortDescription:
      "Stateless HTTP API design connecting React.js frontends with backend services and relational databases.",
    color: "#ff6c37",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
  },
  mysql: {
    id: 16,
    name: "mysql",
    label: "MySQL",
    shortDescription:
      "Open-source relational database management system for structured SQL schemas and queries.",
    color: "#4479a1",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  },
  postgres: {
    id: 17,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription:
      "Relational database used for schema design, data integrity, and storing analysis history across projects.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  mongodb: {
    id: 18,
    name: "mongodb",
    label: "MongoDB",
    shortDescription:
      "Document-oriented NoSQL database for flexible JSON-like data modeling.",
    color: "#47a248",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  supabase: {
    id: 19,
    name: "supabase",
    label: "Supabase",
    shortDescription:
      "Backend-as-a-Service built on PostgreSQL used for structured data workflows in Civic Bloom Tracker.",
    color: "#3ecf8e",
    icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/supabase.svg",
  },
  git: {
    id: 20,
    name: "git",
    label: "Git",
    shortDescription:
      "Distributed version control system for branching, collaboration, and code history tracking.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  github: {
    id: 21,
    name: "github",
    label: "GitHub",
    shortDescription:
      "Code hosting and collaboration platform for managing repositories and team workflows.",
    color: "#ffffff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  },
  docker: {
    id: 22,
    name: "docker",
    label: "Docker",
    shortDescription:
      "Containerization platform used to package and deploy full-stack and ML applications consistently.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  cicd: {
    id: 23,
    name: "cicd",
    label: "CI/CD",
    shortDescription:
      "Automated build and deployment workflows applied to improve maintainability and scalability.",
    color: "#2088ff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/githubactions/githubactions-original-wordmark.svg",
  },
};
