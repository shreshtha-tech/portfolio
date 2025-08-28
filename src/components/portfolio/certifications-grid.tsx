"use client"

import { motion } from "motion/react"
import { ExternalLink, CheckCircle, Award, Shield, FileCheck, Star, Zap, Trophy, Cpu } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Certification {
  id: string
  name: string
  issuer: string
  verified: boolean
  certificateUrl?: string
  icon: React.ComponentType<any>
  gradient: string
  bgColor: string
}

const certifications: Certification[] = [
  {
    id: "1",
    name: "AWS Cloud Technical Essentials",
    issuer: "AWS",
    verified: true,
    certificateUrl: "#",
    icon: Shield,
    gradient: "from-orange-400 via-red-500 to-pink-600",
    bgColor: "bg-gradient-to-br from-orange-500/10 to-red-500/10"
  },
  {
    id: "2", 
    name: "HTML, CSS, JavaScript Bootcamp",
    issuer: "Coursera",
    verified: true,
    certificateUrl: "#",
    icon: FileCheck,
    gradient: "from-blue-400 via-purple-500 to-indigo-600",
    bgColor: "bg-gradient-to-br from-blue-500/10 to-purple-500/10"
  },
  {
    id: "3",
    name: "Programming in Python",
    issuer: "Infosys",
    verified: true,
    certificateUrl: "#",
    icon: Trophy,
    gradient: "from-green-400 via-emerald-500 to-teal-600",
    bgColor: "bg-gradient-to-br from-green-500/10 to-emerald-500/10"
  },
  {
    id: "4",
    name: "TCS iON Career Edge",
    issuer: "TCS",
    verified: true,
    certificateUrl: "#",
    icon: Star,
    gradient: "from-purple-400 via-violet-500 to-pink-600",
    bgColor: "bg-gradient-to-br from-purple-500/10 to-pink-500/10"
  },
  {
    id: "5",
    name: "AWS Cloud Practitioner Essentials",
    issuer: "AWS",
    verified: true,
    certificateUrl: "#",
    icon: Cpu,
    gradient: "from-amber-400 via-orange-500 to-red-600",
    bgColor: "bg-gradient-to-br from-amber-500/10 to-orange-500/10"
  },
  {
    id: "6",
    name: "Complete Web Development Course",
    issuer: "Udemy",
    verified: true,
    certificateUrl: "#",
    icon: Zap,
    gradient: "from-cyan-400 via-blue-500 to-purple-600",
    bgColor: "bg-gradient-to-br from-cyan-500/10 to-blue-500/10"
  }
]

const CertificationCard = ({ certification, index }: { certification: Certification; index: number }) => {
  const IconComponent = certification.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden"
    >
      {/* Main Card with Colorful Background */}
      <motion.div
        className={`relative ${certification.bgColor} backdrop-blur-sm rounded-2xl p-6 border border-white/10 transition-all duration-500 hover:scale-[1.02] hover:border-white/20 cursor-pointer`}
        whileHover={{ 
          rotateY: 5,
          rotateX: 5,
          transition: { duration: 0.3 }
        }}
      >
        {/* Animated Background Gradient */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${certification.gradient} opacity-20 rounded-2xl`}
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{ backgroundSize: "200% 200%" }}
        />
        
        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-1 h-1 bg-gradient-to-r ${certification.gradient} rounded-full`}
              style={{
                left: `${20 + (i * 15)}%`,
                top: `${30 + (i % 3) * 20}%`
              }}
              animate={{
                y: [-10, 10, -10],
                opacity: [0.3, 0.8, 0.3],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: 3 + (i * 0.5),
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2
              }}
            />
          ))}
        </div>
        
        {/* Content */}
        <div className="relative z-10">
          {/* Header with Glowing Icon */}
          <div className="flex items-start justify-between mb-6">
            <motion.div 
              className={`p-4 rounded-2xl bg-gradient-to-br ${certification.gradient} text-white shadow-lg relative`}
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3 }}
            >
              <IconComponent className="w-7 h-7" />
              
              {/* Glow effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${certification.gradient} rounded-2xl blur-lg opacity-50 -z-10`}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.7, 0.3]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
            
            {certification.verified && (
              <motion.div 
                className="flex items-center gap-2 px-3 py-1.5 bg-green-500/20 rounded-full border border-green-400/30"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="text-xs font-medium text-green-300">Verified</span>
              </motion.div>
            )}
          </div>

          {/* Certification Details */}
          <div className="space-y-3 mb-6">
            <motion.h3 
              className="font-display font-bold text-white text-xl leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
            >
              {certification.name}
            </motion.h3>
            <motion.p 
              className={`text-sm font-semibold bg-gradient-to-r ${certification.gradient} bg-clip-text text-transparent`}
            >
              {certification.issuer}
            </motion.p>
          </div>

          {/* Action Button */}
          {certification.certificateUrl && (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                size="sm"
                className={`w-full group/btn bg-gradient-to-r ${certification.gradient} text-white border-0 hover:shadow-lg hover:shadow-current/25 transition-all duration-300`}
                onClick={() => window.open(certification.certificateUrl, '_blank')}
              >
                <span className="font-semibold">View Certificate</span>
                <motion.div
                  whileHover={{ x: 2, y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <ExternalLink className="w-4 h-4 ml-2" />
                </motion.div>
              </Button>
            </motion.div>
          )}
        </div>

        {/* Hover Shine Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.8 }}
        />
        
        {/* Outer Glow */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${certification.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-2xl -z-10 transition-opacity duration-500`}
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  )
}

export default function CertificationsGrid() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="font-display font-bold text-4xl lg:text-5xl text-white mb-6"
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
            }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <span className="bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent" 
                  style={{ backgroundSize: "200% 100%" }}>
              Certifications & Achievements
            </span>
          </motion.h2>
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mb-6"
            initial={{ width: 0 }}
            whileInView={{ width: "128px" }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          />
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Professional certifications validating expertise in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-semibold">
              cloud computing, web development, and programming technologies
            </span>
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((certification, index) => (
            <CertificationCard
              key={certification.id}
              certification={certification}
              index={index}
            />
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            className="p-6 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-2xl border border-purple-500/20 backdrop-blur-sm"
            whileHover={{ scale: 1.02 }}
          >
            <p className="text-slate-300 text-base mb-2">
              Continuously expanding skillset through professional development
            </p>
            <p className="text-sm text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-medium">
              More certifications coming soon!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}