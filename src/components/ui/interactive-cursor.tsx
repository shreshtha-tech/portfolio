"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';

interface CursorProps {
  className?: string;
  size?: number;
  color?: string;
  magneticRadius?: number;
  trailLength?: number;
  particleCount?: number;
  hideOnMobile?: boolean;
  respectReducedMotion?: boolean;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface TrailPoint {
  x: number;
  y: number;
  timestamp: number;
}

export const CustomCursor: React.FC<CursorProps> = ({
  className = '',
  size = 16,
  color = 'hsl(var(--primary))',
  magneticRadius = 50,
  trailLength = 8,
  particleCount = 6,
  hideOnMobile = true,
  respectReducedMotion = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isTextHover, setIsTextHover] = useState(false);
  const [cursorState, setCursorState] = useState('normal');
  const [particles, setParticles] = useState<Particle[]>([]);
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const cursorRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();
  const lastMousePos = useRef({ x: 0, y: 0 });
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Check for dark mode
  useEffect(() => {
    const checkDarkMode = () => {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    };
    
    checkDarkMode();
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    
    return () => observer.disconnect();
  }, []);

  // Hide cursor on mobile devices
  useEffect(() => {
    if (hideOnMobile) {
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      if (isMobile) {
        setIsVisible(false);
        return;
      }
    }
    setIsVisible(true);
  }, [hideOnMobile]);

  // Particle animation
  const animateParticles = useCallback(() => {
    setParticles(prev => prev.map(particle => ({
      ...particle,
      x: particle.x + particle.vx,
      y: particle.y + particle.vy,
      life: particle.life - 1,
      vx: particle.vx * 0.99,
      vy: particle.vy * 0.99,
    })).filter(particle => particle.life > 0));
  }, []);

  // Trail animation
  const updateTrail = useCallback((x: number, y: number) => {
    const now = Date.now();
    setTrail(prev => {
      const newTrail = [{ x, y, timestamp: now }, ...prev];
      return newTrail.slice(0, trailLength).filter(point => now - point.timestamp < 150);
    });
  }, [trailLength]);

  // Create particles on click
  const createParticles = useCallback((x: number, y: number) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const velocity = 2 + Math.random() * 3;
      newParticles.push({
        id: Date.now() + i,
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life: 30 + Math.random() * 30,
        maxLife: 60,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  }, [particleCount]);

  // Animation loop
  useEffect(() => {
    const animate = () => {
      animateParticles();
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animateParticles]);

  // Mouse move handler
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const newX = e.clientX;
    const newY = e.clientY;
    
    lastMousePos.current = { x: newX, y: newY };
    
    // Check for magnetic elements
    const magneticElements = document.querySelectorAll('[data-magnetic="true"]');
    let isMagnetic = false;
    
    magneticElements.forEach(element => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.sqrt(Math.pow(newX - centerX, 2) + Math.pow(newY - centerY, 2));
      
      if (distance < magneticRadius) {
        isMagnetic = true;
        const magnetX = centerX + (newX - centerX) * 0.3;
        const magnetY = centerY + (newY - centerY) * 0.3;
        mouseX.set(magnetX);
        mouseY.set(magnetY);
        return;
      }
    });
    
    if (!isMagnetic) {
      mouseX.set(newX);
      mouseY.set(newY);
    }
    
    // Update trail
    if (!prefersReducedMotion || !respectReducedMotion) {
      updateTrail(newX, newY);
    }
  }, [mouseX, mouseY, magneticRadius, prefersReducedMotion, respectReducedMotion, updateTrail]);

  // Mouse event handlers
  const handleMouseEnter = useCallback(() => setIsVisible(true), []);
  const handleMouseLeave = useCallback(() => setIsVisible(false), []);
  
  const handleMouseDown = useCallback((e: MouseEvent) => {
    setIsClicking(true);
    if (!prefersReducedMotion || !respectReducedMotion) {
      createParticles(e.clientX, e.clientY);
    }
  }, [createParticles, prefersReducedMotion, respectReducedMotion]);
  
