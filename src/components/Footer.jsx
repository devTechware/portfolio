"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PROFILE } from "@/data/profile";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
  FaArrowUp,
  FaCode,
  FaReact,
} from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  const techStack = [
    { icon: <FaReact className="text-blue-400" />, label: "React" },
    { icon: <SiNextdotjs />, label: "Next.js" },
    {
      icon: <SiTailwindcss className="text-cyan-500" />,
      label: "Tailwind CSS",
    },
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      label: "GitHub",
      href: PROFILE.socials.github,
      color: "hover:bg-gray-900 hover:text-white",
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      href: PROFILE.socials.linkedin,
      color: "hover:bg-blue-700 hover:text-white",
    },
    {
      icon: <FaEnvelope />,
      label: "Email",
      href: `mailto:${PROFILE.email}`,
      color: "hover:bg-red-600 hover:text-white",
    },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 pt-16 pb-8 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="relative w-11/12 mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white text-xl font-bold">RK</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{PROFILE.name}</h3>
                <p className="text-sm text-gray-400">{PROFILE.title}</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Building exceptional digital experiences with modern web
              technologies. Passionate about clean code, innovative solutions,
              and user-centric design.
            </p>

            {/* Tech Stack */}
            <div>
              <h4 className="text-sm font-semibold text-gray-300 mb-3">
                Built With
              </h4>
              <div className="flex gap-3">
                {techStack.map((tech, index) => (
                  <motion.div
                    key={tech.label}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-2 px-3 py-2 bg-gray-800/50 rounded-lg backdrop-blur-sm"
                  >
                    {tech.icon}
                    <span className="text-xs">{tech.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-300 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-bold text-white mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primary mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-white hover:text-primary transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primary mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="text-white hover:text-primary transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primary mt-1" />
                <div>
                  <p className="text-sm text-gray-400">Location</p>
                  <p className="text-white">{PROFILE.location}</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Social & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-bold text-white mb-6">Connect</h4>
            <p className="text-gray-400 text-sm mb-6">
              Follow me on social media for updates and insights.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mb-8">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-lg ${social.color} transition-all duration-300`}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>

            {/* Back to Top */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm rounded-xl border border-gray-800 hover:border-primary/50 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <FaArrowUp />
              <span>Back to Top</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <p className="text-gray-500 text-sm">
              © {currentYear} {PROFILE.name}. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs mt-1">
              Crafted with{" "}
              <FaHeart className="inline text-red-500 animate-pulse" /> in{" "}
              {PROFILE.location}
            </p>
          </motion.div>

          {/* Credits */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-6 text-sm"
          >
            <a
              href={PROFILE.socials.github}
              target="_blank"
              className="text-gray-500 hover:text-white transition-colors flex items-center gap-2"
            >
              <FaCode />
              View Source
            </a>
            <div className="hidden md:block w-px h-4 bg-gray-700" />
            <a
              href="/privacy"
              className="text-gray-500 hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <div className="hidden md:block w-px h-4 bg-gray-700" />
            <a
              href="/terms"
              className="text-gray-500 hover:text-white transition-colors"
            >
              Terms of Service
            </a>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-24 right-10 w-6 h-6 rounded-full border border-primary/30"
        />
        <motion.div
          animate={{
            y: [0, 10, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-24 left-10 w-4 h-4 rounded-full border border-secondary/30"
        />
      </div>

      {/* Glowing orb */}
      <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
    </footer>
  );
}
