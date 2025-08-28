"use client"

import { motion } from "motion/react"
import { MapPin, Phone, Mail, Code, Brain, Trophy, Award, Calendar, User } from "lucide-react"
import { useEffect, useState } from "react"

const AnimatedCounter = ({ target, duration = 2000 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime = Date.now()
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      
      setCount(Math.floor(target * easeOutQuart))
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }
    
    const timer = setTimeout(() => {
      animate()
    }, 300) // Delay to sync with section entrance

    return () => clearTimeout(timer)
  }, [target, duration])

  return <span>{count}</span>
}

export default function ProfileAboutSection() {
  return (
    <section className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 bg-[radial-gradient(circle_at_30%_50%,theme(colors.blue.500/0.1),transparent_50%)]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start max-w-7xl mx-auto">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative group">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Lanyard Effect */}
              <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 z-20">
                {/* Lanyard Cord */}
                <motion.div
                  className="w-1 h-16 bg-gradient-to-b from-slate-400 to-slate-600 rounded-full relative"
                  animate={{
                    rotate: [-2, 2, -2],
                    x: [-3, 3, -3]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {/* Lanyard Clip */}
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                    <div className="w-3 h-4 bg-slate-500 rounded-t-full border-2 border-slate-400 shadow-sm" />
                    <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-slate-700 rounded-full" />
                  </div>
                  
                  {/* ID Badge */}
                  <motion.div
                    className="absolute -bottom-1 left-1/2 transform -translate-x-1/2"
                    animate={{
                      rotate: [-3, 3, -3],
                      y: [-2, 2, -2]
                    }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.5
                    }}
                  >
                    <div className="w-8 h-12 bg-gradient-to-b from-slate-200 to-slate-300 rounded-md border border-slate-400 shadow-lg relative overflow-hidden">
                      {/* Badge Content */}
                      <div className="absolute inset-0 p-1">
                        <div className="w-full h-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-sm mb-1" />
                        <div className="w-full h-1 bg-slate-400 rounded-full mb-1" />
                        <div className="w-3/4 h-1 bg-slate-400 rounded-full mb-1" />
                        <div className="w-1/2 h-1 bg-slate-400 rounded-full" />
                      </div>
                      
                      {/* Badge Shine Effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12"
                        animate={{
                          x: [-40, 40]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          repeatDelay: 3,
                          ease: "easeInOut"
                        }}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Image Container */}
              <div className="relative bg-slate-800 rounded-2xl p-8 border border-slate-700 overflow-hidden">
                <div className="aspect-[4/5] bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
                  {/* Placeholder Image Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
                  
                  {/* User Icon */}
                  <User className="w-24 h-24 text-slate-400 relative z-10" />
                  
                  {/* Animated Grid Overlay */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="grid grid-cols-8 h-full">
                      {Array.from({ length: 32 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="border-r border-b border-slate-600/30"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0, 0.5, 0] }}
                          transition={{
                            duration: 2,
                            delay: i * 0.1,
                            repeat: Infinity,
                            repeatDelay: 3
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Corner Accent */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-blue-500 rounded-full opacity-60" />
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-purple-500 rounded-full opacity-60" />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* About Me Heading */}
            <div className="space-y-4">
              <motion.h2 
                className="text-4xl lg:text-5xl font-display font-bold text-slate-50 relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
              >
                About Me
                <motion.div
                  className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100px" }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  viewport={{ once: true }}
                />
              </motion.h2>
            </div>

            {/* Profile Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-lg text-slate-300 leading-relaxed">
                Passionate full-stack developer with a strong foundation in machine learning and artificial intelligence. 
                Currently pursuing Computer Science Engineering at Pranveer Singh Institute of Technology, 
                combining academic excellence with hands-on project experience.
              </p>
              <p className="text-slate-400 leading-relaxed">
                I thrive on solving complex problems through innovative technology solutions, with expertise spanning 
                web development, data science, and emerging technologies. My goal is to create impactful applications 
                that bridge the gap between cutting-edge research and real-world applications.
              </p>
            </motion.div>

            {/* Key Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-xl font-display font-semibold text-slate-50">Key Highlights</h3>
              <div className="grid gap-4">
                {[
                  { icon: Code, text: "Full-stack Development Expertise", color: "text-blue-400" },
                  { icon: Brain, text: "Machine Learning & AI Focus", color: "text-purple-400" },
                  { icon: Trophy, text: "Active Hackathon Participation", color: "text-amber-400" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 8, transition: { duration: 0.2 } }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 cursor-pointer group"
                  >
                    <div className={`${item.color} group-hover:scale-110 transition-transform duration-300`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <span className="text-slate-300 font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-6 pt-8"
            >
              {[
                { value: 15, label: "Projects Completed", icon: Code },
                { value: 8, label: "Certifications Earned", icon: Award },
                { value: 2, label: "Years Experience", icon: Calendar }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="text-center p-6 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-700/50 transition-all duration-300"
                >
                  <div className="flex justify-center mb-3">
                    <stat.icon className="w-8 h-8 text-blue-400" />
                  </div>
                  <div className="text-3xl font-display font-bold text-slate-50 mb-2">
                    <AnimatedCounter target={stat.value} />
                    {stat.label === "Years Experience" && "+"}
                  </div>
                  <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="pt-8 space-y-6"
            >
              <h3 className="text-xl font-display font-semibold text-slate-50">Contact Information</h3>
              <div className="grid gap-4">
                {[
                  { icon: MapPin, text: "Kanpur, Uttar Pradesh, India", color: "text-emerald-400" },
                  { icon: Phone, text: "+91-9118600339", color: "text-blue-400" },
                  { icon: Mail, text: "sg26.tech@gmail.com", color: "text-purple-400" }
                ].map((contact, index) => (
                  <motion.a
                    key={index}
                    href={contact.icon === Mail ? `mailto:${contact.text}` : contact.icon === Phone ? `tel:${contact.text}` : "#"}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 8, transition: { duration: 0.2 } }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/30 hover:bg-slate-700/50 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300 group cursor-pointer"
                  >
                    <div className={`${contact.color} group-hover:scale-110 transition-transform duration-300`}>
                      <contact.icon className="w-5 h-5" />
                    </div>
                    <span className="text-slate-300 group-hover:text-slate-200 transition-colors duration-300">
                      {contact.text}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}