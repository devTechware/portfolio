"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import {
  FaCode,
  FaPalette,
  FaLightbulb,
  FaRocket,
  FaChartLine,
  FaUsers,
  FaShieldAlt,
} from "react-icons/fa";

export default function About() {
  const principles = [
    {
      icon: <FaLightbulb className="text-yellow-500 text-xl" />,
      title: "Innovation Driven",
      description: "Always exploring new technologies and creative solutions to solve complex problems.",
    },
    {
      icon: <FaCode className="text-blue-500 text-xl" />,
      title: "Clean Code",
      description: "Writing maintainable, efficient, and scalable code following best practices.",
    },
    {
      icon: <FaPalette className="text-purple-500 text-xl" />,
      title: "User-Centered Design",
      description: "Creating intuitive interfaces that prioritize user experience and accessibility.",
    },
    {
      icon: <FaShieldAlt className="text-green-500 text-xl" />,
      title: "Quality First",
      description: "Ensuring robust, secure, and high-performance applications through rigorous testing.",
    },
  ];

  const stats = [
    { value: "1+", label: "Years Experience", icon: "🚀" },
    { value: "20+", label: "Projects Completed", icon: "🎯" },
    { value: "100%", label: "Client Satisfaction", icon: "😊" },
    { value: "∞", label: "Passion for Learning", icon: "📚" },
  ];

  const techStack = [
    { name: "React", level: 95, color: "from-cyan-400 to-blue-500" },
    { name: "Next.js", level: 90, color: "from-gray-900 to-gray-700" },
    { name: "Node.js", level: 85, color: "from-green-500 to-emerald-600" },
    { name: "MongoDB", level: 75, color: "from-green-600 to-teal-600" },
    { name: "Tailwind", level: 95, color: "from-cyan-500 to-blue-600" },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="relative w-11/12 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              About Me
            </span>
            <div className="w-12 h-1 bg-gradient-to-r from-secondary to-primary rounded-full" />
          </motion.div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-8">
            Crafting <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Digital Excellence
            </span>
          </h1>
          
          <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
            I transform ideas into exceptional digital experiences through innovative solutions 
            and cutting-edge technologies.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Introduction & Principles */}
          <div className="space-y-12">
            {/* Introduction Card - UPDATED WITH PERSONAL STORY */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative"
            >
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-200/50 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-start gap-6 mb-8">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
                      <span className="text-3xl text-white">👨‍💻</span>
                    </div>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute -inset-2 border-2 border-dashed border-primary/30 rounded-3xl"
                    />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{PROFILE.name}</h2>
                    <p className="text-lg text-primary font-medium">{PROFILE.title}</p>
                    <p className="text-gray-600 mt-3">{PROFILE.location}</p>
                  </div>
                </div>

                {/* UPDATED: Personal Programming Journey */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <span className="text-2xl">🎓</span>
                      My Programming Journey
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      My journey into programming began in 2003 when I enrolled in Computer Science at the University of Pune. 
                      What started as curiosity about how websites work quickly transformed into a deep passion for building 
                      digital solutions. My first project was a simple college management system, and from that moment, I was 
                      completely hooked on the power of code to solve real-world problems.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <span className="text-2xl">💼</span>
                      What I Love to Build
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      I particularly enjoy working on full-stack web applications that solve real-world problems and create 
                      meaningful impact. Healthcare platforms like <strong>CareBook</strong> (doctor appointment booking systems), 
                      community-driven applications like <strong>CleanConnect</strong> (issue reporting portals), and e-commerce 
                      solutions like <strong>GreenNest</strong> are the types of projects that truly excite me. I love the challenge 
                      of building end-to-end solutions that combine elegant frontend design with robust backend architecture.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <span className="text-2xl">🌟</span>
                      Beyond Coding
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                      My MBA in Marketing from the University of Dhaka gives me a unique perspective on user-centric design 
                      and business strategy, which I apply to every project. When I&apos;m not coding, I&apos;m constantly learning 
                      through tech blogs, online courses, and contributing to open-source projects. I&apos;m passionate about staying 
                      current with emerging technologies like AI integration, serverless architectures, and modern DevOps practices. 
                      In my downtime, I enjoy reading tech documentaries, exploring new frameworks, and occasionally unwinding with 
                      strategy games that challenge my problem-solving skills in different ways.
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-200/50">
                    <p className="text-gray-700 leading-relaxed italic">
                      &quot;I believe that great software isn&apos;t just about writing code—it&apos;s about understanding people, 
                      solving real problems, and creating lasting value. Every project is an opportunity to push boundaries and 
                      deliver excellence.&quot;
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-10 grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="text-center p-4 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200/50"
                    >
                      <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Development Principles */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-accent/20 to-primary/20 rounded-3xl blur opacity-0 hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-200/50">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center text-white text-2xl">
                    🎯
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Development Principles</h3>
                </div>

                <div className="grid gap-6">
                  {principles.map((principle, index) => (
                    <motion.div
                      key={principle.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index }}
                      className="group"
                    >
                      <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-gradient-to-r hover:from-gray-50 hover:to-white transition-all duration-300">
                        <div className="p-3 rounded-xl bg-gradient-to-br from-gray-50 to-white group-hover:shadow-md transition-shadow">
                          {principle.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 mb-2">{principle.title}</h4>
                          <p className="text-gray-600 text-sm">{principle.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Skills & Tech Stack */}
          <div className="space-y-12">
            {/* Tech Stack Visualization */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-3xl blur opacity-0 hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-200/50">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-bold text-gray-900">Technical Expertise</h3>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full text-sm font-medium">
                    <FaChartLine />
                    <span>Proficiency</span>
                  </div>
                </div>

                {/* Skill Bars */}
                <div className="space-y-6">
                  {techStack.map((tech, index) => (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-gray-900">{tech.name}</span>
                        <span className="text-sm font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                          {tech.level}%
                        </span>
                      </div>
                      <div className="w-full h-3 bg-gray-200/50 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${tech.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }}
                          className={`h-full rounded-full bg-gradient-to-r ${tech.color} relative`}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer" />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Legend */}
                <div className="mt-10 pt-8 border-t border-gray-200/50">
                  <div className="flex flex-wrap gap-4 justify-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary" />
                      <span className="text-sm text-gray-600">Expert (90-100%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-secondary to-accent" />
                      <span className="text-sm text-gray-600">Advanced (75-89%)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-gradient-to-r from-accent to-primary" />
                      <span className="text-sm text-gray-600">Proficient (60-74%)</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Why Choose Me */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="relative overflow-hidden rounded-3xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent" />
              <div className="relative p-8 text-white">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <FaUsers className="text-white" />
                  Why Work With Me?
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-lg">✅</span>
                    <span>End-to-end development expertise from concept to deployment</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-lg">⚡</span>
                    <span>Fast delivery without compromising on quality or attention to detail</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-lg">🎯</span>
                    <span>Clear communication and regular updates throughout the project</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-lg">🔄</span>
                    <span>Adaptable approach that evolves with your project needs</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                <span>Ready to Start Your Project?</span>
                <FaRocket className="group-hover:translate-x-1 transition-transform" />
              </a>
              <p className="text-gray-600 text-sm mt-4">
                Let&apos;s discuss how we can bring your vision to life
              </p>
            </motion.div>
          </div>
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-24"
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl text-primary/20 mb-4">&quot;</div>
            <p className="text-2xl text-gray-700 italic font-light mb-8">
              The most effective way to build great software is to combine technical excellence 
              with a deep understanding of the people who will use it.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
