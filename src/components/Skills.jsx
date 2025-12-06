"use client";

import { motion } from "framer-motion";
import { FaReact, FaNode, FaGitAlt, FaHtml5, FaCss3Alt } from "react-icons/fa";
import {
  SiNextdotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiFirebase,
} from "react-icons/si";

const SKILLS = [
  {
    name: "React",
    icon: <FaReact className="text-white" />,
    color: "from-cyan-400 to-blue-500",
    floatDelay: 0,
  },
  {
    name: "Next.js",
    icon: <SiNextdotjs className="text-white" />,
    color: "from-gray-900 to-black",
    floatDelay: 0.1,
  },
  {
    name: "Node.js",
    icon: <FaNode className="text-white" />,
    color: "from-green-500 to-emerald-600",
    floatDelay: 0.2,
  },
  {
    name: "Express.js",
    icon: <SiExpress className="text-white" />,
    color: "from-gray-600 to-gray-800",
    floatDelay: 0.3,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="text-white" />,
    color: "from-green-600 to-emerald-700",
    floatDelay: 0.4,
  },
  {
    name: "TailwindCSS",
    icon: <SiTailwindcss className="text-white" />,
    color: "from-cyan-500 to-blue-600",
    floatDelay: 0.5,
  },
  {
    name: "Firebase",
    icon: <SiFirebase className="text-white" />,
    color: "from-yellow-400 to-orange-500",
    floatDelay: 0.6,
  },
  {
    name: "Git",
    icon: <FaGitAlt className="text-white" />,
    color: "from-orange-500 to-red-500",
    floatDelay: 0.7,
  },
  {
    name: "HTML5",
    icon: <FaHtml5 className="text-white" />,
    color: "from-orange-600 to-red-600",
    floatDelay: 0.8,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt className="text-white" />,
    color: "from-blue-600 to-indigo-600",
    floatDelay: 0.9,
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="relative w-11/12 mx-auto max-w-7xl">
        {/* Header with animation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-primary to-secondary rounded-full mb-6 shadow-lg"
          >
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-white font-medium">Technical Skills</span>
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </motion.div>

          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            My{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Tools and technologies I use to build amazing digital experiences
          </p>
        </motion.div>

        {/* Skills Grid with vibrant animations */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
              }}
              className="group relative"
            >
              {/* Floating animation wrapper */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: skill.floatDelay,
                  ease: "easeInOut",
                }}
              >
                <motion.div
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, -5, 5, -5, 0],
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Glow effect */}
                  <div
                    className={`absolute -inset-1 bg-gradient-to-r ${skill.color} rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500`}
                  />

                  {/* Skill Card */}
                  <div className="relative bg-white rounded-2xl p-8 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                    {/* Animated gradient background */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                    />

                    {/* Floating particles */}
                    <motion.div
                      animate={{
                        x: [0, 10, 0],
                        y: [0, -10, 0],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.2,
                      }}
                      className="absolute top-2 right-2 w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary opacity-20"
                    />

                    {/* Icon Container */}
                    <div className="relative mb-6">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 20,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="absolute inset-0 border-2 border-dashed border-gray-300 rounded-full"
                      />

                      <div
                        className={`relative w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br ${skill.color} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow`}
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.5 }}
                          className="text-3xl"
                        >
                          {skill.icon}
                        </motion.div>

                        {/* Pulse ring */}
                        <motion.div
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                          }}
                          className="absolute inset-0 border-4 border-white/30 rounded-2xl"
                        />
                      </div>

                      {/* Corner accent */}
                      <div className="absolute -top-2 -left-2 w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary" />
                    </div>

                    {/* Skill Name */}
                    <motion.h3
                      whileHover={{ scale: 1.1 }}
                      className="text-center font-bold text-gray-900 text-lg group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:bg-clip-text transition-all duration-300"
                    >
                      {skill.name}
                    </motion.h3>

                    {/* Animated underline */}
                    <motion.div
                      initial={{ width: "0%" }}
                      whileInView={{ width: "60%" }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.05, duration: 0.8 }}
                      className={`h-1 mx-auto mt-4 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-300`}
                    />

                    {/* Hover sparkle effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/0 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Animated footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-4 p-4 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl border border-gray-200/50">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center"
            >
              <span className="text-white text-sm">⚡</span>
            </motion.div>
            <p className="text-gray-700 font-medium">
              Continuously learning and exploring new technologies
            </p>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 rounded-full bg-gradient-to-r from-secondary to-accent flex items-center justify-center"
            >
              <span className="text-white text-sm">🚀</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
