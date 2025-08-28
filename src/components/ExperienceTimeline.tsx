"use client"

import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown, Calendar, GraduationCap, Code, Award, ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { motion, useInView } from 'motion/react'

interface TimelineEntry {
  id: string
  type: 'education' | 'project' | 'certification'
  title: string
  subtitle: string
  date: string
  description: string
  accomplishments: string[]
  links?: {
    label: string
    url: string
    type: 'external' | 'github' | 'certificate'
  }[]
  technologies?: string[]
  projectType?: string
  icon?: React.ReactNode
}

const timelineData: TimelineEntry[] = [
  {
    id: 'education-cs',
    type: 'education',
    title: 'Bachelor of Computer Science',
    subtitle: 'University Name',
    date: '2020 - 2024',
    description: 'Comprehensive computer science education with specialization in software engineering, machine learning, and system design.',
    accomplishments: [
      'Graduated Magna Cum Laude with 3.8 GPA',
      'Specialized in Machine Learning and Software Engineering',
      'Completed advanced coursework in Data Structures, Algorithms, and Database Systems',
      'Lead developer for multiple academic projects using modern frameworks',
      'Active member of Computer Science Society and coding competitions'
    ],
    links: [
      { label: 'View Academic Transcript', url: '#', type: 'certificate' }
    ],
    technologies: ['Java', 'Python', 'C++', 'JavaScript', 'SQL', 'React', 'Node.js'],
    icon: <GraduationCap className="w-5 h-5" />
  },
  {
    id: 'naptrap',
    type: 'project',
    title: 'NapTrap - Sleep Tracking App',
    subtitle: 'Founder & Lead Developer',
    date: '2024',
    description: 'Mobile application designed to improve sleep habits by preventing phone usage during designated sleep hours, with comprehensive sleep analytics.',
    accomplishments: [
      'Built cross-platform mobile app using React Native and Expo framework',
      'Implemented real-time sleep monitoring with usage blocking features',
      'Designed intuitive UI/UX focused on habit formation and user engagement',
      'Integrated comprehensive analytics dashboard for sleep pattern insights',
      'Successfully published on both iOS and Android app stores'
    ],
    links: [
      { label: 'View Repository', url: 'https://github.com/shreshthagupta/naptrap', type: 'github' },
      { label: 'Live Demo', url: '#', type: 'external' }
    ],
    technologies: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Redux'],
    projectType: 'Mobile Application',
    icon: <Code className="w-5 h-5" />
  },
  {
    id: 'cognimate',
    type: 'project',
    title: 'CogniMate - AI Study Companion',
    subtitle: 'AI/ML Developer',
    date: '2023',
    description: 'Intelligent study companion that leverages machine learning to adapt to individual learning styles and provide personalized educational content.',
    accomplishments: [
      'Developed adaptive learning algorithms using TensorFlow and scikit-learn',
      'Built responsive web interface with Next.js and modern TypeScript patterns',
      'Integrated natural language processing for automated content analysis and categorization',
      'Implemented personalized study recommendations using collaborative filtering',
      'Achieved 85% user satisfaction rate in beta testing phase'
    ],
    links: [
      { label: 'View Repository', url: 'https://github.com/shreshthagupta/cognimate', type: 'github' },
      { label: 'Try CogniMate', url: '#', type: 'external' }
    ],
    technologies: ['Next.js', 'TypeScript', 'Python', 'TensorFlow', 'OpenAI API', 'PostgreSQL'],
    projectType: 'Web Application',
    icon: <Code className="w-5 h-5" />
  },
  {
    id: 'cert-aws-architect',
    type: 'certification',
    title: 'AWS Certified Solutions Architect',
    subtitle: 'Amazon Web Services - Professional Level',
    date: 'September 2024',
    description: 'Professional-level certification demonstrating expertise in designing distributed systems on AWS platform with focus on security, scalability, and cost optimization.',
    accomplishments: [
      'Demonstrated advanced expertise in designing resilient and scalable architectures',
      'Proficient in AWS core services including EC2, S3, RDS, Lambda, and VPC',
      'Skilled in implementing security best practices and compliance frameworks',
      'Capable of architecting cost-effective solutions for enterprise-level applications',
      'Expertise in disaster recovery, backup strategies, and high availability design'
    ],
    links: [
      { label: 'Verify Certificate', url: 'https://aws.amazon.com/verification', type: 'certificate' }
    ],
    icon: <Award className="w-5 h-5" />
  },
  {
    id: 'cert-react-meta',
    type: 'certification',
    title: 'Meta React Developer Certificate',
    subtitle: 'Meta (Facebook) - Professional Certificate',
    date: 'June 2023',
    description: 'Comprehensive certification program covering advanced React development, modern JavaScript, and professional web development practices.',
    accomplishments: [
      'Mastered advanced React patterns including hooks, context, and performance optimization',
      'Expert in component composition, state management, and modern development workflows',
      'Proficient in testing methodologies using Jest and React Testing Library',
      'Skilled in accessibility standards (WCAG) and responsive design principles',
      'Experienced in deployment strategies and CI/CD pipeline implementation'
    ],
    links: [
      { label: 'View Certificate', url: 'https://coursera.org/verify/professional-cert', type: 'certificate' }
    ],
    icon: <Award className="w-5 h-5" />
  },
  {
    id: 'cert-python-data',
    type: 'certification',
    title: 'Python for Data Science Certificate',
    subtitle: 'IBM - Professional Certificate',
    date: 'March 2023',
    description: 'Specialized certification in Python programming for data science, machine learning, and statistical analysis applications.',
    accomplishments: [
      'Advanced proficiency in Python libraries including Pandas, NumPy, and Matplotlib',
      'Expertise in machine learning with scikit-learn and TensorFlow frameworks',
      'Skilled in data visualization and statistical analysis techniques',
      'Experienced in data cleaning, preprocessing, and feature engineering',
      'Capable of building end-to-end data science pipelines and ML models'
    ],
    links: [
      { label: 'View Certificate', url: 'https://coursera.org/verify/professional-cert', type: 'certificate' }
    ],
    icon: <Award className="w-5 h-5" />
  }
]

