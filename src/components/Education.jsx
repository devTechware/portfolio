"use client";

import { motion } from "framer-motion";
import { FaGraduationCap, FaUniversity, FaSchool, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const educationData = [
  {
    id: 1,
    degree: "Master of Business Administration (Marketing)",
    institution: "University of Dhaka",
    period: "2010 – 2012",
    description: "Focusing on strategic brand management and integrated marketing communication, with deep specialization in digital marketing analytics, consumer behavior analysis, and advanced market research methodologies.",
    icon: <FaGraduationCap className="text-white text-xl" />,
    color: "from-primary to-secondary",
    type: "Master's Degree",
    location: "Dhaka, Bangladesh"
  },
  {
    id: 2,
    degree: "Bachelor of Science (Computer Science)",
    institution: "University of Pune",
    period: "2003 – 2006",
    description: "Focusing on core competencies in software engineering, web development, data structures, and modern JavaScript frameworks, underpinned by robust problem-solving skills.",
    icon: <FaUniversity className="text-white text-xl" />,
    color: "from-secondary to-accent",
    type: "Bachelor's Degree",
    location: "Pune, India"
  },
  {
    id: 3,
    degree: "Higher Secondary Certificate (HSC)",
    institution: "University Laboratory College",
    period: "2002",
    description: "Completed higher secondary education with focus on science stream, laying foundation for advanced technical studies.",
    icon: <FaSchool className="text-white text-xl" />,
    color: "from-accent to-primary",
    type: "Higher Secondary",
    location: "Dhaka, Bangladesh"
  },
  {
    id: 4,
    degree: "Secondary School Certificate (SSC)",
    institution: "St. Gregory's High School & College",
    period: "2000",
    description: "Completed secondary education with distinction, developing strong analytical and problem-solving abilities.",
    icon: <FaSchool className="text-white text-xl" />,
    color: "from-blue-500 to-purple-500",
    type: "Secondary",
    location: "Dhaka, Bangladesh"
  }
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="relative w-11/12 mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Academic Journey
            </span>
            <span className="w-8 h-1 bg-gradient-to-r from-secondary to-primary rounded-full" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Education & <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Qualifications
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            My academic background that shaped my analytical and problem-solving skills
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent rounded-full" />
          
          {/* Education Cards */}
          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline dot */}
                <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 z-10">
                  <div className={`relative w-8 h-8 rounded-full bg-gradient-to-r ${edu.color} flex items-center justify-center shadow-lg`}>
                    {edu.icon}
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                      className="absolute inset-0 rounded-full border-2 border-white/50"
                    />
                  </div>
                </div>

                {/* Year badge */}
                <div className={`md:absolute ${index % 2 === 0 ? 'md:right-[55%]' : 'md:left-[55%]'} md:top-0 mb-4 md:mb-0`}>
                  <div className="px-4 py-2 bg-gradient-to-r from-gray-100 to-white rounded-full shadow-sm border border-gray-200">
                    <span className="text-sm font-semibold text-gray-700">{edu.period}</span>
                  </div>
                </div>

                {/* Education Card */}
                <div className={`ml-12 md:ml-0 md:w-[45%] ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="group relative"
                  >
                    {/* Glow effect */}
                    <div className={`absolute -inset-1 bg-gradient-to-r ${edu.color} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                    
                    {/* Card */}
                    <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300 overflow-hidden">
                      {/* Corner accent */}
                      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${edu.color} rounded-bl-3xl opacity-5`} />
                      
                      {/* Degree type badge */}
                      <div className={`inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${edu.color} rounded-full mb-6`}>
                        <span className="text-sm font-semibold text-white">{edu.type}</span>
                      </div>

                      {/* Degree title */}
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:bg-clip-text transition-all duration-300">
                        {edu.degree}
                      </h3>

                      {/* Institution and location */}
                      <div className="flex flex-wrap items-center gap-4 mb-6">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
                            <FaUniversity className="text-primary" />
                          </div>
                          <span className="font-medium text-gray-800">{edu.institution}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
                            <FaMapMarkerAlt className="text-secondary" />
                          </div>
                          <span className="text-gray-600">{edu.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {edu.description}
                      </p>

                      {/* Skills gained */}
                      <div className="pt-6 border-t border-gray-200/50">
                        <h4 className="text-sm font-semibold text-gray-700 mb-3">Key Focus Areas</h4>
                        <div className="flex flex-wrap gap-2">
                          {getFocusAreas(edu.type).map((area, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1.5 bg-gradient-to-r from-gray-50 to-white text-gray-700 rounded-full text-sm border border-gray-200/50"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievement summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 rounded-2xl p-8 border border-gray-200/50">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                  15+ Years
                </div>
                <div className="text-gray-600">Academic Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent mb-2">
                  4 Degrees
                </div>
                <div className="text-gray-600">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent mb-2">
                  2 Countries
                </div>
                <div className="text-gray-600">International Exposure</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Helper function for focus areas
function getFocusAreas(type) {
  switch(type) {
    case "Master's Degree":
      return ["Strategic Marketing", "Consumer Analysis", "Market Research", "Brand Management"];
    case "Bachelor's Degree":
      return ["Software Engineering", "Web Development", "Data Structures", "Problem Solving"];
    case "Higher Secondary":
      return ["Mathematics", "Physics", "Chemistry", "Computer Science"];
    case "Secondary":
      return ["Science", "Mathematics", "English", "Computer Studies"];
    default:
      return ["Academic Excellence", "Critical Thinking", "Research Skills"];
  }
}