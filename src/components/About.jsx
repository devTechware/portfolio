// "use client";

// import { motion } from "framer-motion";

// export default function About() {
//   return (
//     <section id="about" className="py-32 bg-white">
//       <div className="w-11/12 mx-auto max-w-4xl">
//         {/* Section Header */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           className="text-center mb-20"
//         >
//           <div className="inline-block px-4 py-2 border border-gray-200 rounded-full mb-6">
//             <span className="text-sm text-gray-600">About</span>
//           </div>
//           <h1 className="text-5xl md:text-6xl font-light text-gray-900 leading-tight mb-8">
//             Digital Craftsman
//             <br />
//             <span className="font-normal text-primary">
//               Creating with Purpose
//             </span>
//           </h1>
//         </motion.div>

//         {/* Content */}
//         <div className="space-y-16">
//           {/* Main Paragraph */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.2 }}
//             className="text-center"
//           >
//             <p className="text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
//               I build digital experiences that blend elegant design with robust
//               engineering. Through thoughtful code and user-centric solutions, I
//               create products that are both beautiful and functional.
//             </p>
//           </motion.div>

//           {/* Two Columns */}
//           <div className="grid md:grid-cols-2 gap-8">
//             {/* Left - Approach */}
//             <motion.div
//               initial={{ opacity: 0, x: -30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: 0.3 }}
//               className="group relative"
//             >
//               {/* Decorative background */}
//               <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-primary/5 to-secondary/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
//               <div className="absolute -inset-1 bg-linear-to-r from-primary/20 to-secondary/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

//               {/* Content */}
//               <div className="relative bg-white/80 backdrop-blur-sm border border-white/40 rounded-2xl p-8 shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
//                 {/* Decorative icon */}
//                 <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-linear-to-br from-primary to-secondary flex items-center justify-center shadow-lg">
//                   <span className="text-2xl text-white">✨</span>
//                 </div>

//                 <h3 className="text-2xl font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent mb-6">
//                   My Approach
//                 </h3>

//                 <div className="space-y-6">
//                   <div className="flex items-start gap-4 p-4 rounded-xl bg-linear-to-r from-primary/5 to-transparent hover:from-primary/10 transition-all duration-300">
//                     <div className="w-10 h-10 rounded-lg bg-linear-to-br from-primary to-secondary flex items-center justify-center shrink-0">
//                       <span className="text-white text-lg">1</span>
//                     </div>
//                     <div>
//                       <h4 className="font-semibold text-gray-900 mb-2">
//                         Problem-First Mindset
//                       </h4>
//                       <p className="text-gray-600 text-sm leading-relaxed">
//                         Every project begins with deep understanding of the core
//                         challenge before writing a single line of code.
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-4 p-4 rounded-xl bg-linear-to-r from-secondary/5 to-transparent hover:from-secondary/10 transition-all duration-300">
//                     <div className="w-10 h-10 rounded-lg bg-linear-to-br from-secondary to-accent flex items-center justify-center shrink-0">
//                       <span className="text-white text-lg">2</span>
//                     </div>
//                     <div>
//                       <h4 className="font-semibold text-gray-900 mb-2">
//                         Design with Purpose
//                       </h4>
//                       <p className="text-gray-600 text-sm leading-relaxed">
//                         Creating interfaces that are not just beautiful, but
//                         intuitive, accessible, and aligned with user needs.
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-start gap-4 p-4 rounded-xl bg-linear-to-r from-accent/5 to-transparent hover:from-accent/10 transition-all duration-300">
//                     <div className="w-10 h-10 rounded-lg bg-linear-to-br from-accent to-primary flex items-center justify-center shrink-0">
//                       <span className="text-white text-lg">3</span>
//                     </div>
//                     <div>
//                       <h4 className="font-semibold text-gray-900 mb-2">
//                         Code with Clarity
//                       </h4>
//                       <p className="text-gray-600 text-sm leading-relaxed">
//                         Writing clean, maintainable, and scalable code that
//                         stands the test of time and growth.
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Tech stack showcase */}
//                 <div className="mt-8 pt-6 border-t border-gray-200/50">
//                   <div className="flex items-center gap-3 mb-4">
//                     <div className="w-2 h-2 rounded-full bg-linear-to-r from-primary to-secondary animate-pulse" />
//                     <span className="text-sm font-medium text-gray-700">
//                       Currently Working With
//                     </span>
//                   </div>
//                   <div className="flex flex-wrap gap-2">
//                     {[
//                       "React",
//                       "Next.js",
//                       "TypeScript",
//                       "Node.js",
//                       "Tailwind",
//                       "MongoDB",
//                     ].map((tech, idx) => (
//                       <motion.span
//                         key={tech}
//                         initial={{ opacity: 0, scale: 0.8 }}
//                         whileInView={{ opacity: 1, scale: 1 }}
//                         viewport={{ once: true }}
//                         transition={{ delay: 0.1 * idx }}
//                         className="px-4 py-2 bg-linear-to-br from-gray-50 to-white text-gray-700 rounded-full text-sm font-medium border border-gray-200/50 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300"
//                       >
//                         {tech}
//                       </motion.span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             </motion.div>

