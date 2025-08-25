import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Box, Sphere } from '@react-three/drei';
import { 
  Code2, 
  Palette, 
  Database, 
  Globe, 
  Smartphone, 
  Cpu,
  Layers,
  Zap
} from 'lucide-react';

const FloatingIcon = ({ position, color }: { position: [number, number, number], color: string }) => {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

const Skills3D = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      
      <FloatingIcon position={[-2, 1, 0]} color="#60a5fa" />
      <FloatingIcon position={[2, -1, 0]} color="#c084fc" />
      <FloatingIcon position={[0, 1.5, -1]} color="#34d399" />
      <FloatingIcon position={[-1, -1.5, 1]} color="#f472b6" />
      
      <Sphere args={[0.1, 32, 32]} position={[1.5, 1, 0.5]}>
        <meshStandardMaterial color="#fbbf24" />
      </Sphere>
      <Sphere args={[0.15, 32, 32]} position={[-1.8, 0.5, -0.5]}>
        <meshStandardMaterial color="#ef4444" />
      </Sphere>
    </Canvas>
  );
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1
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

  const skillCategories = [
    {
      icon: Code2,
      title: 'Frontend Development',
      skills: ['React', 'TypeScript', 'Next.js', 'Vue.js', 'Svelte'],
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    {
      icon: Database,
      title: 'Backend Development',
      skills: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Redis'],
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20'
    },
    {
      icon: Palette,
      title: 'Design & Animation',
      skills: ['Framer Motion', 'Three.js', 'GSAP', 'Figma', 'Adobe CC'],
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20'
    },
    {
      icon: Globe,
      title: 'Web Technologies',
      skills: ['HTML5', 'CSS3', 'Tailwind', 'Sass', 'Webpack'],
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      skills: ['React Native', 'Expo', 'Flutter', 'PWA', 'Capacitor'],
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20'
    },
    {
      icon: Cpu,
      title: 'DevOps & Tools',
      skills: ['Docker', 'AWS', 'Vercel', 'Git', 'CI/CD'],
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20'
    }
  ];

  const expertiseAreas = [
    {
      icon: Layers,
      title: 'Full-Stack Architecture',
      description: 'End-to-end application development with scalable, maintainable code',
      progress: 95
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'User-centered design with focus on accessibility and usability',
      progress: 90
    },
    {
      icon: Zap,
      title: '3D & Animations',
      description: 'Interactive 3D experiences and smooth micro-interactions',
      progress: 85
    },
    {
      icon: Globe,
      title: 'Performance Optimization',
      description: 'Fast, responsive applications with optimal user experience',
      progress: 92
    }
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background to-background-secondary" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-7xl mx-auto"
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent font-medium mb-4">
              Skills & Expertise
            </span>
            <h2 className="text-4xl md:text-6xl font-bold font-orbitron mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Technical Arsenal
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A comprehensive toolkit for creating exceptional digital experiences, 
              from concept to deployment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Skills Grid */}
            <div className="space-y-8">
              <motion.h3 
                variants={itemVariants}
                className="text-2xl font-bold font-orbitron mb-6"
              >
                Technical Skills
              </motion.h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skillCategories.map((category, index) => {
                  const IconComponent = category.icon;
                  return (
                    <motion.div
                      key={category.title}
                      variants={itemVariants}
                      className={`skill-card group ${category.bgColor} ${category.borderColor}`}
                      whileHover={{ 
                        scale: 1.05, 
                        rotateY: 5,
                        rotateX: 5
                      }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div className={`p-3 ${category.bgColor} ${category.borderColor} border rounded-lg mb-4 inline-block`}>
                        <IconComponent size={24} className={category.color} />
                      </div>
                      
                      <h4 className={`font-semibold font-orbitron mb-3 ${category.color}`}>
                        {category.title}
                      </h4>
                      
                      <div className="flex flex-wrap gap-2">
                        {category.skills.map((skill, skillIndex) => (
                          <motion.span
                            key={skill}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                            transition={{ delay: 0.5 + index * 0.1 + skillIndex * 0.05 }}
                            className="px-2 py-1 bg-background/50 border border-border/30 rounded text-xs font-medium"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* 3D Skills Visualization */}
            <motion.div 
              variants={itemVariants}
              className="h-[600px] rounded-2xl overflow-hidden border border-border/30 bg-card/20 backdrop-blur-sm"
            >
              <Skills3D />
            </motion.div>
          </div>

          {/* Expertise Areas */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h3 className="text-2xl font-bold font-orbitron text-center mb-8">
              Core Expertise
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {expertiseAreas.map((area, index) => {
                const IconComponent = area.icon;
                return (
                  <motion.div
                    key={area.title}
                    variants={itemVariants}
                    className="p-6 bg-card/30 backdrop-blur-sm border border-border/30 rounded-xl hover:bg-card/50 transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                        <IconComponent size={24} className="text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold font-orbitron">{area.title}</h4>
                        <span className="text-sm text-primary font-medium">{area.progress}%</span>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-4">
                      {area.description}
                    </p>
                    
                    <div className="w-full bg-border/30 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-primary h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${area.progress}%` } : { width: 0 }}
                        transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;