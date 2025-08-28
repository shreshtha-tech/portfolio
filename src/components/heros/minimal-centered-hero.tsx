"use client";

import { useState, useEffect } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Menu, X, Github, Linkedin, ChevronDown, Sparkles, Code, Cpu, Zap, Terminal } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

// Fast cartoon developer animations
const FastCartoonDev = () => {
  return (
    <div className="absolute top-10 right-10 hidden lg:block pointer-events-none">
      <motion.div
        className="relative"
        animate={{
          y: [-5, 5, -5],
          rotate: [0, 2, -2, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Simple cartoon laptop */}
        <div className="w-16 h-12 bg-slate-800 rounded border border-purple-400/50 relative">
          <div className="w-full h-8 bg-slate-900 rounded-t border-b border-purple-400/30 relative overflow-hidden">
            {/* Screen glow effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-cyan-400/20"
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <div className="text-green-400 text-xs font-mono p-1 leading-none">
              <div>{'> code'}</div>
            </div>
          </div>
        </div>

        {/* Fast floating icons */}
        <motion.div
          className="absolute -top-4 -right-4 text-cyan-400"
          animate={{
            x: [0, 10, 0],
            y: [0, -5, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Code className="w-4 h-4" />
        </motion.div>

        <motion.div
          className="absolute -bottom-4 -left-4 text-purple-400"
          animate={{
            x: [0, -8, 0],
            y: [0, 8, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <Terminal className="w-3 h-3" />
        </motion.div>
      </motion.div>
    </div>
  );
};

// Lightweight floating symbols
const LightSymbol = ({ index }: { index: number }) => {
  const symbols = ['0', '1', '{', '}'];
  const symbol = symbols[index % symbols.length];
  const randomX = 20 + (index * 15) % 60;
  const randomY = 20 + (index * 25) % 60;

  return (
    <motion.div
      className="absolute text-cyan-400/10 font-mono text-xs pointer-events-none"
      style={{ left: `${randomX}%`, top: `${randomY}%` }}
      animate={{
        y: [-10, 10, -10],
        opacity: [0.1, 0.3, 0.1]
      }}
      transition={{
        duration: 4 + (index % 2),
        delay: index * 0.5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {symbol}
    </motion.div>
  );
};

// Ultra-fast name animation - FIXED VERSION
const FastNameReveal = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState(text); // Start with full text as fallback
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnimation, setShowAnimation] = useState(true);
  
  useEffect(() => {
    // Reset and start animation
    setDisplayText('');
    setCurrentIndex(0);
    setShowAnimation(true);
    
    const animateText = () => {
      if (currentIndex < text.length) {
        setDisplayText(text.slice(0, currentIndex + 1));
        setCurrentIndex(prev => prev + 1);
      } else {
        setShowAnimation(false);
      }
    };
    
    if (currentIndex < text.length) {
      const timeoutId = setTimeout(animateText, 80); // Slightly slower for visibility
      return () => clearTimeout(timeoutId);
    }
  }, [currentIndex, text]);

  return (
    <span className="relative inline-block">
      <span className="text-cyan-400 font-bold text-6xl sm:text-8xl">
        {displayText || text}
      </span>
      {showAnimation && displayText.length < text.length && (
        <motion.span
          className="inline-block w-1 h-16 bg-cyan-400 ml-1"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      )}
    </span>
  );
};

export function MinimalCenteredHero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const scrollToNextSection = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      const offset = 80;
      const elementPosition = aboutSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div id="home" className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 dark relative overflow-hidden min-h-screen">
      {/* Lightweight animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Minimal code rain - only 6 columns */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-cyan-400/5 font-mono text-xs"
            style={{ 
              left: `${15 + (i * 15)}%`,
              top: '-5%'
            }}
            animate={{
              y: ['0vh', '105vh']
            }}
            transition={{
              duration: 6 + (i % 2),
              repeat: Infinity,
              delay: i * 0.8,
              ease: "linear"
            }}
          >
            {Array.from({ length: 8 }, (_, j) => (
              <div key={j} style={{ marginBottom: '12px' }}>
                {Math.random() > 0.5 ? '1' : '0'}
              </div>
            ))}
          </motion.div>
        ))}

        {/* Light floating symbols - reduced count */}
        {[...Array(12)].map((_, i) => (
          <LightSymbol key={i} index={i} />
        ))}
        
        {/* Subtle glowing orbs */}
        <motion.div
          className="absolute top-1/3 left-1/3 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl"
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      {/* Fast cartoon animation */}
      <FastCartoonDev />

      <motion.div 
        className="relative isolate px-6 pt-20 lg:px-8 flex items-center min-h-screen"
        style={{ y, opacity }}
      >
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            className="hidden sm:mb-8 sm:flex sm:justify-center"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <motion.div 
              className="relative rounded-full px-6 py-3 text-sm/6 text-slate-300 ring-1 ring-cyan-500/30 hover:ring-cyan-400/50 transition-all duration-200 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-sm group cursor-pointer border border-cyan-500/20"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center gap-2">
                <Zap className="inline w-4 h-4 text-cyan-400" />
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-semibold">
                  Full-Stack Developer & AI Enthusiast
                </span>
                <span className="font-semibold text-cyan-400 group-hover:text-purple-400 transition-colors">
                  <span aria-hidden="true" className="group-hover:translate-x-1 inline-block transition-transform">→</span>
                </span>
              </div>
            </motion.div>
          </motion.div>

          <div className="text-center">
            <motion.h1 
              className="text-6xl font-bold tracking-tight text-balance sm:text-8xl font-display mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <FastNameReveal text="Shreshtha Gupta" />
            </motion.h1>
            
            <motion.p
              className="text-2xl font-medium text-cyan-300 font-body mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              CS-AIML Student & Software Developer
            </motion.p>
            
            <motion.p
              className="text-lg font-medium text-slate-400 sm:text-xl/8 font-body max-w-2xl mx-auto mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
            >
              Crafting next-generation digital experiences with cutting-edge technologies. 
              <span className="text-cyan-400 font-semibold">
                {" "}Building the future, one line of code at a time.
              </span>
            </motion.p>
            
            <motion.div
              className="flex items-center justify-center gap-x-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <motion.button
                onClick={() => {
                  const projectsSection = document.getElementById('projects');
                  if (projectsSection) {
                    const offset = 80;
                    const elementPosition = projectsSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                  }
                }}
                className="relative overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-8 py-4 text-lg font-bold text-white shadow-lg hover:shadow-cyan-500/25 transition-all duration-200 group"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  View Projects
                </span>
              </motion.button>
              
              <motion.button 
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    const offset = 80;
                    const elementPosition = contactSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                  }
                }}
                className="text-lg font-semibold text-slate-300 hover:text-cyan-400 transition-colors group flex items-center gap-2"
                whileHover={{ x: 3 }}
              >
                <Terminal className="w-5 h-5" />
                <span>Contact Me</span>
                <span aria-hidden="true" className="group-hover:translate-x-1 inline-block transition-transform">→</span>
              </motion.button>
            </motion.div>
            
            <motion.div
              className="flex items-center justify-center gap-x-6 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.4 }}
            >
              <motion.a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-all duration-200 p-3 rounded-full hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/30"
                aria-label="GitHub"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-cyan-400 transition-all duration-200 p-3 rounded-full hover:bg-cyan-500/10 border border-transparent hover:border-cyan-500/30"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="w-6 h-6" />
              </motion.a>
            </motion.div>

            {/* Smooth scroll indicator */}
            <motion.div
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.6 }}
              onClick={scrollToNextSection}
            >
              <motion.div
                className="flex flex-col items-center text-slate-400 hover:text-cyan-400 transition-colors group"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.div 
                  className="mb-2 px-4 py-2 border border-cyan-500/30 rounded-full bg-cyan-500/5 backdrop-blur-sm"
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(6, 182, 212, 0.1)" }}
                >
                  <span className="text-xs font-mono font-bold tracking-wider">EXPLORE</span>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ChevronDown className="w-5 h-5" />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}