//             {/* Right - Experience & Stats */}
//             <motion.div
//               initial={{ opacity: 0, x: 30 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.7, delay: 0.4 }}
//               className="group relative"
//             >
//               {/* Decorative background */}
//               <div className="absolute inset-0 bg-linear-to-br from-secondary/10 via-secondary/5 to-accent/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
//               <div className="absolute -inset-1 bg-linear-to-r from-secondary/20 to-accent/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

//               {/* Content */}
//               <div className="relative bg-white/80 backdrop-blur-sm border border-white/40 rounded-2xl p-8 shadow-lg shadow-secondary/5 hover:shadow-xl hover:shadow-secondary/10 transition-all duration-300">
//                 {/* Decorative icon */}
//                 <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-linear-to-br from-secondary to-accent flex items-center justify-center shadow-lg">
//                   <span className="text-2xl text-white">📊</span>
//                 </div>

//                 <h3 className="text-2xl font-bold bg-linear-to-r from-secondary to-accent bg-clip-text text-transparent mb-8">
//                   Experience & Metrics
//                 </h3>

//                 {/* Animated Stats */}
//                 <div className="space-y-8">
//                   {/* Years Experience */}
//                   <div className="space-y-4">
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 rounded-xl bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
//                           <span className="text-primary text-xl">🚀</span>
//                         </div>
//                         <div>
//                           <div className="text-3xl font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
//                             3+ Years
//                           </div>
//                           <div className="text-sm text-gray-600">
//                             Full Stack Experience
//                           </div>
//                         </div>
//                       </div>
//                       <div className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
//                         Expert
//                       </div>
//                     </div>
//                     <div className="w-full h-3 bg-linear-to-r from-gray-200/50 to-gray-200/30 rounded-full overflow-hidden">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         whileInView={{ width: "85%" }}
//                         viewport={{ once: true }}
//                         transition={{
//                           duration: 1.5,
//                           delay: 0.5,
//                           ease: "easeOut",
//                         }}
//                         className="h-full rounded-full bg-linear-to-r from-primary to-secondary relative"
//                       >
//                         <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
//                       </motion.div>
//                     </div>
//                   </div>

//                   {/* Projects Delivered */}
//                   <div className="space-y-4">
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 rounded-xl bg-linear-to-br from-secondary/20 to-secondary/10 flex items-center justify-center">
//                           <span className="text-secondary text-xl">🎯</span>
//                         </div>
//                         <div>
//                           <div className="text-3xl font-bold bg-linear-to-r from-secondary to-accent bg-clip-text text-transparent">
//                             25+ Projects
//                           </div>
//                           <div className="text-sm text-gray-600">
//                             Successfully Delivered
//                           </div>
//                         </div>
//                       </div>
//                       <div className="text-xs px-3 py-1 rounded-full bg-secondary/10 text-secondary font-medium">
//                         100% Success
//                       </div>
//                     </div>
//                     <div className="w-full h-3 bg-linear-to-r from-gray-200/50 to-gray-200/30 rounded-full overflow-hidden">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         whileInView={{ width: "92%" }}
//                         viewport={{ once: true }}
//                         transition={{
//                           duration: 1.5,
//                           delay: 0.7,
//                           ease: "easeOut",
//                         }}
//                         className="h-full rounded-full bg-linear-to-r from-secondary to-accent relative"
//                       >
//                         <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
//                       </motion.div>
//                     </div>
//                   </div>

