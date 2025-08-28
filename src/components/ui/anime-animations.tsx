"use client";

import React, { useRef, useEffect, useState } from 'react';
import { motion, useAnimation, useInView, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';

// Custom anime.js-inspired easing functions
const animeEasing = {
  easeOutQuart: [0.25, 1, 0.5, 1],
  easeOutExpo: [0.19, 1, 0.22, 1],
  easeOutBack: [0.18, 0.89, 0.32, 1.28],
  easeInOutQuart: [0.77, 0, 0.175, 1],
  easeInOutExpo: [1, 0, 0, 1],
  easeInOutBack: [0.68, -0.6, 0.32, 1.6],
  easeOutElastic: [0.05, 0.7, 0.4, 0.9],
  easeOutBounce: [0.68, -0.55, 0.265, 1.55],
  spring: {
    type: "spring",
    damping: 20,
    stiffness: 300
  },
  elasticSpring: {
    type: "spring",
    damping: 15,
    stiffness: 200,
    mass: 1.2
  },
  bounceSpring: {
    type: "spring",
    damping: 10,
    stiffness: 400,
    mass: 0.8
  }
};

// AnimeContainer - Main wrapper with anime-style animations
export const AnimeContainer = ({ 
  children, 
  className = "", 
  stagger = 0.1, 
  delay = 0,
  duration = 0.8,
  easing = "easeOutQuart",
  ...props 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration,
        delay,
        ease: animeEasing[easing] || animeEasing.easeOutQuart,
        staggerChildren: stagger,
        delayChildren: delay
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// AnimeElement - Individual animated element
export const AnimeElement = ({ 
  children, 
  className = "",
  animation = "fadeInUp",
  delay = 0,
  duration = 0.6,
  easing = "easeOutQuart",
  distance = 60,
  ...props 
}) => {
  const animations = {
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 }
    },
    fadeInUp: {
      hidden: { opacity: 0, y: distance },
      visible: { opacity: 1, y: 0 }
    },
    fadeInDown: {
      hidden: { opacity: 0, y: -distance },
      visible: { opacity: 1, y: 0 }
    },
    fadeInLeft: {
      hidden: { opacity: 0, x: -distance },
      visible: { opacity: 1, x: 0 }
    },
    fadeInRight: {
      hidden: { opacity: 0, x: distance },
      visible: { opacity: 1, x: 0 }
    },
    scaleIn: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1 }
    },
    slideInUp: {
      hidden: { y: distance, opacity: 0 },
      visible: { y: 0, opacity: 1 }
    },
    rotateIn: {
      hidden: { opacity: 0, rotate: -10, scale: 0.9 },
      visible: { opacity: 1, rotate: 0, scale: 1 }
    }
  };

  const variants = {
    hidden: animations[animation]?.hidden || animations.fadeInUp.hidden,
    visible: {
      ...animations[animation]?.visible || animations.fadeInUp.visible,
      transition: {
        duration,
        delay,
        ease: animeEasing[easing] || animeEasing.easeOutQuart
      }
    }
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// MagneticElement - Magnetic hover effect
export const MagneticElement = ({ 
  children, 
  className = "",
  strength = 0.3,
  radius = 100,
  ...props 
}) => {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { damping: 20, stiffness: 300 });
  const springY = useSpring(y, { damping: 20, stiffness: 300 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    if (distance < radius) {
      const force = (radius - distance) / radius;
      x.set(deltaX * strength * force);
      y.set(deltaY * strength * force);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// StaggerGroup - For staggered animations
export const StaggerGroup = ({ 
  children, 
  className = "",
  stagger = 0.1,
  direction = "normal",
  ...props 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        staggerDirection: direction === "reverse" ? -1 : 1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 400
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      {...props}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div variants={itemVariants} key={index}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

// FluidHover - Smooth hover animations
export const FluidHover = ({ 
  children, 
  className = "",
  scale = 1.05,
  rotate = 0,
  lift = -5,
  glow = false,
  ...props 
}) => {
  return (
    <motion.div
      className={className}
      whileHover={{
        scale,
        rotate,
        y: lift,
        boxShadow: glow ? "0 20px 40px rgba(59, 130, 246, 0.3)" : undefined
      }}
      whileTap={{ scale: 0.98 }}
      transition={{
        type: "spring",
        damping: 20,
        stiffness: 300
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// ElasticScale - Fixed elastic scaling animations
export const ElasticScale = ({ 
  children, 
  className = "",
  trigger = "hover",
  scale = 1.1,
  ...props 
}) => {
  const [isTriggered, setIsTriggered] = useState(false);

  const handleInteraction = () => {
    setIsTriggered(true);
    setTimeout(() => setIsTriggered(false), 600);
  };

  const scaleAnimation = isTriggered ? {
    scale: scale,
    transition: {
      duration: 0.6,
      ease: [0.68, -0.55, 0.265, 1.55], // elastic easing
    }
  } : {
    scale: 1,
    transition: {
      duration: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  };

  const eventHandlers = trigger === "hover" 
    ? { onMouseEnter: handleInteraction }
    : { onClick: handleInteraction };

  return (
    <motion.div
      className={className}
      animate={scaleAnimation}
      {...eventHandlers}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// ScrollTrigger - Scroll-triggered animations
export const ScrollTrigger = ({ 
  children, 
  className = "",
  threshold = 0.2,
  rootMargin = "0px",
  ...props 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    threshold, 
    rootMargin,
    once: true 
  });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { 
        opacity: 1, 
        y: 0,
        transition: {
          type: "spring",
          damping: 25,
          stiffness: 300,
          mass: 1
        }
      } : {}}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// Timeline - Fixed timeline-based sequence animations
export const Timeline = ({ 
  children, 
  className = "",
  autoPlay = true,
  loop = false,
  ...props 
}) => {
  const controls = useAnimation();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (autoPlay) {
      const sequence = async () => {
        for (let i = 0; i < React.Children.count(children); i++) {
          setCurrentIndex(i);
          await controls.start({
            opacity: 1,
            scale: 1,
            transition: { 
              duration: 0.8, 
              ease: [0.18, 0.89, 0.32, 1.28] // cubic-bezier instead of spring
            }
          });
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
        
        if (loop) {
          setCurrentIndex(0);
        }
      };
      
      sequence();
    }
  }, [autoPlay, loop, controls, children]);

  return (
    <div className={className} {...props}>
      {React.Children.map(children, (child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={controls}
          style={{
            display: index === currentIndex ? 'block' : 'none'
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
};

// ParallaxContainer - Parallax scroll effects
export const ParallaxContainer = ({ 
  children, 
  className = "",
  speed = 0.5,
  ...props 
}) => {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, -1000 * speed]);

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ y }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// MorphingShape - Fixed morphing animations
export const MorphingShape = ({ 
  className = "",
  shapes = ["circle", "square", "triangle"],
  duration = 2,
  ...props 
}) => {
  const [currentShape, setCurrentShape] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentShape((prev) => (prev + 1) % shapes.length);
    }, duration * 1000);

    return () => clearInterval(interval);
  }, [shapes.length, duration]);

  const shapeVariants = {
    circle: { borderRadius: "50%" },
    square: { borderRadius: "0%" },
    triangle: { borderRadius: "0% 0% 50% 50%" }
  };

  return (
    <motion.div
      className={className}
      animate={shapeVariants[shapes[currentShape]]}
      transition={{
        duration,
        ease: [0.68, -0.6, 0.32, 1.6] // cubic-bezier instead of spring
      }}
      {...props}
    />
  );
};

// PathDrawing - SVG path drawing animation
export const PathDrawing = ({ 
  children, 
  duration = 2,
  delay = 0,
  ...props 
}) => {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration,
          delay,
          ease: animeEasing.easeOutQuart
        },
        opacity: {
          duration: 0.3,
          delay
        }
      }
    }
  };

  return (
    <motion.svg {...props}>
      {React.Children.map(children, (child, index) => (
        React.cloneElement(child, {
          variants: pathVariants,
          initial: "hidden",
          animate: "visible",
          key: index
        })
      ))}
    </motion.svg>
  );
};