"use client";

import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Loader2, Code2, Zap, Sparkles, ChevronRight, Terminal, Cpu, Database, Brain } from "lucide-react";

interface PageLoaderProps {
  onLoadingComplete: () => void;
  duration?: number;
}

// Lightweight floating tech icon
const LightTechIcon = ({ icon: Icon, delay = 0, color = "text-cyan-400" }: { 
  icon: React.ComponentType<any>; 
  delay?: number; 
  color?: string; 
}) => {
  return (
    <motion.div
      className={`absolute ${color}`}
      style={{
        left: `${30 + Math.random() * 40}%`,
        top: `${30 + Math.random() * 40}%`,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.8, 0],
        scale: [0, 1, 0],
        rotate: [0, 180]
      }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <Icon className="w-6 h-6" />
    </motion.div>
  );
};

export const PageLoader = ({ onLoadingComplete, duration = 1500 }: PageLoaderProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showSkip, setShowSkip] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);

  const progressValue = useMotionValue(0);
  const progressWidth = useTransform(progressValue, [0, 100], ["0%", "100%"]);

  const loadingPhases = [
    "init()",
    "load()", 
    "render()",
    "ready()"
  ];

  // Lightweight particles
  const techParticles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: 20 + Math.random() * 60,
    y: 20 + Math.random() * 60,
    char: ['0', '1', '{', '}'][Math.floor(Math.random() * 4)],
    duration: Math.random() * 2 + 1,
  }));

  useEffect(() => {
    // Show skip button very fast
    const skipTimer = setTimeout(() => setShowSkip(true), 300);

    // Super fast progress
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = Math.min(prev + Math.random() * 12 + 6, 100);
        progressValue.set(newProgress);
        
        // Update phase
        if (newProgress > 75) setCurrentPhase(3);
        else if (newProgress > 50) setCurrentPhase(2);
        else if (newProgress > 25) setCurrentPhase(1);
        else setCurrentPhase(0);
        
        return newProgress;
      });
    }, 25);

    // Complete loading much faster
    const completeTimer = setTimeout(() => {
      handleComplete();
    }, duration);

    return () => {
      clearTimeout(skipTimer);
      clearInterval(progressTimer);
      clearTimeout(completeTimer);
    };
  }, [duration, progressValue]);

  const handleComplete = () => {
    setProgress(100);
    progressValue.set(100);
    setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => onLoadingComplete(), 200);
    }, 200);
  };

  const handleSkip = () => {
    handleComplete();
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
        >
          {/* Ultra-light animated background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Minimal code rain - only 4 columns */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-cyan-400/10 font-mono text-xs"
                style={{ 
                  left: `${20 + i * 20}%`,
                  top: '-5%'
                }}
                animate={{
                  y: ['0vh', '105vh']
                }}
                transition={{
                  duration: 2 + (i % 2),
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "linear"
                }}
              >
                {Array.from({ length: 8 }, (_, j) => (
                  <div key={j} style={{ marginBottom: '8px' }}>
                    {Math.random() > 0.5 ? '1' : '0'}
                  </div>
                ))}
              </motion.div>
            ))}

            {/* Light floating particles */}
            {techParticles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute font-mono text-cyan-400/20 text-sm pointer-events-none"
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                }}
                animate={{
                  opacity: [0.2, 0.6, 0.2],
                  scale: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: particle.duration,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {particle.char}
              </motion.div>
            ))}

            {/* Simple tech icons */}
            <LightTechIcon icon={Code2} delay={0} color="text-cyan-400" />
            <LightTechIcon icon={Terminal} delay={0.3} color="text-purple-400" />
            <LightTechIcon icon={Cpu} delay={0.6} color="text-green-400" />
          </div>

          {/* Main Content */}
          <div className="relative z-10 text-center px-8 w-full max-w-md">
            {/* Fast name animation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mb-10"
            >
              <motion.div
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent bg-300% font-display"
                style={{ backgroundSize: "300% 100%" }}
              >
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                  Shreshtha Gupta
                </h1>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.3 }}
                className="flex items-center justify-center gap-2 mt-3 text-slate-300 text-base"
              >
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span className="font-mono">Developer</span>
                <Zap className="w-4 h-4 text-purple-400" />
              </motion.div>
            </motion.div>

            {/* Fast loading animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05, duration: 0.2 }}
              className="mb-6 flex justify-center"
            >
              <div className="relative">
                {/* Simplified spinning ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 border-2 border-slate-700 border-t-cyan-500 border-r-purple-500 rounded-full"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 border border-slate-800 border-b-cyan-400 rounded-full"
                />
                
                {/* Central icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 90, 180, 270, 360]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Sparkles className="w-5 h-5 text-cyan-400" />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Fast progress bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.2 }}
              className="mb-4 space-y-2"
            >
              <div className="flex items-center justify-between text-sm text-slate-400 font-mono">
                <span className="text-cyan-400">{loadingPhases[currentPhase]}</span>
                <span className="text-purple-400">{Math.round(progress)}%</span>
              </div>
              
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                <motion.div
                  className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 rounded-full"
                  style={{ width: progressWidth }}
                />
              </div>
            </motion.div>

            {/* Phase text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentPhase}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.15 }}
                  className="text-slate-400 font-mono text-sm"
                >
                  <span className="text-cyan-400">&gt;</span> {loadingPhases[currentPhase]}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                    className="text-cyan-400"
                  >
                    _
                  </motion.span>
                </motion.p>
              </AnimatePresence>
            </motion.div>

            {/* Skip button */}
            <AnimatePresence>
              {showSkip && (
                <motion.button
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  onClick={handleSkip}
                  className="group flex items-center justify-center gap-2 mx-auto px-4 py-2 bg-slate-800/50 hover:bg-slate-700/50 border border-cyan-500/30 hover:border-cyan-400/50 rounded-lg text-slate-300 hover:text-cyan-400 transition-all duration-150 font-mono text-sm backdrop-blur-sm"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Terminal className="w-3 h-3" />
                  <span>skip()</span>
                  <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-150" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};