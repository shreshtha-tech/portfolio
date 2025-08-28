"use client";

import React, { useRef, useEffect } from 'react';
import { motion, useInView, useAnimation, Variants, AnimationControls } from 'framer-motion';

// Type definitions
interface AnimationVariant {
  hidden: {
    opacity?: number;
    x?: number;
    y?: number;
    scale?: number;
    rotateX?: number;
    rotateY?: number;
  };
  visible: {
    opacity?: number;
    x?: number;
    y?: number;
    scale?: number;
    rotateX?: number;
    rotateY?: number;
    transition?: {
      duration?: number;
      delay?: number;
      ease?: string | number[];
      type?: string;
      stiffness?: number;
      damping?: number;
    };
  };
}

interface AnimateInViewProps {
  children: React.ReactNode;
  variant?: 'fade' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scale' | 'scaleUp' | 'scaleDown' | 'flip' | 'rotate';
  duration?: number;
  delay?: number;
  distance?: number;
  threshold?: number;
  once?: boolean;
  className?: string;
  triggerOnce?: boolean;
}

interface StaggerContainerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  variant?: 'fade' | 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'scale';
  duration?: number;
  className?: string;
}

interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

// Easing functions
const easings = {
  easeOutCubic: [0.33, 1, 0.68, 1],
  easeOutQuart: [0.25, 1, 0.5, 1],
  easeOutExpo: [0.19, 1, 0.22, 1],
  easeInOutCubic: [0.65, 0, 0.35, 1],
  spring: { type: "spring", stiffness: 400, damping: 30 }
};

// Animation variants
const createVariants = (
  variant: string,
  distance: number = 50,
  duration: number = 0.6,
  delay: number = 0
): AnimationVariant => {
  const baseTransition = {
    duration,
    delay,
    ease: easings.easeOutCubic,
  };

  const variants: Record<string, AnimationVariant> = {
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: baseTransition }
    },
    slideUp: {
      hidden: { opacity: 0, y: distance },
      visible: { opacity: 1, y: 0, transition: baseTransition }
    },
    slideDown: {
      hidden: { opacity: 0, y: -distance },
      visible: { opacity: 1, y: 0, transition: baseTransition }
    },
    slideLeft: {
      hidden: { opacity: 0, x: distance },
      visible: { opacity: 1, x: 0, transition: baseTransition }
    },
    slideRight: {
      hidden: { opacity: 0, x: -distance },
      visible: { opacity: 1, x: 0, transition: baseTransition }
    },
    scale: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1, transition: baseTransition }
    },
    scaleUp: {
      hidden: { opacity: 0, scale: 0.5 },
      visible: { opacity: 1, scale: 1, transition: baseTransition }
    },
    scaleDown: {
      hidden: { opacity: 0, scale: 1.2 },
      visible: { opacity: 1, scale: 1, transition: baseTransition }
    },
    flip: {
      hidden: { opacity: 0, rotateX: -90 },
      visible: { opacity: 1, rotateX: 0, transition: { ...baseTransition, type: 'spring', stiffness: 300, damping: 20 } }
    },
    rotate: {
      hidden: { opacity: 0, rotateY: 90 },
      visible: { opacity: 1, rotateY: 0, transition: { ...baseTransition, type: 'spring', stiffness: 300, damping: 20 } }
    }
  };

  return variants[variant] || variants.fade;
};

// Main AnimateInView component
export const AnimateInView: React.FC<AnimateInViewProps> = ({
  children,
  variant = 'fade',
  duration = 0.6,
  delay = 0,
  distance = 50,
  threshold = 0.1,
  once = true,
  className = '',
  triggerOnce = true
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { 
    threshold, 
    once: triggerOnce || once,
    margin: '-50px 0px -50px 0px'
  });
  const controls = useAnimation();

  const animationVariant = createVariants(variant, distance, duration, delay);

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    } else if (!once && !triggerOnce) {
      controls.start('hidden');
    }
  }, [isInView, controls, once, triggerOnce]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={animationVariant}
      className={className}
      style={{
        transformOrigin: 'center center',
        backfaceVisibility: 'hidden',
        perspective: '1000px'
      }}
    >
      {children}
    </motion.div>
  );
};

// Stagger container component
export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  staggerDelay = 0.1,
  variant = 'slideUp',
  duration = 0.6,
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { threshold: 0.1, once: true });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1,
        when: "beforeChildren"
      }
    }
  };

  const itemVariants = createVariants(variant, 50, duration, 0);

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div
          variants={itemVariants}
          key={index}
          style={{
            transformOrigin: 'center center',
            backfaceVisibility: 'hidden'
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

// Page transition wrapper
export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className = ''
}) => {
  const pageVariants: Variants = {
    initial: {
      opacity: 0,
      y: 20,
      scale: 0.98
    },
    enter: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: easings.easeOutCubic,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 1.02,
      transition: {
        duration: 0.4,
        ease: easings.easeInOutCubic
      }
    }
  };

  return (
    <motion.div
      className={className}
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      style={{
        transformOrigin: 'center center',
        backfaceVisibility: 'hidden'
      }}
    >
      {children}
    </motion.div>
  );
};

// Grid animation component for lists and grids
export const AnimatedGrid: React.FC<{
  children: React.ReactNode;
  columns?: number;
  gap?: string;
  staggerDelay?: number;
  className?: string;
}> = ({
  children,
  columns = 1,
  gap = '1rem',
  staggerDelay = 0.1,
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { threshold: 0.1, once: true });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: easings.easeOutCubic
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap,
        transformOrigin: 'center center'
      }}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          style={{
            transformOrigin: 'center center',
            backfaceVisibility: 'hidden'
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

// Scroll-triggered section animation
export const ScrollSection: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className = '', id }) => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { 
    threshold: 0.1, 
    once: true,
    margin: '-100px 0px -100px 0px'
  });

  const sectionVariants: Variants = {
    hidden: { 
      opacity: 0,
      y: 60,
      scale: 0.95
    },
    visible: { 
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: easings.easeOutCubic,
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      variants={sectionVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{
        transformOrigin: 'center center',
        backfaceVisibility: 'hidden'
      }}
    >
      {children}
    </motion.section>
  );
};

// Floating animation component
export const FloatingElement: React.FC<{
  children: React.ReactNode;
  intensity?: number;
  duration?: number;
  className?: string;
}> = ({ 
  children, 
  intensity = 10, 
  duration = 3, 
  className = '' 
}) => {
  return (
    <motion.div
      className={className}
      animate={{
        y: [-intensity, intensity, -intensity],
        x: [-intensity / 2, intensity / 2, -intensity / 2],
      }}
      transition={{
        duration,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "loop"
      }}
      style={{
        transformOrigin: 'center center'
      }}
    >
      {children}
    </motion.div>
  );
};

// Parallax component
export const ParallaxElement: React.FC<{
  children: React.ReactNode;
  speed?: number;
  className?: string;
}> = ({ children, speed = 0.5, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -speed;
      element.style.transform = `translate3d(0, ${rate}px, 0)`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transformOrigin: 'center center',
        backfaceVisibility: 'hidden',
        willChange: 'transform'
      }}
    >
      {children}
    </div>
  );
};