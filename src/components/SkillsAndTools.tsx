"use client";

import React, { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { motion, useInView } from "motion/react";
import { Code2, Database, Brain, Wrench, Layers } from "lucide-react";

interface Skill {
  name: string;
  proficiency: number;
  examples?: string;
  icon?: React.ReactNode;
}

interface SkillGroup {
  name: string;
  skills: Skill[];
  icon: React.ReactNode;
  color: string;
}

const skillsData: SkillGroup[] = [
  {
    name: "Frontend",
    icon: <Code2 className="w-5 h-5" />,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { 
        name: "React", 
        proficiency: 95, 
        examples: "Built 20+ production apps with React, including complex dashboards and e-commerce platforms" 
      },
      { 
        name: "TypeScript", 
        proficiency: 90, 
        examples: "Type-safe applications with advanced patterns, generics, and strict configurations" 
      },
      { 
        name: "Next.js", 
        proficiency: 88, 
        examples: "Full-stack applications with SSR, API routes, and optimized performance" 
      },
      { 
        name: "Tailwind CSS", 
        proficiency: 92, 
        examples: "Custom design systems and responsive layouts across multiple projects" 
      },
      { 
        name: "Vue.js", 
        proficiency: 75, 
        examples: "Enterprise applications with Vuex state management and custom components" 
      },
    ]
  },
  {
    name: "Backend",
    icon: <Layers className="w-5 h-5" />,
    color: "from-green-500 to-emerald-500",
    skills: [
      { 
        name: "Node.js", 
        proficiency: 85, 
        examples: "RESTful APIs, microservices architecture, and real-time applications" 
      },
      { 
        name: "Python", 
        proficiency: 88, 
        examples: "Django/Flask web applications, automation scripts, and data processing pipelines" 
      },
      { 
        name: "Express.js", 
        proficiency: 82, 
        examples: "High-performance APIs with middleware, authentication, and rate limiting" 
      },
      { 
        name: "GraphQL", 
        proficiency: 70, 
        examples: "Schema design, resolvers, and Apollo Server implementations" 
      },
      { 
        name: "Django", 
        proficiency: 85, 
        examples: "Scalable web applications with ORM, authentication, and admin interfaces" 
      },
    ]
  },
  {
    name: "ML & Data",
    icon: <Brain className="w-5 h-5" />,
    color: "from-purple-500 to-pink-500",
    skills: [
      { 
        name: "TensorFlow", 
        proficiency: 75, 
        examples: "Deep learning models for image classification and NLP tasks" 
      },
      { 
        name: "PyTorch", 
        proficiency: 70, 
        examples: "Research projects in computer vision and neural network architectures" 
      },
      { 
        name: "Pandas", 
        proficiency: 85, 
        examples: "Data analysis, ETL pipelines, and statistical modeling for business insights" 
      },
      { 
        name: "Scikit-learn", 
        proficiency: 78, 
        examples: "Machine learning models for prediction, classification, and clustering" 
      },
      { 
        name: "OpenCV", 
        proficiency: 72, 
        examples: "Computer vision applications and image processing algorithms" 
      },
    ]
  },
  {
    name: "Databases",
    icon: <Database className="w-5 h-5" />,
    color: "from-orange-500 to-red-500",
    skills: [
      { 
        name: "PostgreSQL", 
        proficiency: 82, 
        examples: "Complex queries, indexing strategies, and database optimization" 
      },
      { 
        name: "MongoDB", 
        proficiency: 75, 
        examples: "NoSQL schema design, aggregation pipelines, and performance tuning" 
      },
      { 
        name: "Redis", 
        proficiency: 70, 
        examples: "Caching strategies, session management, and pub/sub implementations" 
      },
      { 
        name: "Prisma", 
        proficiency: 80, 
        examples: "Type-safe database access with migrations and query optimization" 
      },
    ]
  },
  {
    name: "Tools & DevOps",
    icon: <Wrench className="w-5 h-5" />,
    color: "from-yellow-500 to-orange-500",
    skills: [
      { 
        name: "Docker", 
        proficiency: 78, 
        examples: "Containerization, multi-stage builds, and development environment setup" 
      },
      { 
        name: "AWS", 
        proficiency: 72, 
        examples: "EC2, S3, Lambda deployments and cloud architecture design" 
      },
      { 
        name: "Git", 
        proficiency: 90, 
        examples: "Version control workflows, branching strategies, and collaborative development" 
      },
      { 
        name: "Kubernetes", 
        proficiency: 60, 
        examples: "Container orchestration and deployment automation" 
      },
    ]
  }
];

