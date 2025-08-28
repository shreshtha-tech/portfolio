"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { useState } from "react"

const projects = [
  {
    id: 1,
    title: "DataDrill",
    description: "High-performance web scraper built with Go-lang. Features concurrent scraping, rate limiting, and structured data export.",
    year: "2023",
    techStack: ["Go", "HTTP", "JSON", "REST API"],
    image: "/api/placeholder/600/400",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 2,
    title: "CogniMate",
    description: "AI chatbot interface with real-time conversation capabilities, context awareness, and responsive design.",
    year: "2024",
    techStack: ["React", "TypeScript", "Tailwind CSS", "AI API"],
    image: "/api/placeholder/600/400",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "NapTrap",
    description: "Developed a drowsiness detection system using computer vision to monitor eye-blink frequency and yawning patterns in real time. Implemented facial landmark detection with OpenCV and integrated a CNN model for accurate eye-state classification.",
    year: "2024",
    techStack: ["Python", "OpenCV", "Deep Learning", "CNN"],
    image: "/api/placeholder/600/400",
    liveUrl: "#",
    githubUrl: "#"
  }
]

const techStackColors = {
  "Go": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "HTTP": "bg-green-500/10 text-green-400 border-green-500/20",
  "JSON": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "REST API": "bg-teal-500/10 text-teal-400 border-teal-500/20",
  "React": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "TypeScript": "bg-blue-600/10 text-blue-400 border-blue-600/20",
  "Tailwind CSS": "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "AI API": "bg-orange-500/10 text-orange-400 border-orange-500/20",
  "Python": "bg-yellow-600/10 text-yellow-400 border-yellow-600/20",
  "OpenCV": "bg-green-600/10 text-green-400 border-green-600/20",
  "Deep Learning": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  "CNN": "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
}

export default function ProjectsShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  }

  const swipeConfidenceThreshold = 10000
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity
  }

  const paginate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prevIndex) => {
      const nextIndex = prevIndex + newDirection
      if (nextIndex >= projects.length) return 0
      if (nextIndex < 0) return projects.length - 1
      return nextIndex
    })
  }

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
  }

  return (
    <section className="bg-slate-900 py-16 px-6 relative overflow-hidden">
      {/* Background Overlay Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-slate-900/80 to-slate-900/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(15,23,42,0.4)_50%,rgba(15,23,42,0.8)_100%)]" />
      
      {/* Animated Particles Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/20 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0 
            }}
            animate={{
              x: [null, Math.random() * window.innerWidth],
              y: [null, Math.random() * window.innerHeight],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-100 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Recent work showcasing modern development skills
          </p>
        </motion.div>

        {/* Carousel Container with Enhanced Overlay */}
        <div className="relative">
          {/* Carousel Background Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 via-transparent to-slate-900/60 rounded-lg z-[1]" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-slate-900/40 rounded-lg z-[1]" />
          
          {/* Main Carousel */}
          <div className="relative h-[500px] overflow-hidden rounded-lg">
            {/* Spotlight Effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(15,23,42,0.6)_70%)] z-[2]" />
            
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x)

                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1)
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1)
                  }
                }}
                className="absolute inset-0 flex items-center justify-center z-[3]"
              >
                <Card className="bg-slate-800/90 border-slate-700/50 overflow-hidden w-full max-w-2xl mx-4 hover:border-purple-400/40 transition-all duration-300 backdrop-blur-sm shadow-2xl">
                  {/* Card Glow Effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-lg blur-sm opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative overflow-hidden">
                    <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-cyan-500/5 flex items-center justify-center relative">
                      {/* Project Icon with Glow */}
                      <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center relative">
                        <div className="absolute inset-0 bg-purple-400/10 rounded-lg blur-md" />
                        <div className="w-8 h-8 bg-purple-400 rounded-md opacity-60 relative z-10"></div>
                      </div>
                      
                      {/* Animated Overlay Pattern */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="grid grid-cols-12 h-full">
                          {Array.from({ length: 48 }).map((_, i) => (
                            <motion.div
                              key={i}
                              className="border-r border-b border-purple-400/20"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: [0, 0.3, 0] }}
                              transition={{
                                duration: 3,
                                delay: i * 0.05,
                                repeat: Infinity,
                                repeatDelay: 2
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="absolute top-3 right-3">
                      <Badge variant="secondary" className="bg-purple-500 text-white border-0 text-xs shadow-lg">
                        {projects[currentIndex].year}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6 relative">
                    <h3 className="font-display text-2xl font-bold text-slate-100 mb-4">
                      {projects[currentIndex].title}
                    </h3>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {projects[currentIndex].techStack.map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className={`text-xs ${techStackColors[tech] || "bg-gray-500/10 text-gray-400 border-gray-500/20"} backdrop-blur-sm`}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                      {projects[currentIndex].description}
                    </p>

                    <div className="flex gap-3">
                      <Button
                        variant="default"
                        size="sm"
                        className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white flex-1 shadow-lg hover:shadow-purple-500/25 transition-shadow duration-300"
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Live Demo
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700/50 backdrop-blur-sm"
                      >
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows with Enhanced Styling */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-[4] bg-slate-800/90 border-slate-600 hover:bg-slate-700/90 backdrop-blur-md shadow-xl hover:shadow-purple-500/20 transition-all duration-300"
            onClick={() => paginate(-1)}
          >
            <ChevronLeft className="w-4 h-4 text-slate-300" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-[4] bg-slate-800/90 border-slate-600 hover:bg-slate-700/90 backdrop-blur-md shadow-xl hover:shadow-purple-500/20 transition-all duration-300"
            onClick={() => paginate(1)}
          >
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </Button>

          {/* Enhanced Dots Indicator */}
          <div className="flex justify-center mt-6 gap-2 relative z-[4]">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-gradient-to-r from-purple-500 to-cyan-500 scale-110 shadow-lg shadow-purple-500/50"
                    : "bg-slate-600 hover:bg-slate-500 backdrop-blur-sm"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Project Counter */}
        <div className="text-center mt-4 relative z-10">
          <span className="text-slate-400 text-sm font-mono backdrop-blur-sm bg-slate-800/30 px-3 py-1 rounded-full">
            {currentIndex + 1} / {projects.length}
          </span>
        </div>
      </div>
    </section>
  )
}