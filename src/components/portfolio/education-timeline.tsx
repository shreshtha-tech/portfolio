"use client"

import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { GraduationCap, Calendar, MapPin } from "lucide-react"

interface EducationItem {
  id: string
  institution: string
  degree: string
  period: string
  grade: string
  location: string
}

const educationData: EducationItem[] = [
  {
    id: "btech",
    institution: "Pranveer Singh Institute of Technology",
    degree: "B.Tech Computer Science - AI & ML",
    period: "Dec 2022 – July 2026",
    grade: "CGPA: 7.8",
    location: "Kanpur, Uttar Pradesh"
  },
  {
    id: "class12",
    institution: "Mercy Memorial School",
    degree: "ISC Class 12 (Science - PCM with CS)",
    period: "2021",
    grade: "84.4%",
    location: "Kanpur, Uttar Pradesh"
  },
  {
    id: "class10",
    institution: "Mercy Memorial School",
    degree: "ICSE Class 10",
    period: "2019",
    grade: "80%",
    location: "Kanpur, Uttar Pradesh"
  }
]

const TimelineItem = ({ item, index }: { item: EducationItem; index: number }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className="relative flex items-start group mb-8"
    >
      <div className="flex flex-col items-center mr-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
          className="relative w-4 h-4 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full border-2 border-background z-10"
        >
          <motion.div
            className="absolute inset-0 bg-emerald-500/30 rounded-full"
            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
          />
        </motion.div>
        
        {index < educationData.length - 1 && (
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: "60px" } : { height: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
            className="w-0.5 mt-2 bg-gradient-to-b from-emerald-500/50 to-transparent rounded-full"
          />
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: index * 0.2 + 0.1 }}
        className="flex-1 bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-xl p-5 hover:border-emerald-400/40 transition-all duration-300 relative overflow-hidden"
      >
        <div className="relative z-10">
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-sm font-medium rounded-full mb-3 border border-emerald-500/20"
            whileHover={{ scale: 1.05 }}
          >
            <Calendar className="w-3 h-3" />
            {item.period}
            {item.id === "btech" && (
              <span className="ml-2 px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-xs rounded-full">
                Current
              </span>
            )}
          </motion.div>

          <h3 className="text-lg font-bold text-slate-100 mb-2">
            {item.institution}
          </h3>

          <div className="flex items-start gap-2 mb-3">
            <GraduationCap className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
            <p className="text-slate-300 text-sm">{item.degree}</p>
          </div>

          <div className="flex items-center justify-between">
            <div className="px-3 py-1 bg-slate-700/40 rounded-lg border border-slate-600/50">
              <span className="text-sm font-medium text-slate-200">
                Grade: {item.grade}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-400" />
              <span className="text-xs text-slate-400">{item.location}</span>
            </div>
          </div>
        </div>

        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"
          initial={false}
        />
      </motion.div>
    </motion.div>
  )
}

export default function EducationTimeline() {
  const titleRef = useRef(null)
  const isTitleInView = useInView(titleRef, { once: true, margin: "0px 0px -100px 0px" })

  return (
    <section className="py-16 px-4 bg-slate-900 relative overflow-hidden">
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-slate-100 mb-4"
          >
            Education Timeline
          </motion.h2>
          <motion.div
            className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-green-500 mx-auto rounded-full"
            initial={{ width: 0 }}
            animate={isTitleInView ? { width: "96px" } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Academic journey in computer science and technology
          </p>
        </motion.div>

        <div className="relative">
          {educationData.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}