type FilterType = 'all' | 'education' | 'project' | 'certification'

const getTypeIcon = (type: string, customIcon?: React.ReactNode) => {
  if (customIcon) return customIcon
  switch (type) {
    case 'education':
      return <GraduationCap className="w-5 h-5" />
    case 'project':
      return <Code className="w-5 h-5" />
    case 'certification':
      return <Award className="w-5 h-5" />
    default:
      return <Calendar className="w-5 h-5" />
  }
}

const getLinkIcon = (linkType: string) => {
  switch (linkType) {
    case 'github':
      return <Github className="w-4 h-4" />
    case 'external':
      return <ExternalLink className="w-4 h-4" />
    case 'certificate':
      return <Award className="w-4 h-4" />
    default:
      return <ArrowUpRight className="w-4 h-4" />
  }
}

interface ExperienceTimelineProps {
  className?: string
}

export default function ExperienceTimeline({ className }: ExperienceTimelineProps) {
  const [filter, setFilter] = useState<FilterType>('all')
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  const filteredData = timelineData.filter(item => 
    filter === 'all' || item.type === filter
  )

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(id)) {
      newExpanded.delete(id)
    } else {
      newExpanded.add(id)
    }
    setExpandedItems(newExpanded)
  }

  const handleProjectCTA = (entry: TimelineEntry) => {
    // Dispatch custom DOM event for ProjectsShowcase modal
    const event = new CustomEvent('openProjectModal', {
      detail: { projectId: entry.id }
    })
    if (typeof window !== 'undefined') {
      window.dispatchEvent(event)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      x: -50,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <div className={className} ref={containerRef}>
      {/* Filter Controls */}
      <motion.div 
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-wrap gap-3 justify-center">
          {(['all', 'education', 'project', 'certification'] as const).map((filterType, index) => (
            <motion.div
              key={filterType}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Button
                variant={filter === filterType ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter(filterType)}
                className={`capitalize transition-all duration-300 hover:scale-105 ${
                  filter === filterType 
                    ? 'bg-primary text-primary-foreground shadow-lg' 
                    : 'hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                {getTypeIcon(filterType)}
                <span className="ml-2">
                  {filterType === 'all' ? 'All' : filterType === 'project' ? 'Projects' : filterType}
                </span>
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Timeline */}
      <motion.div 
        className="relative"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Timeline Line */}
        <motion.div 
          className="absolute left-10 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-primary to-accent/50"
          initial={{ scaleY: 0, originY: 0 }}
          animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
        />

        {/* Timeline Items */}
        <div className="space-y-12">
          {filteredData.map((entry, index) => {
            const isExpanded = expandedItems.has(entry.id)
            
            return (
              <motion.div
                key={entry.id}
                variants={itemVariants}
                className="relative"
              >
                <Collapsible
                  open={isExpanded}
                  onOpenChange={() => toggleExpanded(entry.id)}
                >
                  <div className="relative flex items-start gap-8">
                    {/* Timeline Node */}
                    <motion.div 
                      className="relative z-10 flex-shrink-0"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className={`
                        w-20 h-20 rounded-full border-4 flex items-center justify-center
                        transition-all duration-300
                        ${isExpanded 
                          ? 'bg-primary border-primary text-primary-foreground shadow-xl shadow-primary/25' 
                          : 'bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-primary hover:shadow-lg'
                        }
                      `}>
                        {getTypeIcon(entry.type, entry.icon)}
                      </div>
                      
                      {/* Pulse animation for active items */}
                      {isExpanded && (
                        <motion.div
                          className="absolute inset-0 rounded-full border-4 border-primary/30"
                          animate={{ scale: [1, 1.2, 1], opacity: [0.7, 0, 0.7] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                    </motion.div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <motion.div
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Card className={`
                          transition-all duration-300 cursor-pointer
                          ${isExpanded 
                            ? 'shadow-xl border-primary/20 bg-card/80 backdrop-blur-sm' 
                            : 'hover:shadow-lg hover:border-primary/20 hover:-translate-y-1'
                          }
                        `}>
                          <CollapsibleTrigger asChild>
                            <button 
                              className="w-full text-left focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
                              aria-expanded={isExpanded}
                              aria-controls={`timeline-content-${entry.id}`}
                            >
                              <CardContent className="p-8">
                                <div className="flex items-start justify-between gap-4">
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                      <Badge 
                                        variant="secondary" 
                                        className={`text-xs font-medium capitalize transition-colors ${
                                          entry.type === 'education' ? 'bg-blue-100 text-blue-800' :
                                          entry.type === 'project' ? 'bg-green-100 text-green-800' :
                                          'bg-purple-100 text-purple-800'
                                        }`}
                                      >
                                        {entry.type}
                                      </Badge>
                                      {entry.projectType && (
                                        <Badge 
                                          variant="outline" 
                                          className="text-xs border-accent text-accent-foreground"
                                        >
                                          {entry.projectType}
                                        </Badge>
                                      )}
                                    </div>
                                    <h3 className="font-heading text-xl font-bold mb-2 text-foreground">
                                      {entry.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground mb-3 font-medium">
                                      {entry.subtitle}
                                    </p>
                                    <p className="text-sm text-foreground leading-relaxed">
                                      {entry.description}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-3 flex-shrink-0">
                                    <span className="text-sm text-muted-foreground font-semibold bg-secondary/50 px-3 py-1 rounded-full">
                                      {entry.date}
                                    </span>
                                    <motion.div
                                      animate={{ rotate: isExpanded ? 180 : 0 }}
                                      transition={{ duration: 0.3 }}
                                    >
                                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                                    </motion.div>
                                  </div>
                                </div>
                              </CardContent>
                            </button>
                          </CollapsibleTrigger>

                          <CollapsibleContent 
                            id={`timeline-content-${entry.id}`}
                            className="overflow-hidden"
                          >
                            <motion.div 
                              className="px-8 pb-8 border-t border-border/50"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="pt-6 space-y-6">
                                {/* Accomplishments */}
                                <div>
                                  <h4 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                                    Key Accomplishments
                                  </h4>
                                  <ul className="space-y-3">
                                    {entry.accomplishments.map((accomplishment, i) => (
                                      <motion.li 
                                        key={i} 
                                        className="text-sm text-muted-foreground flex items-start gap-3"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1, duration: 0.3 }}
                                      >
                                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        {accomplishment}
                                      </motion.li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Technologies */}
                                {entry.technologies && (
                                  <div>
                                    <h4 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                                      Technologies & Skills
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                      {entry.technologies.map((tech, i) => (
                                        <motion.div
                                          key={tech}
                                          initial={{ opacity: 0, scale: 0.8 }}
                                          animate={{ opacity: 1, scale: 1 }}
                                          transition={{ delay: i * 0.05, duration: 0.2 }}
                                        >
                                          <Badge 
                                            variant="outline" 
                                            className="text-xs hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                                          >
                                            {tech}
                                          </Badge>
                                        </motion.div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                {/* Links and Actions */}
                                <div className="flex items-center justify-between pt-4 border-t border-border/30">
                                  <div className="flex flex-wrap gap-3">
                                    {entry.links?.map((link, i) => (
                                      <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                      >
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          className="h-9 text-xs gap-2 hover:bg-accent hover:text-accent-foreground"
                                          asChild
                                        >
                                          <a 
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                          >
                                            {getLinkIcon(link.type)}
                                            {link.label}
                                          </a>
                                        </Button>
                                      </motion.div>
                                    ))}
                                  </div>

                                  {/* Project CTA */}
                                  {entry.type === 'project' && (
                                    <motion.div
                                      whileHover={{ scale: 1.05 }}
                                      whileTap={{ scale: 0.95 }}
                                    >
                                      <Button 
                                        size="sm"
                                        onClick={() => handleProjectCTA(entry)}
                                        className="h-9 text-xs gap-2 bg-primary hover:bg-primary/90"
                                      >
                                        See Project Details
                                        <ArrowUpRight className="w-3 h-3" />
                                      </Button>
                                    </motion.div>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          </CollapsibleContent>
                        </Card>
                      </motion.div>
                    </div>
                  </div>
                </Collapsible>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}