import React, { useState } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiPython,
  SiFastapi,
  SiSocketdotio,
  SiLangchain,
  SiOllama,
  SiOpenai,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiFirebase,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si";
import { FaAws, FaCss3Alt } from "react-icons/fa6";
import { TbPlugConnected, TbVectorTriangle } from "react-icons/tb";
import "./styles/TechStack.css";

interface TechItem {
  name: string;
  category: "frontend" | "backend" | "ai" | "database" | "tools";
  icon: React.ReactNode;
  brandColor?: string;
}

const techItems: TechItem[] = [
  // Frontend
  {
    name: "React.js",
    category: "frontend",
    icon: <SiReact size={36} color="#61DAFB" />,
  },
  {
    name: "Next.js",
    category: "frontend",
    icon: <SiNextdotjs size={36} color="#ffffff" />,
  },
  {
    name: "TypeScript",
    category: "frontend",
    icon: <SiTypescript size={34} color="#3178C6" />,
  },
  {
    name: "JavaScript",
    category: "frontend",
    icon: <SiJavascript size={34} color="#F7DF1E" />,
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    icon: <SiTailwindcss size={36} color="#06B6D4" />,
  },
  {
    name: "HTML5",
    category: "frontend",
    icon: <SiHtml5 size={34} color="#E34F26" />,
  },
  {
    name: "CSS3",
    category: "frontend",
    icon: <FaCss3Alt size={34} color="#1572B6" />,
  },
  {
    name: "Bootstrap",
    category: "frontend",
    icon: <SiBootstrap size={34} color="#7952B3" />,
  },

  // Backend
  {
    name: "Node.js",
    category: "backend",
    icon: <SiNodedotjs size={36} color="#5FA04E" />,
  },
  {
    name: "Express.js",
    category: "backend",
    icon: <SiExpress size={36} color="#ffffff" />,
  },
  {
    name: "NestJS",
    category: "backend",
    icon: <SiNestjs size={36} color="#E0234E" />,
  },
  {
    name: "Python",
    category: "backend",
    icon: <SiPython size={36} color="#3776AB" />,
  },
  {
    name: "FastAPI",
    category: "backend",
    icon: <SiFastapi size={36} color="#009688" />,
  },
  {
    name: "Socket.io",
    category: "backend",
    icon: <SiSocketdotio size={36} color="#ffffff" />,
  },
  {
    name: "WebSockets",
    category: "backend",
    icon: <TbPlugConnected size={36} color="#c2a4ff" />,
  },

  // AI & RAG
  {
    name: "LangChain",
    category: "ai",
    icon: <SiLangchain size={36} color="#c2a4ff" />,
  },
  {
    name: "Ollama",
    category: "ai",
    icon: <SiOllama size={36} color="#ffffff" />,
  },
  {
    name: "OpenAI",
    category: "ai",
    icon: <SiOpenai size={36} color="#ffffff" />,
  },
  {
    name: "Vector DB",
    category: "ai",
    icon: <TbVectorTriangle size={36} color="#c2a4ff" />,
  },

  // Databases & Cloud
  {
    name: "MongoDB",
    category: "database",
    icon: <SiMongodb size={36} color="#47A248" />,
  },
  {
    name: "PostgreSQL",
    category: "database",
    icon: <SiPostgresql size={36} color="#4169E1" />,
  },
  {
    name: "MySQL",
    category: "database",
    icon: <SiMysql size={36} color="#4479A1" />,
  },
  {
    name: "Redis",
    category: "database",
    icon: <SiRedis size={36} color="#FF4438" />,
  },
  {
    name: "AWS",
    category: "database",
    icon: <FaAws size={38} color="#FF9900" />,
  },
  {
    name: "Firebase",
    category: "database",
    icon: <SiFirebase size={36} color="#FFCA28" />,
  },

  // Tools & Dev
  {
    name: "Docker",
    category: "tools",
    icon: <SiDocker size={36} color="#2496ED" />,
  },
  {
    name: "Git",
    category: "tools",
    icon: <SiGit size={36} color="#F05032" />,
  },
  {
    name: "GitHub",
    category: "tools",
    icon: <SiGithub size={36} color="#ffffff" />,
  },
  {
    name: "Postman",
    category: "tools",
    icon: <SiPostman size={36} color="#FF6C37" />,
  },
];

const categories = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "ai", label: "AI & RAG" },
  { id: "database", label: "Databases & Cloud" },
  { id: "tools", label: "DevOps & Tools" },
];

const TechStack = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredItems =
    activeCategory === "all"
      ? techItems
      : techItems.filter((item) => item.category === activeCategory);

  return (
    <section className="techstack-section" id="techstack">
      <div className="techstack-container">
        <div className="techstack-filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`techstack-filter-btn ${
                activeCategory === cat.id ? "active" : ""
              }`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="techstack-gallery">
          {filteredItems.map((tech) => (
            <div className="techstack-card" key={tech.name}>
              <div className="techstack-icon-wrapper">{tech.icon}</div>
              <div className="techstack-info">
                <span className="techstack-name">{tech.name}</span>
                <span className="techstack-category-tag">{tech.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
