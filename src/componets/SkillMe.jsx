import React from "react";
import { motion } from "framer-motion";

import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaServer,
  FaBrain,
  FaRobot,
  FaDocker,
  FaLinux,
  FaGitAlt,
  FaGithub,
  FaCloud,
  FaTools,
  FaNetworkWired,
  FaLock,
  FaTerminal,
  FaJava,
  FaPython,
  FaJs,
  FaReact,
  FaNodeJs,
  FaFire,
  FaLayerGroup,
} from "react-icons/fa";

const skillsData = [
  {
    title: "Programming Languages",
    icon: <FaCode />,
    skills: [
      { name: "C++", icon: <FaCode /> },
      { name: "Java", icon: <FaJava /> },
      { name: "JavaScript", icon: <FaJs /> },
      { name: "Python", icon: <FaPython /> },
      { name: "SQL", icon: <FaDatabase /> },
    ],
  },
  {
    title: "Frontend Development",
    icon: <FaLaptopCode />,
    skills: [
      { name: "React", icon: <FaReact /> },
      { name: "Next.js", icon: <FaLayerGroup /> },
      { name: "Tailwind CSS", icon: <FaFire /> },
      { name: "DaisyUI", icon: <FaLayerGroup /> },
    ],
  },
  {
    title: "Backend & Database",
    icon: <FaServer />,
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Express.js", icon: <FaServer /> },
      { name: "FastAPI", icon: <FaNetworkWired /> },
      { name: "PostgreSQL", icon: <FaDatabase /> },
      { name: "MongoDB", icon: <FaDatabase /> },
      { name: "MySQL", icon: <FaDatabase /> },
      { name: "Redis", icon: <FaDatabase /> },
    ],
  },
  {
    title: "AI & Generative AI",
    icon: <FaBrain />,
    skills: [
      { name: "RAG", icon: <FaBrain /> },
      { name: "Google Gemini API", icon: <FaRobot /> },
      { name: "Qdrant", icon: <FaDatabase /> },
      { name: "LangChain", icon: <FaLayerGroup /> },
    ],
  },
  {
    title: "DevOps & Operating Systems",
    icon: <FaTerminal />,
    skills: [
      { name: "Docker", icon: <FaDocker /> },
      { name: "Linux", icon: <FaLinux /> },
      { name: "Ubuntu", icon: <FaLinux /> },
      { name: "Kali Linux", icon: <FaLinux /> },
    ],
  },
  {
    title: "Tools & Cloud",
    icon: <FaTools />,
    skills: [
      { name: "Git", icon: <FaGitAlt /> },
      { name: "GitHub", icon: <FaGithub /> },
      { name: "Vercel", icon: <FaCloud /> },
      { name: "Render", icon: <FaCloud /> },
      { name: "Railway", icon: <FaCloud /> },
      { name: "Firebase", icon: <FaFire /> },
      { name: "Supabase", icon: <FaDatabase /> },
      { name: "Postman", icon: <FaNetworkWired /> },
    ],
  },
  {
    title: "Core Concepts",
    icon: <FaLock />,
    skills: [
      { name: "REST APIs", icon: <FaNetworkWired /> },
      { name: "SSE", icon: <FaServer /> },
      { name: "JWT", icon: <FaLock /> },
      { name: "Data Structures", icon: <FaCode /> },
      { name: "Algorithms", icon: <FaBrain /> },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const SkillMe = () => {
  return (
    <section
      id="skills"
      className="w-full min-h-screen bg-[#0a0a0a] text-white py-20 px-5 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-red-500 uppercase tracking-[0.3em] text-sm font-semibold mb-3">
            What I Know
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            My <span className="text-red-500">Skills</span>
          </h2>

          <div className="w-20 h-1 bg-red-500 mx-auto rounded-full"></div>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            Technologies and tools I use to build full-stack applications,
            develop AI-powered solutions, and solve technical problems.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillsData.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="bg-[#141414] border border-gray-800 rounded-xl p-6 hover:border-red-500/50 transition-all duration-300 shadow-lg"
            >
              {/* Category Title */}
              <div className="flex items-center gap-3 mb-6">
                <div className="text-red-500 text-2xl">
                  {category.icon}
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              {/* Individual Skills */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-3 py-2 bg-[#202020] border border-gray-700 rounded-lg text-sm text-gray-300 hover:text-white hover:border-red-500/60 hover:bg-red-500/10 transition-all duration-300"
                  >
                    <span className="text-red-400 text-base">
                      {skill.icon}
                    </span>

                    <span>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default SkillMe;