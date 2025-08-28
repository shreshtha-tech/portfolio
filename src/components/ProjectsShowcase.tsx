"use client"

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { 
  ExternalLink, 
  Github, 
  ChevronLeft, 
  ChevronRight, 
  Play,
  Filter,
  ArrowUpDown,
  Calendar,
  User,
  Send,
  X,
  Sparkles
} from 'lucide-react'
import { toast } from 'sonner'
import { motion, useInView, useAnimation } from 'motion/react'

type ProjectCategory = 'All' | 'Backend' | 'Fullstack' | 'ML'

interface Project {
  id: string
  title: string
  tagline: string
  category: ProjectCategory
  tags: string[]
  thumbnail: string
  year: number
  role: string
  githubUrl?: string
  liveUrl?: string
  description: string
  responsibilities: string[]
  techStack: string[]
  screenshots: string[]
  demoVideo?: string
  featured?: boolean
}

const mockProjects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    tagline: 'Full-stack marketplace with real-time features',
    category: 'Fullstack',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    thumbnail: '/api/placeholder/300/200',
    year: 2024,
    role: 'Lead Developer',
    githubUrl: '#',
    liveUrl: '#',
    description: 'A comprehensive e-commerce platform built with modern technologies, featuring real-time inventory management, secure payment processing, and advanced analytics.',
    responsibilities: [
      'Designed and implemented the entire frontend architecture',
      'Built RESTful APIs with Node.js and Express',
      'Implemented real-time features using WebSocket connections',
      'Integrated payment gateways and security measures'
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe', 'AWS'],
    screenshots: ['/api/placeholder/800/600', '/api/placeholder/800/600', '/api/placeholder/800/600'],
    demoVideo: '/api/placeholder/800/600',
    featured: true
  },
  {
    id: '2',
    title: 'ML Image Classifier',
    tagline: 'Computer vision model for medical diagnosis',
    category: 'ML',
    tags: ['Python', 'TensorFlow', 'OpenCV'],
    thumbnail: '/api/placeholder/300/200',
    year: 2023,
    role: 'ML Engineer',
    githubUrl: '#',
    description: 'Advanced machine learning model for medical image classification with 95% accuracy rate.',
    responsibilities: [
      'Developed CNN architecture for image classification',
      'Preprocessed and augmented medical imaging datasets',
      'Optimized model performance and deployment pipeline',
      'Created API endpoints for model inference'
    ],
    techStack: ['Python', 'TensorFlow', 'OpenCV', 'FastAPI', 'Docker'],
    screenshots: ['/api/placeholder/800/600', '/api/placeholder/800/600'],
    featured: true
  },
  {
    id: '3',
    title: 'API Gateway Service',
    tagline: 'Scalable microservices architecture',
    category: 'Backend',
    tags: ['Go', 'Docker', 'Kubernetes'],
    thumbnail: '/api/placeholder/300/200',
    year: 2024,
    role: 'Backend Architect',
    githubUrl: '#',
    description: 'High-performance API gateway handling millions of requests per day with advanced routing and authentication.',
    responsibilities: [
      'Architected scalable microservices infrastructure',
      'Implemented rate limiting and authentication middleware',
      'Set up monitoring and logging systems',
      'Optimized for high availability and performance'
    ],
    techStack: ['Go', 'Docker', 'Kubernetes', 'Redis', 'Prometheus', 'Grafana'],
    screenshots: ['/api/placeholder/800/600', '/api/placeholder/800/600']
  },
  {
    id: '4',
    title: 'Real-time Analytics Dashboard',
    tagline: 'Interactive data visualization platform',
    category: 'Fullstack',
    tags: ['Vue.js', 'Python', 'WebSocket'],
    thumbnail: '/api/placeholder/300/200',
    year: 2023,
    role: 'Full-stack Developer',
    githubUrl: '#',
    liveUrl: '#',
    description: 'Real-time analytics dashboard with interactive charts and live data streaming capabilities.',
    responsibilities: [
      'Built responsive Vue.js frontend with modern UI/UX',
      'Implemented real-time data streaming with WebSockets',
      'Created efficient data processing backend',
      'Designed interactive chart components'
    ],
    techStack: ['Vue.js', 'Python', 'FastAPI', 'WebSocket', 'Chart.js', 'MongoDB'],
    screenshots: ['/api/placeholder/800/600', '/api/placeholder/800/600']
  }
]

