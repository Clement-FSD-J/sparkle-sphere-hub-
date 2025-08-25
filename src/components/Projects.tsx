import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  const projects = [
    {
      id: 1,
      title: 'Neural Network Visualizer',
      description: 'Interactive 3D visualization of neural networks built with Three.js and React. Features real-time training visualization and customizable network architectures.',
      longDescription: 'A comprehensive educational tool that helps students and researchers understand neural network architectures through interactive 3D visualizations. Built with React, Three.js, and TensorFlow.js, it provides real-time training visualization, customizable layer configurations, and performance metrics.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Three.js', 'TensorFlow.js', 'TypeScript', 'WebGL'],
      category: '3D Visualization',
      github: 'https://github.com/alexchen/neural-viz',
      demo: 'https://neural-viz.alexchen.dev',
      featured: true
    },
    {
      id: 2,
      title: 'E-Commerce Analytics Dashboard',
      description: 'Full-stack analytics platform with real-time data visualization, built with Next.js, PostgreSQL, and Chart.js for comprehensive business insights.',
      longDescription: 'Enterprise-grade analytics dashboard providing real-time insights into e-commerce performance. Features include sales forecasting, customer behavior analysis, inventory optimization, and automated reporting with advanced data visualization.',
      image: '/api/placeholder/600/400',
      technologies: ['Next.js', 'PostgreSQL', 'Chart.js', 'Node.js', 'Tailwind CSS'],
      category: 'Full-Stack Web',
      github: 'https://github.com/alexchen/ecommerce-dashboard',
      demo: 'https://dashboard.alexchen.dev',
      featured: true
    },
    {
      id: 3,
      title: 'Mobile Fitness Tracker',
      description: 'React Native app with AI-powered workout recommendations, social features, and comprehensive health metrics tracking.',
      longDescription: 'Cross-platform mobile application that revolutionizes fitness tracking with AI-powered personalized workout recommendations, social challenges, progress tracking, and integration with popular health apps and wearables.',
      image: '/api/placeholder/600/400',
      technologies: ['React Native', 'Expo', 'Firebase', 'TensorFlow Lite', 'Redux'],
      category: 'Mobile App',
      github: 'https://github.com/alexchen/fitness-tracker',
      demo: 'https://apps.apple.com/fitness-tracker',
      featured: false
    },
    {
      id: 4,
      title: 'Collaborative Design Tool',
      description: 'Real-time collaborative design platform with vector editing, team workspaces, and version control for creative professionals.',
      longDescription: 'Cloud-based collaborative design platform enabling teams to work together in real-time on vector graphics, with features like live cursors, comment system, version history, and seamless export to popular design formats.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'WebRTC', 'Socket.io', 'Canvas API', 'MongoDB'],
      category: 'Web App',
      github: 'https://github.com/alexchen/design-collab',
      demo: 'https://design.alexchen.dev',
      featured: true
    },
    {
      id: 5,
      title: 'Blockchain Portfolio Tracker',
      description: 'Cryptocurrency portfolio management with DeFi integration, automated tax reporting, and advanced market analysis.',
      longDescription: 'Comprehensive cryptocurrency portfolio management platform with multi-wallet support, DeFi protocol integration, automated tax reporting, advanced charting, and real-time market analysis across multiple blockchain networks.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Web3.js', 'Node.js', 'GraphQL', 'PostgreSQL'],
      category: 'Blockchain',
      github: 'https://github.com/alexchen/crypto-tracker',
      demo: 'https://crypto.alexchen.dev',
      featured: false
    },
    {
      id: 6,
      title: 'AI Content Generator',
      description: 'Machine learning powered content creation platform with natural language processing and automated optimization.',
      longDescription: 'AI-powered platform that generates high-quality content for blogs, social media, and marketing campaigns. Features include SEO optimization, brand voice adaptation, multi-language support, and performance analytics.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'FastAPI', 'Transformers', 'React', 'OpenAI API'],
      category: 'AI/ML',
      github: 'https://github.com/alexchen/ai-content',
      demo: 'https://content.alexchen.dev',
      featured: false
    }
  ];

  const categories = ['All', 'Full-Stack Web', '3D Visualization', 'Mobile App', 'Web App', 'Blockchain', 'AI/ML'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background-secondary to-background" />
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/20 rounded-full text-secondary font-medium mb-4">
              Portfolio
            </span>
            <h2 className="text-4xl md:text-6xl font-bold font-orbitron mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A showcase of innovative solutions, from 3D visualizations to full-stack applications, 
              each built with attention to detail and cutting-edge technologies.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/30'
                    : 'bg-card/50 border border-border/50 text-muted-foreground hover:bg-card hover:text-foreground'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                layoutId={`project-${project.id}`}
                className={`project-card group cursor-pointer ${
                  project.featured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(project.id)}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 h-48 md:h-64">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Eye size={48} className="text-primary/50" />
                  </div>
                  
                  {project.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                      Featured
                    </div>
                  )}
                  
                  <div className="absolute top-4 right-4 px-3 py-1 bg-background/80 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
                    {project.category}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold font-orbitron mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-primary/10 border border-primary/20 text-primary text-xs font-medium rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-muted/50 text-muted-foreground text-xs font-medium rounded">
                        +{project.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-background/50 border border-border/50 text-foreground text-sm font-medium rounded-lg hover:bg-background transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={16} />
                      Code
                    </motion.a>
                    
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-lg hover:bg-primary-glow transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={16} />
                      Demo
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Project Detail Modal */}
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                layoutId={`project-${selectedProject}`}
                className="max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const project = projects.find(p => p.id === selectedProject);
                  if (!project) return null;
                  
                  return (
                    <div className="p-8">
                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h3 className="text-3xl font-bold font-orbitron mb-2">{project.title}</h3>
                          <span className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-sm font-medium rounded-full">
                            {project.category}
                          </span>
                        </div>
                        <button
                          onClick={() => setSelectedProject(null)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors"
                        >
                          ✕
                        </button>
                      </div>
                      
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {project.longDescription}
                      </p>
                      
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-sm font-medium rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex gap-4">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline flex items-center gap-2"
                        >
                          <Github size={20} />
                          View Code
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-hero flex items-center gap-2"
                        >
                          <ExternalLink size={20} />
                          Live Demo
                        </a>
                      </div>
                    </div>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div variants={itemVariants} className="text-center mt-16">
            <p className="text-muted-foreground mb-6">
              Want to see more projects or discuss a collaboration?
            </p>
            <motion.button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-hero"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;