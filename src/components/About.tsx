import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Rocket, Users } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '3+', label: 'Years Experience' },
    { number: '20+', label: 'Happy Clients' },
    { number: '100%', label: 'Dedication' },
  ];

  const highlights = [
    {
      icon: Code2,
      title: 'Full-Stack Development',
      description: 'Proficient in modern web technologies including React, Node.js, TypeScript, and Python.'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Creating intuitive and visually appealing interfaces with a focus on user experience.'
    },
    {
      icon: Rocket,
      title: '3D & Animation',
      description: 'Specialized in Three.js, Framer Motion, and creating immersive interactive experiences.'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Strong communication skills and experience working in agile development environments.'
    },
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background-secondary to-background opacity-90" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          {/* Section header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary font-medium mb-4">
              About Me
            </span>
            <h2 className="text-4xl md:text-6xl font-bold font-orbitron mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Passionate About Innovation
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I'm a creative developer who loves building exceptional digital experiences. 
              With a background in both development and design, I bridge the gap between 
              technical excellence and creative vision.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold font-orbitron mb-4">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                Started my journey as a self-taught developer with a passion for creating 
                beautiful, functional web applications. Over the years, I've worked with 
                startups and established companies, helping them bring their digital visions to life.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in React ecosystem, Three.js for 3D experiences, and modern 
                UI/UX design principles. My goal is to create applications that not only 
                look great but also provide exceptional user experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, 
                contributing to open-source projects, or sharing knowledge with the 
                developer community through blogs and talks.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    variants={itemVariants}
                    className="text-center p-4 bg-card/30 backdrop-blur-sm border border-border/30 rounded-lg"
                    whileHover={{ scale: 1.05, y: -2 }}
                  >
                    <div className="text-2xl font-bold font-orbitron text-primary mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Highlights */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold font-orbitron mb-6">What I Bring</h3>
              {highlights.map((highlight, index) => {
                const IconComponent = highlight.icon;
                return (
                  <motion.div
                    key={highlight.title}
                    variants={itemVariants}
                    className="flex items-start gap-4 p-4 bg-card/30 backdrop-blur-sm border border-border/30 rounded-lg hover:bg-card/50 transition-all duration-300"
                    whileHover={{ scale: 1.02, x: 10 }}
                  >
                    <div className="flex-shrink-0 p-3 bg-primary/10 border border-primary/20 rounded-lg">
                      <IconComponent size={24} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold font-orbitron mb-2">{highlight.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          {/* Tech stack preview */}
          <motion.div variants={itemVariants} className="text-center">
            <h3 className="text-xl font-semibold font-orbitron mb-8">Technologies I Love Working With</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                'React', 'TypeScript', 'Three.js', 'Framer Motion', 'Node.js', 
                'Python', 'Tailwind CSS', 'Next.js', 'MongoDB', 'PostgreSQL'
              ].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary font-medium text-sm cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;