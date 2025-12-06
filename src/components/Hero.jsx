// Hero.jsx
"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { PROFILE } from "@/data/profile";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-linear-to-br from-indigo-50 via-white to-purple-50">
      {/* Background elements */}
      <div className="absolute inset-0 bg-linear-to-r from-primary/5 to-secondary/5"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-11/12 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center py-20">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl text-gray-600 mb-8 max-w-2xl"
          >
            {PROFILE.title}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <a
              href={PROFILE.resume}
              download
              className="btn-primary px-8 py-3.5 text-lg font-semibold rounded-xl flex items-center gap-2"
            >
              📄 Download Resume
            </a>
            <Link
              href="#projects"
              className="btn-outline px-8 py-3.5 text-lg font-semibold rounded-xl"
            >
              🚀 View Projects
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start"
          >
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
            >
              <span className="p-2 bg-primary/10 rounded-lg">📧</span>
              {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors"
            >
              <span className="p-2 bg-primary/10 rounded-lg">📱</span>
              {PROFILE.phone}
            </a>
          </motion.div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative">
            {/* Decorative rings */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-3xl transform rotate-6"></div>
              <div className="absolute inset-0 border-4 border-secondary/20 rounded-3xl transform -rotate-6"></div>
            </div>
            
            {/* Profile Image Container */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={PROFILE.photo}
                width={500}
                height={500}
                alt="Profile Photo"
                className="w-full h-auto object-cover"
                priority
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-4 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full shadow-lg"
            >
              🚀 Available
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}