export default function ProjectsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All')
  const [sortBy, setSortBy] = useState<'year' | 'title'>('year')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [currentScreenshot, setCurrentScreenshot] = useState(0)
  const [showDemoRequest, setShowDemoRequest] = useState(false)
  const [demoForm, setDemoForm] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const controlsRef = useRef<HTMLDivElement>(null)
  const controls = useAnimation()
  const isInView = useInView(gridRef, { once: true, margin: "-100px" })
  const controlsInView = useInView(controlsRef, { once: true })

  const categories: ProjectCategory[] = ['All', 'Backend', 'Fullstack', 'ML']

  const filteredProjects = mockProjects
    .filter(project => selectedCategory === 'All' || project.category === selectedCategory)
    .sort((a, b) => {
      if (sortBy === 'year') return b.year - a.year
      return a.title.localeCompare(b.title)
    })

  useEffect(() => {
    if (isInView) {
      controls.start(i => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { 
          delay: i * 0.1, 
          duration: 0.6, 
          ease: [0.22, 1, 0.36, 1]
        }
      }))
    }
  }, [filteredProjects, controls, isInView])

  const nextScreenshot = () => {
    if (selectedProject) {
      setCurrentScreenshot((prev) => 
        (prev + 1) % selectedProject.screenshots.length
      )
    }
  }

  const prevScreenshot = () => {
    if (selectedProject) {
      setCurrentScreenshot((prev) => 
        prev === 0 ? selectedProject.screenshots.length - 1 : prev - 1
      )
    }
  }

  const handleDemoRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Validate form
      if (!demoForm.name || !demoForm.email || !demoForm.message) {
        toast.error('Please fill in all required fields')
        return
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(demoForm.email)) {
        toast.error('Please enter a valid email address')
        return
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success('Demo request submitted successfully!')
      setDemoForm({ name: '', email: '', company: '', message: '' })
      setShowDemoRequest(false)
    } catch (error) {
      toast.error('Failed to submit demo request. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const sanitizeText = (text: string) => {
    return text.replace(/[<>]/g, '')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const controlVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <div className="w-full">
      {/* Controls */}
      <motion.div 
        ref={controlsRef}
        className="mb-12 space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate={controlsInView ? "visible" : "hidden"}
      >
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center"
          variants={controlVariants}
        >
          {/* Filter Chips */}
          <div className="flex gap-3 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto">
            {categories.map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={controlsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap flex-shrink-0 gap-2 rounded-full px-6 py-2 font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                      : 'hover:bg-accent hover:text-accent-foreground hover:shadow-md'
                  }`}
                >
                  <Filter className="w-4 h-4" />
                  {category}
                  {category !== 'All' && (
                    <Badge variant="secondary" className="ml-1 text-xs">
                      {mockProjects.filter(p => p.category === category).length}
                    </Badge>
                  )}
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Sort Control */}
          <motion.div
            variants={controlVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortBy(sortBy === 'year' ? 'title' : 'year')}
              className="flex-shrink-0 gap-2 rounded-full px-6 py-2 font-medium hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              <ArrowUpDown className="w-4 h-4" />
              Sort by {sortBy === 'year' ? 'Year' : 'Name'}
            </Button>
          </motion.div>
        </motion.div>

        {/* Featured Projects Indicator */}
        {selectedCategory === 'All' && (
          <motion.div 
            className="flex items-center gap-2 text-sm text-muted-foreground"
            variants={controlVariants}
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Featuring {mockProjects.filter(p => p.featured).length} highlighted projects</span>
          </motion.div>
        )}
      </motion.div>

      {/* Projects Grid */}
      <motion.div 
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            custom={index}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={controls}
            whileHover={{ 
              y: -12, 
              scale: 1.03,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            className="relative"
          >
            {/* Featured Badge */}
            {project.featured && (
              <motion.div
                className="absolute -top-2 -right-2 z-10"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: index * 0.1 + 0.5, duration: 0.5, type: "spring" }}
              >
                <div className="bg-gradient-to-r from-accent to-primary text-accent-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Featured
                </div>
              </motion.div>
            )}

            <Card className="group cursor-pointer transition-all duration-500 hover:shadow-2xl bg-card/80 backdrop-blur-sm h-full border-2 border-border/50 hover:border-primary/30 overflow-hidden">
              <CardHeader className="pb-4 relative">
                <div className="aspect-video relative overflow-hidden rounded-xl mb-6 bg-gradient-to-br from-muted/50 to-muted shadow-inner">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Hover Overlay */}
                  <motion.div 
                    className="absolute inset-0 bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                    whileHover={{ backgroundColor: "rgba(0,0,0,0.1)" }}
                  >
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      className="text-white font-semibold bg-primary/80 backdrop-blur-sm px-4 py-2 rounded-full"
                    >
                      View Details
                    </motion.div>
                  </motion.div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge 
                      variant="secondary" 
                      className={`text-xs font-medium capitalize ${
                        project.category === 'Backend' ? 'bg-blue-100 text-blue-800' :
                        project.category === 'Fullstack' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}
                    >
                      {project.category}
                    </Badge>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {project.year}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {sanitizeText(project.role)}
                      </div>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl font-heading group-hover:text-primary transition-colors duration-300">
                    {sanitizeText(project.title)}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {sanitizeText(project.tagline)}
                  </p>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.slice(0, 3).map((tag, tagIndex) => (
                    <motion.div
                      key={tag}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: tagIndex * 0.05, duration: 0.3 }}
                    >
                      <Badge 
                        variant="outline" 
                        className="text-xs hover:bg-accent hover:text-accent-foreground transition-colors duration-200"
                      >
                        {sanitizeText(tag)}
                      </Badge>
                    </motion.div>
                  ))}
                  {project.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs bg-muted">
                      +{project.tags.length - 3} more
                    </Badge>
                  )}
                </div>

                <div className="flex gap-3">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1"
                  >
                    <Button
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium rounded-lg transition-all duration-200"
                    >
                      View Details
                    </Button>
                  </motion.div>
                  
                  {project.githubUrl && (
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          if (typeof window !== 'undefined') {
                            window.open(project.githubUrl, '_blank', 'noopener,noreferrer')
                          }
                        }}
                        className="hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                      >
                        <Github className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  )}
                  
                  {project.liveUrl && (
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          if (typeof window !== 'undefined') {
                            window.open(project.liveUrl, '_blank', 'noopener,noreferrer')
                          }
                        }}
                        className="hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => {
        setSelectedProject(null)
        setCurrentScreenshot(0)
        setShowDemoRequest(false)
      }}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-card/95 backdrop-blur-md border-2">
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <DialogHeader className="pb-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <DialogTitle className="text-3xl font-heading mb-3 text-foreground">
                      {sanitizeText(selectedProject.title)}
                    </DialogTitle>
                    <p className="text-lg text-muted-foreground">
                      {sanitizeText(selectedProject.tagline)}
                    </p>
                  </div>
                  {selectedProject.featured && (
                    <Badge className="bg-gradient-to-r from-accent to-primary text-accent-foreground">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  )}
                </div>
              </DialogHeader>

              <div className="space-y-8 mt-8">
                {/* Demo Video/Screenshot Carousel */}
                <div className="relative">
                  <Tabs defaultValue="screenshots" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6">
                      <TabsTrigger value="screenshots">Screenshots</TabsTrigger>
                      <TabsTrigger value="demo" disabled={!selectedProject.demoVideo}>
                        Demo
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="screenshots" className="mt-4">
                      <div className="relative aspect-video bg-muted rounded-xl overflow-hidden shadow-lg">
                        <img
                          src={selectedProject.screenshots[currentScreenshot]}
                          alt={`Screenshot ${currentScreenshot + 1}`}
                          className="w-full h-full object-cover"
                        />
                        
                        {selectedProject.screenshots.length > 1 && (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm hover:bg-background"
                              onClick={prevScreenshot}
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-sm hover:bg-background"
                              onClick={nextScreenshot}
                            >
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                            
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                              {selectedProject.screenshots.map((_, index) => (
                                <button
                                  key={index}
                                  className={`w-2 h-2 rounded-full transition-colors ${
                                    index === currentScreenshot ? 'bg-primary' : 'bg-background/60'
                                  }`}
                                  onClick={() => setCurrentScreenshot(index)}
                                />
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </TabsContent>
                    
                    {selectedProject.demoVideo && (
                      <TabsContent value="demo" className="mt-4">
                        <div className="relative aspect-video bg-muted rounded-xl overflow-hidden shadow-lg">
                          <img
                            src={selectedProject.demoVideo}
                            alt="Demo"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Button size="lg" className="rounded-full shadow-xl">
                              <Play className="w-6 h-6 mr-2" />
                              Play Demo
                            </Button>
                          </div>
                        </div>
                      </TabsContent>
                    )}
                  </Tabs>
                </div>

                {/* Project Details */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-heading text-xl mb-3 text-foreground">Overview</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {sanitizeText(selectedProject.description)}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-heading text-xl mb-3 text-foreground">Key Responsibilities</h3>
                      <ul className="space-y-2">
                        {selectedProject.responsibilities.map((responsibility, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex">
                            <span className="mr-3 text-primary">•</span>
                            <span>{sanitizeText(responsibility)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-heading text-xl mb-3 text-foreground">Tech Stack</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.techStack.map((tech) => (
                          <Badge key={tech} variant="outline" className="hover:bg-accent hover:text-accent-foreground transition-colors">
                            {sanitizeText(tech)}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-heading text-xl mb-3 text-foreground">Project Info</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Year:</span>
                          <span className="font-medium">{selectedProject.year}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Role:</span>
                          <span className="font-medium">{sanitizeText(selectedProject.role)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Category:</span>
                          <span className="font-medium">{selectedProject.category}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Demo Request Form */}
                {showDemoRequest && (
                  <motion.div 
                    className="border rounded-xl p-6 bg-secondary/30 backdrop-blur-sm"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-heading text-xl text-foreground">Request Demo Access</h3>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setShowDemoRequest(false)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <form onSubmit={handleDemoRequest} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name *</Label>
                          <Input
                            id="name"
                            value={demoForm.name}
                            onChange={(e) => setDemoForm(prev => ({ ...prev, name: e.target.value }))}
                            required
                            className="bg-background/50"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={demoForm.email}
                            onChange={(e) => setDemoForm(prev => ({ ...prev, email: e.target.value }))}
                            required
                            className="bg-background/50"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="company">Company</Label>
                        <Input
                          id="company"
                          value={demoForm.company}
                          onChange={(e) => setDemoForm(prev => ({ ...prev, company: e.target.value }))}
                          className="bg-background/50"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          rows={3}
                          value={demoForm.message}
                          onChange={(e) => setDemoForm(prev => ({ ...prev, message: e.target.value }))}
                          placeholder="Tell me about your use case and what you'd like to see in the demo..."
                          required
                          className="bg-background/50"
                        />
                      </div>
                      
                      <Button type="submit" disabled={isSubmitting} className="w-full">
                        {isSubmitting ? (
                          <>Submitting...</>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Request Demo
                          </>
                        )}
                      </Button>
                    </form>
                  </motion.div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-border/50">
                  {!showDemoRequest && (
                    <Button onClick={() => setShowDemoRequest(true)} className="gap-2">
                      <Sparkles className="w-4 h-4" />
                      Request Demo
                    </Button>
                  )}
                  
                  {selectedProject.githubUrl && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          window.open(selectedProject.githubUrl, '_blank', 'noopener,noreferrer')
                        }
                      }}
                      className="gap-2"
                    >
                      <Github className="w-4 h-4" />
                      View Source
                    </Button>
                  )}
                  
                  {selectedProject.liveUrl && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        if (typeof window !== 'undefined') {
                          window.open(selectedProject.liveUrl, '_blank', 'noopener,noreferrer')
                        }
                      }}
                      className="gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}