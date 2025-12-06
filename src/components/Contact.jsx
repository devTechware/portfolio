"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { PROFILE } from "@/data/profile";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaCheckCircle,
  FaSpinner,
  FaCalendarAlt,
} from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    submitting: false,
    error: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ submitted: false, submitting: true, error: null });

    // Simulate API call (replace with actual API call)
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // For demo - success
    setFormStatus({ submitted: true, submitting: false, error: null });
    setFormData({ name: "", email: "", message: "" });
    
    // Reset success message after 5 seconds
    setTimeout(() => {
      setFormStatus(prev => ({ ...prev, submitted: false }));
    }, 5000);
  };

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-xl" />,
      label: "Email",
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      color: "from-blue-500 to-cyan-500",
      copyable: true
    },
    {
      icon: <FaPhoneAlt className="text-xl" />,
      label: "Phone",
      value: PROFILE.phone,
      href: `tel:${PROFILE.phone}`,
      color: "from-green-500 to-emerald-500",
      copyable: true
    },
    {
      icon: <FaWhatsapp className="text-xl" />,
      label: "WhatsApp",
      value: "Chat Now",
      href: `https://wa.me/${PROFILE.whatsapp}`,
      color: "from-green-600 to-teal-600",
      copyable: false
    },
    {
      icon: <FaMapMarkerAlt className="text-xl" />,
      label: "Location",
      value: PROFILE.location,
      href: "#",
      color: "from-purple-500 to-pink-500",
      copyable: true
    }
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      label: "GitHub",
      href: PROFILE.socials.github,
      color: "hover:bg-gray-900 hover:text-white",
      bgColor: "bg-gray-800"
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      href: PROFILE.socials.linkedin,
      color: "hover:bg-blue-700 hover:text-white",
      bgColor: "bg-blue-600"
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary/10 to-transparent" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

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
              Get In Touch
            </span>
            <span className="w-8 h-1 bg-gradient-to-r from-secondary to-primary rounded-full" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Let&apos;s <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Work Together
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Have a project idea or need a developer? Reach out and let&apos;s create something amazing!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Intro Card */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-200/50">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                👋 Hello, I&apos;m {PROFILE.name.split(' ')[0]}
              </h3>
              <p className="text-gray-600 mb-6">
                I&apos;m a passionate {PROFILE.title} based in {PROFILE.location}. 
                I specialize in building modern web applications with cutting-edge technologies.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-gray-700">Available for new projects</span>
              </div>
            </div>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className={`absolute -inset-1 bg-gradient-to-r ${item.color} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />
                  
                  <div className="relative bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} text-white`}>
                          {item.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-1">{item.label}</h4>
                          {item.href !== "#" ? (
                            <a
                              href={item.href}
                              target={item.label === "WhatsApp" || item.label === "Email" ? "_blank" : undefined}
                              rel="noopener noreferrer"
                              className="text-gray-600 group-hover:text-primary transition-colors block"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-gray-600">{item.value}</p>
                          )}
                        </div>
                      </div>
                      {item.copyable && (
                        <button
                          onClick={() => copyToClipboard(item.value)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-sm text-gray-400 hover:text-primary"
                          title="Copy to clipboard"
                        >
                          Copy
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social Links & Quick Actions */}
            <div className="space-y-6">
              {/* Social Links */}
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-6 border border-gray-200/50">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Connect With Me</h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 px-5 py-3 ${social.bgColor} text-white rounded-xl shadow-sm hover:shadow-md transition-all`}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="text-lg">{social.icon}</span>
                      <span className="font-medium">{social.label}</span>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={PROFILE.resume}
                  download
                  className="flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transition-shadow"
                >
                  📄 Download Resume
                </a>
                <a
                  href="#projects"
                  className="flex items-center justify-center gap-3 px-6 py-4 bg-white text-gray-800 rounded-xl font-semibold hover:bg-gray-50 transition-colors border border-gray-300"
                >
                  🚀 View Projects
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur opacity-0 hover:opacity-100 transition-opacity duration-500" />
            
            <form
              onSubmit={handleSubmit}
              className="relative bg-white rounded-2xl p-8 shadow-xl border border-gray-200/50"
            >
              {/* Form header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 rounded-xl bg-gradient-to-r from-primary to-secondary">
                  <FaPaperPlane className="text-white text-xl" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Send Me a Message</h3>
                  <p className="text-gray-600">I typically respond within a few hours</p>
                </div>
              </div>

              {/* Success Message */}
              {formStatus.submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-600 text-xl" />
                    <div>
                      <p className="font-medium text-green-800">Message sent successfully!</p>
                      <p className="text-green-700 text-sm">I&apos;ll get back to you as soon as possible.</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Name Field */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all disabled:opacity-50"
                    placeholder="Enter your name"
                    disabled={formStatus.submitting}
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all disabled:opacity-50"
                    placeholder="Enter your email"
                    disabled={formStatus.submitting}
                  />
                </div>
              </div>

              {/* Message Field */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message *
                </label>
                <div className="relative">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none resize-none transition-all disabled:opacity-50"
                    placeholder="Tell me about your project, timeline, and budget..."
                    disabled={formStatus.submitting}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={formStatus.submitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {formStatus.submitting ? (
                  <>
                    <FaSpinner className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message 🚀
                  </>
                )}
              </motion.button>

              {/* Privacy Note */}
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-500">
                  Your information is secure and will never be shared
                </p>
              </div>
            </form>

            {/* Schedule Call Option */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6 border border-gray-200/50"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-white">
                  <FaCalendarAlt className="text-primary text-xl" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 mb-1">Prefer a video call?</h4>
                  <p className="text-gray-600 text-sm">Schedule a 30-minute consultation to discuss your project in detail</p>
                </div>
                <a
                  href={`https://calendly.com/${PROFILE.email.split('@')[0]}/30min`}
                  target="_blank"
                  className="px-4 py-2 bg-white text-gray-800 rounded-lg font-medium hover:bg-gray-50 transition-colors border border-gray-300"
                >
                  Schedule
                </a>
              </div>
            </motion.div>

            {/* Floating decoration */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-lg"
            >
              <span className="text-white text-lg">💌</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-primary via-secondary to-accent">
            <div className="bg-white rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Ready to Start Your Project?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Whether you need a full-stack application, a website redesign, or technical consultation, 
                I&apos;m here to help bring your vision to life.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold hover:shadow-lg transition-shadow"
                >
                  Email Me Directly
                </a>
                <a
                  href={`https://wa.me/${PROFILE.whatsapp}`}
                  target="_blank"
                  className="px-8 py-3 bg-white text-gray-800 rounded-xl font-semibold hover:bg-gray-50 transition-colors border border-gray-300"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}