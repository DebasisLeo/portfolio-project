
import React from "react";
import {
    FaLaptopCode,
    FaBrain,
    FaServer,
    FaArrowUpRightFromSquare
} from "react-icons/fa6";
import { motion } from "framer-motion";

const Experience = () => {
    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" },
        },
    };

    const slideIn = {
        hidden: { x: -50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.9, ease: "easeOut" },
        },
    };

    return (
        <section
            id="experience"
            className="bg-gradient-to-r from-cyan-950 via-gray-900 to-gray-800 text-white py-16 md:py-24"
        >
            <div className="container mx-auto px-6 md:px-12">

                {/* Section Heading */}
                <motion.div
                    className="text-center mb-14"
                    initial="hidden"
                    whileInView="visible"
                    variants={fadeIn}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-transparent">
                        Professional Experience
                    </h2>
                    <p className="text-gray-400 mt-4 text-lg">
                        My professional journey and technical growth
                    </p>
                </motion.div>

                <div className="max-w-5xl mx-auto">
                    <motion.div
                        className="bg-gray-800/60 border border-cyan-700/40 rounded-2xl p-7 md:p-10 shadow-xl hover:border-cyan-400/60 transition duration-300"
                        initial="hidden"
                        whileInView="visible"
                        variants={slideIn}
                        viewport={{ once: true }}
                    >
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

                            <div className="flex items-center gap-4">
                                <div className="bg-cyan-500/10 p-4 rounded-xl">
                                    <FaLaptopCode className="text-4xl text-cyan-400" />
                                </div>

                                <div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white">
                                        Backend AI Engineering Intern
                                    </h3>
                                    <p className="text-cyan-400 text-lg font-semibold mt-1">
                                        FlyRank
                                    </p>
                                </div>
                            </div>

                            <div className="md:text-right">
                                <span className="inline-block px-4 py-2 rounded-full bg-green-500/10 text-green-400 border border-green-500/30 text-sm font-semibold">
                                    Aug 2026 – Present
                                </span>
                                <p className="text-gray-400 text-sm mt-2">
                                    Remote · Self-paced
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5 text-gray-300 text-base md:text-lg leading-relaxed">

                            <p>
                                Currently developing my expertise in backend
                                engineering and AI-powered application development
                                through structured learning and practical technical
                                exploration at FlyRank.
                            </p>

                            <div className="space-y-4">
                                <div className="flex gap-3">
                                    <FaServer className="text-cyan-400 mt-1 shrink-0" />
                                    <p>
                                        Exploring backend engineering concepts,
                                        API development, server-side architecture,
                                        and scalable application design.
                                    </p>
                                </div>

                                <div className="flex gap-3">
                                    <FaBrain className="text-cyan-400 mt-1 shrink-0" />
                                    <p>
                                        Learning AI engineering concepts,
                                        LLM integration, and practical approaches
                                        to building AI-powered backend systems.
                                    </p>
                                </div>

                                <div className="flex gap-3">
                                    <FaLaptopCode className="text-cyan-400 mt-1 shrink-0" />
                                    <p>
                                        Strengthening problem-solving skills
                                        through technical resources, hands-on
                                        exercises, and continuous learning.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-700 flex flex-wrap gap-3">
                            {[
                                "Python",
                                "Backend Engineering",
                                "REST APIs",
                                "FastAPI",
                                "AI Engineering",
                                "LLMs"
                            ].map((skill, index) => (
                                <span
                                    key={index}
                                    className="px-4 py-2 bg-cyan-950/70 text-cyan-300 border border-cyan-800 rounded-full text-sm"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
