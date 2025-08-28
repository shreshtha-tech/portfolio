"use client";

import React, { useMemo, useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';

interface FloatingElement {
  id: string;
  content: string;
  x: number;
  y: number;
  duration: number;
  delay: number;
  size: string;
  opacity: number;
}

interface BinaryStream {
  id: string;
  x: number;
  characters: string[];
  speed: number;
  delay: number;
}

interface ParticleElement {
  id: string;
  x: number;
  y: number;
  content: string;
  lifespan: number;
  createdAt: number;
}

export const CodingBackground = () => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [particles, setParticles] = useState<ParticleElement[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Update dimensions on mount and resize
  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleMotionChange);
    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    return () => {
      window.removeEventListener('resize', updateDimensions);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  // Generate floating code snippets and symbols
  const floatingElements = useMemo(() => {
    if (dimensions.width === 0) return [];

    const codeSnippets = [
      'const', 'function', 'return', 'import', 'export', 'class', 'async', 'await',
      '{', '}', '[', ']', '<', '>', '/>', '()', '=>', '===', '!==', '&&', '||',
      'div', 'span', 'useState', 'useEffect', 'props', 'state', 'render',
      'public', 'private', 'static', 'void', 'int', 'string', 'boolean',
      'SELECT', 'FROM', 'WHERE', 'JOIN', 'INSERT', 'UPDATE', 'DELETE',
      'def', 'class', 'if', 'else', 'for', 'while', 'try', 'except',
      'var', 'let', 'console.log', 'document', 'window', 'getElementById'
    ];

    const languageEmojis = ['🐍', '⚛️', '☕', '🔥', '⚡', '🚀', '💎', '🌟', '🔧', '⚙️'];

    const elements: FloatingElement[] = [];
    const elementCount = Math.floor((dimensions.width * dimensions.height) / 50000);

    for (let i = 0; i < elementCount; i++) {
      const isEmoji = Math.random() < 0.2;
      const content = isEmoji 
        ? languageEmojis[Math.floor(Math.random() * languageEmojis.length)]
        : codeSnippets[Math.floor(Math.random() * codeSnippets.length)];

      elements.push({
        id: `float-${i}`,
        content,
        x: Math.random() * dimensions.width,
        y: Math.random() * dimensions.height,
        duration: 20 + Math.random() * 40,
        delay: Math.random() * 10,
        size: isEmoji ? 'text-lg' : ['text-xs', 'text-sm', 'text-base'][Math.floor(Math.random() * 3)],
        opacity: 0.03 + Math.random() * 0.07
      });
    }

    return elements;
  }, [dimensions.width, dimensions.height]);

  // Generate binary streams
  const binaryStreams = useMemo(() => {
    if (dimensions.width === 0) return [];

    const streams: BinaryStream[] = [];
    const streamCount = Math.floor(dimensions.width / 150);

    for (let i = 0; i < streamCount; i++) {
      const characters = Array.from({ length: 15 }, () => Math.random() > 0.5 ? '1' : '0');
      
      streams.push({
        id: `binary-${i}`,
        x: (i * 150) + Math.random() * 100,
        characters,
        speed: 2 + Math.random() * 3,
        delay: Math.random() * 5
      });
    }

    return streams;
  }, [dimensions.width]);

  // Particle system for random appearing/disappearing elements
  useEffect(() => {
    if (prefersReducedMotion || dimensions.width === 0) return;

    const interval = setInterval(() => {
      const now = Date.now();
      
      // Remove expired particles
      setParticles(prev => prev.filter(p => now - p.createdAt < p.lifespan));

      // Add new particle occasionally
      if (Math.random() < 0.3) {
        const codeElements = ['{}', '[]', '<>', '/>', '()', ';', ':', '=', '+', '-'];
        const newParticle: ParticleElement = {
          id: `particle-${now}`,
          x: Math.random() * dimensions.width,
          y: Math.random() * dimensions.height,
          content: codeElements[Math.floor(Math.random() * codeElements.length)],
          lifespan: 3000 + Math.random() * 2000,
          createdAt: now
        };
        
        setParticles(prev => [...prev, newParticle]);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [dimensions, prefersReducedMotion]);

  if (dimensions.width === 0) return null;

  return (
    <div 
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(59, 130, 246, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 40% 60%, rgba(168, 85, 247, 0.02) 0%, transparent 50%)
        `,
      }}
    >
      {/* Floating Code Elements */}
      {!prefersReducedMotion && floatingElements.map((element) => (
        <motion.div
          key={element.id}
          className={`absolute font-mono ${element.size} select-none`}
          style={{
            opacity: element.opacity,
            color: 'rgba(148, 163, 184, 0.4)'
          }}
          initial={{ 
            x: element.x, 
            y: element.y,
            rotate: Math.random() * 360
          }}
          animate={{
            x: element.x + (Math.random() - 0.5) * 200,
            y: element.y + (Math.random() - 0.5) * 200,
            rotate: Math.random() * 360
          }}
          transition={{
            duration: element.duration,
            delay: element.delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear"
          }}
        >
          {element.content}
        </motion.div>
      ))}

      {/* Binary Streams */}
      {!prefersReducedMotion && binaryStreams.map((stream) => (
        <motion.div
          key={stream.id}
          className="absolute flex flex-col font-mono text-xs"
          style={{
            left: stream.x,
            top: -200,
            opacity: 0.04,
            color: 'rgba(16, 185, 129, 0.6)'
          }}
          animate={{
            y: dimensions.height + 200
          }}
          transition={{
            duration: dimensions.height / (stream.speed * 50),
            delay: stream.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {stream.characters.map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: 2,
                delay: index * 0.1,
                repeat: Infinity
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.div>
      ))}

      {/* Particle Elements */}
      <AnimatePresence>
        {!prefersReducedMotion && particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute font-mono text-sm select-none"
            style={{
              left: particle.x,
              top: particle.y,
              color: 'rgba(245, 158, 11, 0.4)'
            }}
            initial={{ 
              opacity: 0, 
              scale: 0,
              rotate: 0
            }}
            animate={{ 
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
              rotate: 360,
              y: particle.y - 50
            }}
            exit={{ 
              opacity: 0,
              scale: 0
            }}
            transition={{
              duration: particle.lifespan / 1000,
              ease: "easeOut"
            }}
          >
            {particle.content}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Static Background Pattern for Reduced Motion */}
      {prefersReducedMotion && (
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ctext x='10' y='20' font-family='monospace' font-size='8'%3E%3C%3E%3C/text%3E%3Ctext x='30' y='40' font-family='monospace' font-size='8'%3E%7B%7D%3C/text%3E%3Ctext x='5' y='50' font-family='monospace' font-size='8'%3E%5B%5D%3C/text%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
        />
      )}

      {/* Gradient Overlays */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            linear-gradient(135deg, 
              rgba(16, 185, 129, 0.01) 0%, 
              transparent 25%, 
              transparent 75%, 
              rgba(59, 130, 246, 0.01) 100%
            )
          `
        }}
      />
    </div>
  );
};