export default function SkillsAndTools() {
  const [selectedSkills, setSelectedSkills] = useState<Set<string>>(new Set());
  const [animatedBars, setAnimatedBars] = useState<Set<string>>(new Set());
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const skillName = entry.target.getAttribute("data-skill");
            if (skillName && !animatedBars.has(skillName)) {
              setAnimatedBars(prev => new Set(prev).add(skillName));
              
              // Animate progress bar
              const progressElement = entry.target.querySelector("[data-progress]") as HTMLElement;
              if (progressElement) {
                const targetValue = parseInt(progressElement.getAttribute("data-target") || "0");
                let currentValue = 0;
                const increment = targetValue / 60; // 60 frames for smooth animation
                
                const animate = () => {
                  currentValue += increment;
                  if (currentValue >= targetValue) {
                    currentValue = targetValue;
                    progressElement.style.setProperty("--value", `${currentValue}%`);
                    return;
                  }
                  progressElement.style.setProperty("--value", `${currentValue}%`);
                  requestAnimationFrame(animate);
                };
                
                requestAnimationFrame(animate);
              }
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    // Observe all skill containers
    const skillElements = containerRef.current?.querySelectorAll("[data-skill]");
    skillElements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [animatedBars]);

  const toggleSkill = (skillName: string) => {
    const newSelected = new Set(selectedSkills);
    if (newSelected.has(skillName)) {
      newSelected.delete(skillName);
    } else {
      newSelected.add(skillName);
    }
    setSelectedSkills(newSelected);

    // Dispatch custom event for cross-component communication
    const event = new CustomEvent("skillsFilter", {
      detail: { selectedSkills: Array.from(newSelected) }
    });
    window.dispatchEvent(event);

    // Announce filter change for screen readers
    const announcement = newSelected.has(skillName) 
      ? `${skillName} filter added` 
      : `${skillName} filter removed`;
    
    const ariaLive = document.createElement("div");
    ariaLive.setAttribute("aria-live", "polite");
    ariaLive.setAttribute("aria-atomic", "true");
    ariaLive.className = "sr-only";
    ariaLive.textContent = announcement;
    document.body.appendChild(ariaLive);
    
    setTimeout(() => document.body.removeChild(ariaLive), 1000);
  };

  const handleKeyDown = (event: React.KeyboardEvent, skillName: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleSkill(skillName);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const groupVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const SkillItem = ({ skill, groupName, groupColor }: { skill: Skill; groupName: string; groupColor: string }) => {
    const isSelected = selectedSkills.has(skill.name);
    const skillKey = `${groupName}-${skill.name}`;
    
    return (
      <motion.div 
        data-skill={skillKey} 
        className="space-y-4"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Badge
              variant={isSelected ? "default" : "secondary"}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
                isSelected 
                  ? `bg-gradient-to-r ${groupColor} text-white shadow-lg` 
                  : "hover:bg-secondary/80 hover:shadow-md"
              }`}
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              onClick={() => toggleSkill(skill.name)}
              onKeyDown={(e) => handleKeyDown(e, skill.name)}
            >
              {skill.icon && <span className="mr-2">{skill.icon}</span>}
              {skill.name}
              {isSelected && (
                <motion.span 
                  className="ml-2 text-xs opacity-90" 
                  aria-label="selected"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  ✓
                </motion.span>
              )}
            </Badge>
          </motion.div>
          <motion.span 
            className="text-sm text-muted-foreground font-semibold bg-secondary/50 px-3 py-1 rounded-full"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {skill.proficiency}%
          </motion.span>
        </div>
        
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="cursor-help">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Progress
                    value={animatedBars.has(skillKey) ? skill.proficiency : 0}
                    className="h-3 transition-all duration-1000 ease-out bg-muted/50 rounded-full overflow-hidden"
                    data-progress
                    data-target={skill.proficiency}
                    style={{ 
                      "--value": animatedBars.has(skillKey) ? `${skill.proficiency}%` : "0%" 
                    } as React.CSSProperties}
                  />
                </motion.div>
              </div>
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-xs p-4 bg-card/95 backdrop-blur-sm border shadow-xl">
              <p className="text-sm leading-relaxed">{skill.examples}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </motion.div>
    );
  };

  const SkillGroup = ({ group }: { group: SkillGroup }) => (
    <motion.div 
      className="space-y-6 p-6 bg-card/60 backdrop-blur-sm rounded-2xl border border-border/50 hover:border-border transition-all duration-300 hover:shadow-lg"
      variants={groupVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div 
          className={`p-3 rounded-xl bg-gradient-to-r ${group.color} text-white shadow-lg`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.2 }}
        >
          {group.icon}
        </motion.div>
        <h3 className="text-xl font-heading font-bold text-foreground">{group.name}</h3>
      </div>
      <div className="space-y-5">
        {group.skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
          >
            <SkillItem skill={skill} groupName={group.name} groupColor={group.color} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <TooltipProvider>
      <motion.div 
        ref={containerRef} 
        className="w-full max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Header */}
        <motion.div 
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground px-4 py-2 rounded-full text-sm font-medium mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <Code2 className="w-4 h-4" />
            Technical Expertise
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Skills & Technologies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Click on skills to filter projects. Hover over progress bars to see detailed examples and experience.
          </p>
          
          {selectedSkills.size > 0 && (
            <motion.div 
              className="mt-4 inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-bounce-gentle"></span>
              {selectedSkills.size} skill{selectedSkills.size !== 1 ? "s" : ""} selected
            </motion.div>
          )}
        </motion.div>

        {/* Skills Grid */}
        {isMobile ? (
          <Accordion type="multiple" className="w-full space-y-4">
            {skillsData.map((group, index) => (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <AccordionItem 
                  value={group.name} 
                  className="border-2 border-border/50 rounded-2xl bg-card/60 backdrop-blur-sm hover:border-border transition-colors duration-300"
                >
                  <AccordionTrigger className="text-lg font-heading font-bold hover:text-primary px-6 py-4 hover:no-underline">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${group.color} text-white`}>
                        {group.icon}
                      </div>
                      {group.name}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-4 px-6 pb-6">
                    {group.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: skillIndex * 0.05, duration: 0.3 }}
                      >
                        <SkillItem skill={skill} groupName={group.name} groupColor={group.color} />
                      </motion.div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {skillsData.map((group, index) => (
              <motion.div
                key={group.name}
                custom={index}
                variants={groupVariants}
              >
                <SkillGroup group={group} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Stats Section */}
        <motion.div 
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          {[
            { label: "Languages", value: "8+", icon: <Code2 className="w-5 h-5" /> },
            { label: "Frameworks", value: "12+", icon: <Layers className="w-5 h-5" /> },
            { label: "Databases", value: "6+", icon: <Database className="w-5 h-5" /> },
            { label: "Tools", value: "15+", icon: <Wrench className="w-5 h-5" /> }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 bg-card/40 backdrop-blur-sm rounded-xl border border-border/30 hover:border-border/60 transition-all duration-300"
              whileHover={{ y: -4, scale: 1.02 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
            >
              <div className="flex justify-center mb-3">
                <div className="p-3 bg-primary/10 rounded-lg text-primary">
                  {stat.icon}
                </div>
              </div>
              <motion.div 
                className="text-2xl font-bold text-primary mb-1"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{ delay: 1.2 + index * 0.1, duration: 0.5 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </TooltipProvider>
  );
}