//                   {/* Client Satisfaction */}
//                   <div className="space-y-4">
//                     <div className="flex items-center justify-between">
//                       <div className="flex items-center gap-3">
//                         <div className="w-10 h-10 rounded-xl bg-linear-to-br from-accent/20 to-accent/10 flex items-center justify-center">
//                           <span className="text-accent text-xl">😊</span>
//                         </div>
//                         <div>
//                           <div className="text-3xl font-bold bg-linear-to-r from-accent to-primary bg-clip-text text-transparent">
//                             100%
//                           </div>
//                           <div className="text-sm text-gray-600">
//                             Client Satisfaction
//                           </div>
//                         </div>
//                       </div>
//                       <div className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent font-medium">
//                         Top Rated
//                       </div>
//                     </div>
//                     <div className="w-full h-3 bg-linear-to-r from-gray-200/50 to-gray-200/30 rounded-full overflow-hidden">
//                       <motion.div
//                         initial={{ width: 0 }}
//                         whileInView={{ width: "100%" }}
//                         viewport={{ once: true }}
//                         transition={{
//                           duration: 1.5,
//                           delay: 0.9,
//                           ease: "easeOut",
//                         }}
//                         className="h-full rounded-full bg-linear-to-r from-accent to-primary relative"
//                       >
//                         <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
//                       </motion.div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* CTA with gradient */}
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: 1.1 }}
//                   className="mt-10 pt-8 border-t border-gray-200/50"
//                 >
//                   <a
//                     href="#contact"
//                     className="group w-full block text-center px-6 py-4 rounded-xl bg-linear-to-r from-primary via-secondary to-accent text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 relative overflow-hidden"
//                   >
//                     {/* Shimmer effect */}
//                     <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

//                     <div className="relative flex items-center justify-center gap-3">
//                       <span>Let&apos;s Build Something Amazing</span>
//                       <span className="group-hover:translate-x-2 transition-transform">
//                         🚀
//                       </span>
//                     </div>
//                   </a>
//                 </motion.div>
//               </div>
//             </motion.div>
//           </div>
//         </div>

//         {/* Bottom Decoration */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.8 }}
//           className="mt-24 flex justify-center"
//         >
//           <div className="w-24 h-px bg-gray-200" />
//         </motion.div>
//       </div>
//     </section>
//   );
// }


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
  FaLayerGroup,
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
    { value: "3+", label: "Years Experience", icon: "🚀" },
    { value: "25+", label: "Projects Completed", icon: "🎯" },
    { value: "100%", label: "Client Satisfaction", icon: "😊" },
    { value: "∞", label: "Passion for Learning", icon: "📚" },
  ];

  const techStack = [
    { name: "React", level: 95, color: "from-cyan-400 to-blue-500" },
    { name: "Next.js", level: 90, color: "from-gray-900 to-gray-700" },
    { name: "Node.js", level: 85, color: "from-green-500 to-emerald-600" },
    { name: "TypeScript", level: 80, color: "from-blue-600 to-indigo-600" },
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
            {/* Introduction Card */}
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

                <div className="space-y-6">
                  <p className="text-gray-700 leading-relaxed">
                    As a passionate full-stack developer, I specialize in building modern web applications 
                    that combine elegant design with robust engineering. My journey in tech has been driven 
                    by a constant desire to learn, innovate, and create meaningful digital experiences.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    I believe that great software isn&apos;t just about writing code—it&apos;s about understanding 
                    people, solving real problems, and creating value. Every project is an opportunity 
                    to push boundaries and deliver excellence.
                  </p>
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
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 border border-gray-200/50">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                  <FaLayerGroup className="text-primary" />
                  Development Philosophy
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  {principles.map((principle, index) => (
                    <motion.div
                      key={principle.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="group"
                    >
                      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200/50 hover:shadow-md hover:border-primary/30 transition-all duration-300">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-gradient-to-br from-gray-50 to-white">
                            {principle.icon}
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-2">{principle.title}</h4>
                            <p className="text-gray-600 text-sm">{principle.description}</p>
                          </div>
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