  const handleMouseUp = useCallback(() => setIsClicking(false), []);

  // Element hover detection
  const handleElementHover = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const cursorType = target.getAttribute('data-cursor');
    const isInteractive = target.closest('button, a, [role="button"], input, textarea, select');
    const isText = target.closest('p, h1, h2, h3, h4, h5, h6, span, div[contenteditable], [data-text="true"]');
    
    if (cursorType) {
      setCursorState(cursorType);
    } else if (isInteractive) {
      setIsHovering(true);
      setCursorState('hover');
    } else if (isText) {
      setIsTextHover(true);
      setCursorState('text');
    } else {
      setIsHovering(false);
      setIsTextHover(false);
      setCursorState('normal');
    }
  }, []);

  // Set up event listeners
  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleElementHover);
    
    // Hide default cursor more smoothly
    const style = document.createElement('style');
    style.textContent = `
      * { cursor: none !important; }
      a, button, input, textarea, select, [role="button"] { cursor: none !important; }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleElementHover);
      document.head.removeChild(style);
    };
  }, [handleMouseMove, handleMouseEnter, handleMouseLeave, handleMouseDown, handleMouseUp, handleElementHover]);

  if (!isVisible || (prefersReducedMotion && respectReducedMotion)) {
    return null;
  }

  const getCursorSize = () => {
    switch (cursorState) {
      case 'hover': return size * 2;
      case 'click': return size * 0.8;
      case 'text': return size * 1.5;
      default: return size;
    }
  };

  const getCursorColor = () => {
    if (isDarkMode) {
      switch (cursorState) {
        case 'hover': return 'hsl(var(--accent))';
        case 'click': return 'hsl(var(--destructive))';
        case 'text': return 'hsl(var(--muted-foreground))';
        default: return 'hsl(var(--foreground))';
      }
    } else {
      switch (cursorState) {
        case 'hover': return 'hsl(var(--primary))';
        case 'click': return 'hsl(var(--destructive))';
        case 'text': return 'hsl(var(--muted-foreground))';
        default: return 'hsl(var(--foreground))';
      }
    }
  };

  return (
    <div className={`fixed top-0 left-0 pointer-events-none z-[9999] ${className}`}>
      {/* Main cursor */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={cursorRef}
            className="absolute rounded-full border-2 mix-blend-difference"
            style={{
              x,
              y,
              backgroundColor: getCursorColor(),
              borderColor: getCursorColor(),
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: isClicking ? 0.8 : 1,
              width: getCursorSize(),
              height: getCursorSize(),
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
              type: 'spring',
              damping: 30,
              stiffness: 400,
              scale: { duration: 0.15 },
              opacity: { duration: 0.1 },
            }}
          />
        )}
      </AnimatePresence>

      {/* Trail effect */}
      {!prefersReducedMotion && trail.map((point, index) => (
        <motion.div
          key={`${point.x}-${point.y}-${point.timestamp}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: point.x - 2,
            top: point.y - 2,
            backgroundColor: getCursorColor(),
          }}
          initial={{ scale: 0.8, opacity: 0.6 }}
          animate={{
            scale: 0.2,
            opacity: 0,
          }}
          transition={{
            duration: 0.15,
            delay: index * 0.01,
          }}
        />
      ))}

      {/* Particles */}
      {!prefersReducedMotion && particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 rounded-full pointer-events-none"
          style={{
            left: particle.x,
            top: particle.y,
            backgroundColor: getCursorColor(),
            opacity: particle.life / particle.maxLife,
          }}
        />
      ))}

      {/* Cursor dot when hovering interactive elements */}
      <AnimatePresence>
        {(isHovering || isTextHover) && (
          <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
              x,
              y,
              backgroundColor: getCursorColor(),
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.15 }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};