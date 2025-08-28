"use client"

import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { Code, Database, Wrench, Monitor } from "lucide-react"
import { useState } from "react"
import { StaggerContainer, AnimateInView } from "@/components/ui/page-transitions"

interface Skill {
  name: string
  level: "Beginner" | "Intermediate" | "Advanced" | "Expert"
  logo: string
}

interface SkillCategory {
  title: string
  icon: React.ReactNode
  skills: Skill[]
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: <Code className="w-5 h-5" />,
    skills: [
      { name: "Python", level: "Expert", logo: "🐍" },
      { name: "JavaScript", level: "Advanced", logo: "🟨" },
      { name: "TypeScript", level: "Advanced", logo: "🔷" },
      { name: "C++", level: "Advanced", logo: "⚙️" },
      { name: "Java", level: "Expert", logo: "☕" }
    ]
  },
  {
    title: "Web Technologies",
    icon: <Database className="w-5 h-5" />,
    skills: [
      { name: "React", level: "Advanced", logo: "⚛️" },
      { name: "Next.js", level: "Advanced", logo: "▲" },
      { name: "Node.js", level: "Intermediate", logo: "🟢" }
    ]
  },
  {
    title: "Tools & Platforms",
    icon: <Wrench className="w-5 h-5" />,
    skills: [
      { name: "Git & GitHub", level: "Expert", logo: "🐙" },
      { name: "VS Code", level: "Expert", logo: "💻" },
      { name: "Docker", level: "Intermediate", logo: "🐳" },
      { name: "MongoDB", level: "Advanced", logo: "🍃" },
      { name: "PostgreSQL", level: "Advanced", logo: "🐘" }
    ]
  },
  {
    title: "AI/ML & Data Science",
    icon: <Monitor className="w-5 h-5" />,
    skills: [
      { name: "TensorFlow", level: "Advanced", logo: "🧠" },
      { name: "PyTorch", level: "Intermediate", logo: "🔥" },
      { name: "Pandas", level: "Advanced", logo: "🐼" },
      { name: "NumPy", level: "Advanced", logo: "🔢" },
      { name: "Scikit-learn", level: "Advanced", logo: "📈" }
    ]
  }
]

const SkillPill = ({ skill, index }: { skill: Skill; index: number }) => {
  const [isHovered, setIsHovered] = useState(false)

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert": return "from-purple-500 to-pink-600"
      case "Advanced": return "from-cyan-500 to-blue-600" 
      case "Intermediate": return "from-yellow-500 to-orange-600"
      case "Beginner": return "from-green-500 to-emerald-600"
      default: return "from-gray-500 to-slate-600"
    }
  }

  const getLevelDots = (level: string) => {
    switch (level) {
      case "Expert": return 4
      case "Advanced": return 3
      case "Intermediate": return 2
      case "Beginner": return 1
      default: return 1
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.4,
        delay: index * 0.05,
        type: "spring",
        stiffness: 200
      }}
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative bg-slate-800/60 backdrop-blur-md hover:bg-slate-700/80 px-4 py-3 rounded-xl border border-slate-600/40 transition-all duration-300 hover:border-purple-400/40 cursor-pointer overflow-hidden"
        whileHover={{ 
          scale: 1.02,
          transition: { duration: 0.2 }
        }}
      >
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${getLevelColor(skill.level)} opacity-0 rounded-xl`}
          animate={{ 
            opacity: isHovered ? 0.1 : 0
          }}
          transition={{ duration: 0.3 }}
        />

        <div className="flex items-center justify-between gap-3 relative z-10">
          <div className="flex items-center gap-2">
            <motion.div
              className="text-lg"
              animate={{ 
                scale: isHovered ? 1.1 : 1
              }}
              transition={{ 
                duration: 0.3,
                type: "spring",
                stiffness: 300
              }}
            >
              {skill.logo}
            </motion.div>
            <div>
              <span className="text-slate-100 text-sm font-medium">{skill.name}</span>
              <div className="text-xs text-slate-400">{skill.level}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ 
                  scale: 1, 
                  opacity: i < getLevelDots(skill.level) ? 1 : 0.3 
                }}
                transition={{ 
                  delay: index * 0.05 + i * 0.1,
                  type: "spring", 
                  stiffness: 400
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i < getLevelDots(skill.level)
                    ? `bg-gradient-to-r ${getLevelColor(skill.level)}`
                    : "bg-slate-600/50"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const SkillCard = ({ category, index }: { category: SkillCategory; index: number }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <AnimateInView
      variant="scale"
      delay={index * 0.1}
      className="h-full"
    >
      <motion.div
        className="bg-slate-800/70 backdrop-blur-lg border border-slate-700/50 rounded-2xl p-5 hover:border-purple-400/40 transition-all duration-500 h-full relative overflow-hidden group"
        whileHover={{ 
          y: -6,
          transition: { duration: 0.3 }
        }}
        onHoverStart={() => setIsExpanded(true)}
        onHoverEnd={() => setIsExpanded(false)}
      >
        <div className="relative z-10">
          <motion.div 
            className="flex items-center gap-3 mb-5"
            animate={{ 
              scale: isExpanded ? 1.02 : 1
            }}
            transition={{ duration: 0.3 }}
          >
            <motion.div 
              className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 text-purple-400 relative backdrop-blur-sm border border-purple-500/20"
              whileHover={{ 
                scale: 1.1,
                transition: { duration: 0.3 }
              }}
            >
              {category.icon}
            </motion.div>
            <div>
              <motion.h3 
                className="text-lg font-bold text-slate-100 font-display"
                animate={{ 
                  color: isExpanded ? "#a855f7" : "#f1f5f9"
                }}
                transition={{ duration: 0.3 }}
              >
                {category.title}
              </motion.h3>
              <div className="text-sm text-slate-400">
                {category.skills.length} technologies
              </div>
            </div>
          </motion.div>
          
          <StaggerContainer
            staggerDelay={0.03}
            className="space-y-2"
          >
            {category.skills.map((skill, skillIndex) => (
              <SkillPill key={skill.name} skill={skill} index={skillIndex} />
            ))}
          </StaggerContainer>
        </div>

        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
          initial={false}
        />
      </motion.div>
    </AnimateInView>
  )
}

export default function SkillsShowcase() {
  return (
    <section className="bg-slate-900 py-16 relative overflow-hidden">
      <div className="container max-w-5xl mx-auto px-6 relative z-10">
        <AnimateInView
          variant="slideUp"
          className="text-center mb-12"
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-slate-100 font-display mb-4"
          >
            Technical Skills
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: "96px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          />
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Expertise in modern technologies for full-stack development and AI/ML
          </p>
        </AnimateInView>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}