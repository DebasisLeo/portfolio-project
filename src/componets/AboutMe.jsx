
import React from 'react';
import {
  FaLaptopCode,
  FaBrain,
  FaShieldAlt,
  FaServer,
  FaDatabase,
  FaRobot
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const AboutMe = () => {

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    },
  };

  const scaleUp = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    },
  };

  const highlightText = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  // Areas of Interest
  const interests = [
    {
      icon: <FaLaptopCode className="text-5xl text-blue-400" />,
      title: "Full Stack Development",
      description:
        "Building responsive web applications and scalable backend systems using modern frontend and backend technologies."
    },
    {
      icon: <FaBrain className="text-5xl text-green-400" />,
      title: "Generative AI & RAG",
      description:
        "Exploring LLM integration, Retrieval-Augmented Generation, and AI-powered applications using modern AI technologies."
    },
    {
      icon: <FaServer className="text-5xl text-cyan-400" />,
      title: "Backend Engineering",
      description:
        "Developing REST APIs, asynchronous processing, database systems, authentication, and efficient server-side applications."
    },
    {
      icon: <FaRobot className="text-5xl text-purple-400" />,
      title: "AI-Driven Automation",
      description:
        "Building intelligent workflows and exploring AI-powered automation to simplify tasks and improve operational efficiency."
    },
    {
      icon: <FaShieldAlt className="text-5xl text-red-400" />,
      title: "Cybersecurity",
      description:
        "Interested in application security, secure authentication, vulnerability awareness, and protecting digital systems."
    },
    {
      icon: <FaDatabase className="text-5xl text-yellow-400" />,
      title: "Database & System Design",
      description:
        "Working with SQL, NoSQL, vector databases, and efficient data management to build reliable and scalable systems."
    }
  ];

  return (
    <section
      className="bg-gradient-to-r mt-3 from-teal-500 via-cyan-600 to-indigo-700 text-white py-16 md:py-24"
      id="about"
    >
      <div className="container mx-auto px-6 md:px-12">

        {/* Section Heading */}
        <div className="text-center space-y-6">

          <motion.h2
            className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent"
            initial="hidden"
            whileInView="visible"
            variants={highlightText}
            viewport={{ once: true }}
          >
            About Me
          </motion.h2>

          <motion.p
            className="text-xl md:text-2xl font-semibold text-gray-100 max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            variants={fadeIn}
            viewport={{ once: true }}
          >
            A Full Stack Developer passionate about building modern web
            applications, exploring Generative AI, and developing intelligent
            backend solutions.
          </motion.p>

        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-14">

          {/* Personal Introduction */}
          <div className="space-y-6 text-base md:text-lg text-gray-100 leading-relaxed">

            <motion.p
              initial="hidden"
              whileInView="visible"
              variants={fadeIn}
              viewport={{ once: true }}
            >
              I am a Software Engineering student with a strong interest in
              full stack development, backend engineering, and emerging AI
              technologies. I enjoy transforming ideas into practical
              applications by combining modern frontend technologies with
              robust backend architectures.
            </motion.p>

            <motion.p
              initial="hidden"
              whileInView="visible"
              variants={fadeIn}
              viewport={{ once: true }}
            >
              My development experience includes React, Node.js, Express.js,
              MongoDB, and MySQL. I also work with Python and FastAPI to build
              backend services and AI-powered applications. I enjoy working
              with REST APIs, database integration, authentication systems,
              and asynchronous task processing.
            </motion.p>

            <motion.p
              initial="hidden"
              whileInView="visible"
              variants={fadeIn}
              viewport={{ once: true }}
            >
              I am particularly interested in Generative AI and LLM-based
              applications. I have explored technologies such as Google
              Gemini API, LangChain, Qdrant, and Retrieval-Augmented
              Generation (RAG) to build applications that can retrieve,
              understand, and generate meaningful responses from documents.
            </motion.p>

            <motion.p
              initial="hidden"
              whileInView="visible"
              variants={fadeIn}
              viewport={{ once: true }}
            >
              Beyond development, I am interested in AI-driven automation,
              cybersecurity, and application security. I believe in continuous
              learning, solving real-world problems, and improving my
              technical skills through practical projects and collaboration.
            </motion.p>

            <motion.p
              initial="hidden"
              whileInView="visible"
              variants={fadeIn}
              viewport={{ once: true }}
            >
              Outside the world of technology, I enjoy playing table tennis,
              cricket, and badminton. These activities help me maintain a
              balance between learning, work, and personal life.
            </motion.p>

          </div>

          {/* Areas of Interest */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {interests.map((item, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 hover:-translate-y-2 transition-all duration-300"
                initial="hidden"
                whileInView="visible"
                variants={scaleUp}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >

                <div className="mb-4">
                  {item.icon}
                </div>

                <h3 className="text-lg md:text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-200 leading-relaxed">
                  {item.description}
                </p>

              </motion.div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutMe;
