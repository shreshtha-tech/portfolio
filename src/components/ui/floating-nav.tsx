"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, Home, User, Code, Briefcase, GraduationCap, Award, Mail } from 'lucide-react';

interface Section {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

const sections: Section[] = [
  { id: 'hero', name: 'Home', icon: Home },
  { id: 'about', name: 'About', icon: User },
  { id: 'skills', name: 'Skills', icon: Code },
  { id: 'projects', name: 'Projects', icon: Briefcase },
  { id: 'education', name: 'Education', icon: GraduationCap },
  { id: 'certifications', name: 'Certifications', icon: Award },
  { id: 'contact', name: 'Contact', icon: Mail },
];

export const FloatingNavigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const updateScrollProgress = useCallback(() => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = Math.min((scrollTop / docHeight) * 100, 100);
    setScrollProgress(progress);
    setIsVisible(scrollTop > 100);
  }, []);

  useEffect(() => {
    const observerOptions = {
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(section => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateScrollProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [updateScrollProgress]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop;
      window.scrollTo({ 
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3"
          role="navigation"
          aria-label="Floating navigation"
        >
          <motion.div
            className="relative w-1 h-24 md:h-32 bg-slate-800/40 backdrop-blur-sm rounded-full overflow-hidden border border-slate-700/30"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600 rounded-full"
              style={{ height: `${scrollProgress}%` }}
              transition={{ type: "spring", stiffness: 400, damping: 40 }}
            />
            
            <motion.div
              className="absolute top-0 left-0 w-full h-2 bg-white/60 rounded-full"
              style={{ top: `${scrollProgress}%` }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          <motion.div
            className="flex flex-col items-center gap-2 p-3 md:p-4 bg-slate-900/60 backdrop-blur-xl border border-slate-700/40 rounded-2xl shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {sections.map((section, index) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              const isHovered = hoveredItem === section.id;

              return (
                <motion.div
                  key={section.id}
                  className="relative flex items-center"
                  onHoverStart={() => setHoveredItem(section.id)}
                  onHoverEnd={() => setHoveredItem(null)}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                        animate={{ opacity: 1, x: -8, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.8 }}
                        transition={{ duration: 0.2, type: "spring", stiffness: 400 }}
                        className="absolute right-full bg-slate-800/95 backdrop-blur-sm text-slate-200 px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-600/50 whitespace-nowrap shadow-xl"
                      >
                        {section.name}
                        <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-slate-800/95" />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    onClick={() => scrollToSection(section.id)}
                    className={`relative p-2.5 md:p-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 ${
                      isActive
                        ? 'bg-emerald-500/25 text-emerald-400 shadow-lg shadow-emerald-500/25'
                        : 'bg-slate-700/30 text-slate-400 hover:bg-slate-600/40 hover:text-slate-300'
                    }`}
                    whileHover={{ 
                      scale: 1.15,
                      transition: { duration: 0.2, type: "spring", stiffness: 400 }
                    }}
                    whileTap={{ scale: 0.9 }}
                    animate={{
                      x: isHovered ? -6 : 0,
                    }}
                    transition={{ duration: 0.25, type: "spring", stiffness: 400 }}
                    aria-label={`Navigate to ${section.name} section`}
                  >
                    <Icon className="w-4 h-4" />
                    
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute inset-0 bg-emerald-500/15 border-2 border-emerald-400/40 rounded-full"
                        initial={false}
                        transition={{ 
                          type: "spring",
                          stiffness: 400,
                          damping: 30
                        }}
                      />
                    )}

                    {isHovered && (
                      <motion.div
                        className="absolute inset-0 bg-emerald-500/10 rounded-full blur-md"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1.8, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.button>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.button
            onClick={scrollToTop}
            className="p-2.5 md:p-3 bg-slate-800/60 backdrop-blur-xl border border-slate-700/40 rounded-full text-slate-400 hover:text-slate-200 hover:bg-slate-700/60 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 shadow-lg"
            whileHover={{ 
              scale: 1.1,
              y: -3,
              transition: { duration: 0.2, type: "spring", stiffness: 400 }
            }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ 
              opacity: scrollProgress > 10 ? 1 : 0,
              y: scrollProgress > 10 ? 0 : 20
            }}
            transition={{ duration: 0.3, type: "spring", stiffness: 400 }}
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-4 h-4" />
          </motion.button>

          <motion.div
            className="absolute -z-10 inset-0 bg-gradient-to-r from-emerald-500/5 to-green-500/5 rounded-3xl blur-2xl"
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};