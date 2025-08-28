"use client";

import { useState } from "react";
import { MinimalCenteredHero } from "@/components/heros/minimal-centered-hero";
import { Navbar } from "@/components/ui/navbar";
import ProfileAboutSection from "@/components/portfolio/profile-about-section";
import SkillsShowcase from "@/components/portfolio/skills-showcase";
import ProjectsShowcase from "@/components/portfolio/projects-showcase";
import EducationTimeline from "@/components/portfolio/education-timeline";
import CertificationsGrid from "@/components/portfolio/certifications-grid";
import { ComprehensiveContactForm } from "@/components/contact/comprehensive-contact-form";
import { PageTransition, ScrollSection } from "@/components/ui/page-transitions";
import { PageLoader } from "@/components/ui/page-loader";
import { AnimeContainer } from "@/components/ui/anime-animations";
import { motion } from "motion/react";

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  if (isLoading) {
    return <PageLoader onLoadingComplete={handleLoadingComplete} duration={1500} />;
  }

  return (
    <>
      {/* Navigation Bar */}
      <Navbar />
      
      {/* Main Content */}
      <AnimeContainer 
        stagger={0.1} 
        duration={0.8} 
        easing="easeOutExpo"
        className="min-h-screen"
      >
        <PageTransition>
          {/* Hero Section */}
          <MinimalCenteredHero />
          
          {/* About Section */}
          <ScrollSection id="about">
            <ProfileAboutSection />
          </ScrollSection>
          
          {/* Skills Section */}
          <ScrollSection id="skills">
            <SkillsShowcase />
          </ScrollSection>
          
          {/* Projects Section */}
          <ScrollSection id="projects">
            <ProjectsShowcase />
          </ScrollSection>
          
          {/* Education Section */}
          <ScrollSection id="education">
            <EducationTimeline />
          </ScrollSection>
          
          {/* Certifications Section */}
          <ScrollSection id="certifications">
            <CertificationsGrid />
          </ScrollSection>
          
          {/* Contact Section */}
          <ScrollSection id="contact">
            <ComprehensiveContactForm />
          </ScrollSection>
          
          {/* Optimized Footer */}
          <motion.footer 
            className="bg-slate-950 border-t border-slate-800 py-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="container mx-auto px-6 text-center">
              <motion.div
                className="flex flex-col items-center gap-3"
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="flex items-center gap-2 text-slate-400"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                  <span className="font-mono text-sm">
                    Secured with industry-standard encryption
                  </span>
                </motion.div>
                
                <motion.p 
                  className="text-slate-500 text-sm font-mono"
                  animate={{
                    color: ["#64748b", "#06b6d4", "#64748b"]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  © 2024 Shreshtha Gupta. All rights reserved.
                </motion.p>
                
                <motion.div
                  className="flex items-center gap-2 text-xs text-slate-600"
                  whileHover={{ scale: 1.01 }}
                >
                  <span>🔐</span>
                  <span className="font-mono">Protected by HTTPS & Advanced Security</span>
                </motion.div>
              </motion.div>
            </div>
          </motion.footer>
        </PageTransition>
      </AnimeContainer>
    </>
  );
}