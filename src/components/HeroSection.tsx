"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Download, ArrowRight } from "lucide-react"
import { motion, useInView } from "motion/react"

export default function HeroSection() {
  const [imageLoaded, setImageLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true })

  const handleViewProjects = () => {
    if (typeof window !== "undefined") {
      const projectsSection = document.getElementById("projects")
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  const handleDownloadResume = () => {
    // This would typically link to a secure resume download
    console.log("Download resume clicked")
  }

  const skills = ["Django", "Node.js", "Databases", "ML", "Python", "React"]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1], // Custom easing for smoother animation
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, x: 60, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.3
      },
    },
  }

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      },
    },
  }

  return (
    <section className="w-full py-20 md:py-28 lg:py-36 bg-gradient-to-br from-background via-secondary/30 to-accent/10 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 bg-accent/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10" ref={containerRef}>
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Text Content */}
          <motion.div 
            className="space-y-8 lg:space-y-10"
            variants={itemVariants}
          >
            <div className="space-y-6">
              <motion.div variants={itemVariants}>
                <motion.span 
                  className="inline-block text-sm font-medium text-muted-foreground bg-secondary/60 px-4 py-2 rounded-full mb-4"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  👋 Hello, I'm
                </motion.span>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight tracking-tight">
                  <motion.span 
                    className="block text-foreground"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    Shreshtha
                  </motion.span>
                  <motion.span 
                    className="block text-primary font-extrabold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-300% animate-gradient"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    Gupta
                  </motion.span>
                </h1>
              </motion.div>
              
              <motion.div variants={itemVariants}>
                <p className="text-xl md:text-2xl text-muted-foreground font-medium leading-relaxed">
                  Backend & ML Engineer
                </p>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mt-4 max-w-2xl">
                  Crafting scalable backend systems and intelligent ML solutions that power the next generation of digital experiences.
                </p>
              </motion.div>
            </div>

            {/* Skills */}
            <motion.div 
              className="flex flex-wrap gap-3"
              variants={itemVariants}
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  variants={skillVariants}
                  custom={index}
                  whileHover={{ 
                    scale: 1.1, 
                    y: -2,
                    boxShadow: "0 10px 20px rgba(0,0,0,0.1)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <Badge
                    variant="secondary"
                    className="px-4 py-2 text-sm font-semibold bg-card/80 backdrop-blur-sm border border-border/50 hover:bg-accent hover:text-accent-foreground transition-all cursor-default"
                  >
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  onClick={handleViewProjects}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4 rounded-xl text-base shadow-lg hover:shadow-xl transition-all duration-300 group"
                  aria-label="View my projects"
                >
                  View My Work
                  <motion.div
                    className="ml-3"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.div>
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <Button
                  variant="outline"
                  onClick={handleDownloadResume}
                  size="lg"
                  className="bg-card/60 backdrop-blur-sm hover:bg-card border-border/80 font-semibold px-8 py-4 rounded-xl text-base shadow-lg hover:shadow-xl transition-all duration-300 group"
                  aria-label="Download my resume"
                >
                  <Download className="mr-3 h-5 w-5 transition-transform group-hover:scale-110" />
                  Download Resume
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats or Social Proof */}
            <motion.div 
              className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50"
              variants={itemVariants}
            >
              <div className="text-center">
                <motion.div 
                  className="text-2xl md:text-3xl font-bold text-primary"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.8, delay: 1 }}
                >
                  15+
                </motion.div>
                <div className="text-sm text-muted-foreground font-medium">Projects</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-2xl md:text-3xl font-bold text-primary"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                >
                  3+
                </motion.div>
                <div className="text-sm text-muted-foreground font-medium">Years Exp</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-2xl md:text-3xl font-bold text-primary"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                  transition={{ duration: 0.8, delay: 1.4 }}
                >
                  5+
                </motion.div>
                <div className="text-sm text-muted-foreground font-medium">Certifications</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Portrait Card */}
          <motion.div
            className="relative flex justify-center lg:justify-end"
            variants={cardVariants}
          >
            <motion.div
              whileHover={{ 
                y: -8,
                rotateY: 5,
                rotateX: 5,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative"
            >
              <Card className="relative overflow-hidden bg-card/80 backdrop-blur-sm border-2 border-border/50 shadow-2xl hover:shadow-3xl transition-all duration-500 group">
                <motion.div
                  className="relative p-10"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Accent Background with Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-primary/10 to-accent/20 rounded-lg" />
                  
                  {/* Portrait Placeholder */}
                  <div className="relative w-80 h-96 md:w-96 md:h-[480px] rounded-2xl overflow-hidden bg-gradient-to-br from-muted/50 to-muted shadow-inner">
                    {!imageLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center bg-muted animate-pulse">
                        <div className="text-muted-foreground text-sm">Loading...</div>
                      </div>
                    )}
                    
                    {/* Enhanced Portrait Placeholder */}
                    <div 
                      className="w-full h-full bg-gradient-to-br from-secondary via-muted to-secondary/80 flex items-center justify-center relative overflow-hidden"
                      onLoad={() => setImageLoaded(true)}
                    >
                      {/* Geometric patterns */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-10 left-10 w-20 h-20 border-2 border-primary rounded-full"></div>
                        <div className="absolute bottom-10 right-10 w-16 h-16 bg-accent/30 rounded-full"></div>
                        <div className="absolute top-1/2 left-1/4 w-12 h-12 border border-accent rotate-45"></div>
                      </div>
                      
                      <div className="text-center z-10">
                        <motion.div 
                          className="text-6xl mb-4"
                          animate={{ 
                            rotate: [0, 5, -5, 0],
                            scale: [1, 1.05, 1]
                          }}
                          transition={{ 
                            duration: 4, 
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          👨‍💻
                        </motion.div>
                        <div className="text-lg font-medium text-muted-foreground/80">
                          Professional Portrait
                        </div>
                        <div className="text-sm text-muted-foreground/60 mt-2">
                          Backend & ML Engineer
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Decorative Elements */}
                  <motion.div 
                    className="absolute -top-3 -right-3 w-6 h-6 bg-accent rounded-full shadow-lg"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div 
                    className="absolute -bottom-4 -left-4 w-8 h-8 bg-primary/60 rounded-full shadow-lg"
                    animate={{ 
                      scale: [1.2, 1, 1.2],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                  <motion.div 
                    className="absolute top-1/4 -left-2 w-4 h-4 bg-accent/80 rotate-45 shadow-lg"
                    animate={{ 
                      rotate: [45, 90, 45],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 5, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </motion.div>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}