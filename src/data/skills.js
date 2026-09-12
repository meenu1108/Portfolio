import { 
  FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaJava 
} from "react-icons/fa";
import { 
  SiJavascript, SiTailwindcss, SiExpress, SiMysql,
  SiC, SiDotnet
} from "react-icons/si";
import { TbBrandCSharp, TbBrandVscode } from "react-icons/tb";
import { FaDatabase } from "react-icons/fa";
import { BsRobot } from "react-icons/bs";

export const skills = [
  {
    category: "Frontend Development",
    items: [
      { name: "React.js", icon: FaReact, color: "text-blue-400" },
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
      { name: "HTML", icon: FaHtml5, color: "text-orange-500" },
      { name: "CSS", icon: FaCss3Alt, color: "text-blue-500" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" }
    ]
  },
  {
    category: "Backend Development",
    items: [
      { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
      { name: "Express.js", icon: SiExpress, color: "text-gray-300" },
      { name: "ASP.NET MVC", icon: SiDotnet, color: "text-purple-500" }
    ]
  },
  {
    category: "Database",
    items: [
      { name: "MySQL", icon: SiMysql, color: "text-blue-300" },
      { name: "SQL Server", icon: FaDatabase, color: "text-red-500" }
    ]
  },
  {
    category: "Programming",
    items: [
      { name: "C", icon: SiC, color: "text-blue-600" },
      { name: "C#", icon: TbBrandCSharp, color: "text-green-600" },
      { name: "Java", icon: FaJava, color: "text-red-500" },
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" }
    ]
  },
  {
    category: "Development Tools",
    items: [
      { name: "Git", icon: FaGitAlt, color: "text-orange-600" },
      { name: "GitHub", icon: FaGithub, color: "text-white" },
      { name: "VS Code", icon: TbBrandVscode, color: "text-blue-500" },
      { name: "MySQL Workbench", icon: SiMysql, color: "text-blue-300" }
    ]
  },
  {
    category: "AI & Modern Development",
    items: [
      { name: "AI API Integration", icon: BsRobot, color: "text-purple-400" },
      { name: "AI-powered applications", icon: BsRobot, color: "text-purple-400" },
      { name: "Prompt-based development", icon: BsRobot, color: "text-purple-400" }
    ]
  }
];
