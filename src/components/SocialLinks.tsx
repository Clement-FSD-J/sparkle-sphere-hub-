import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Youtube, 
  Facebook,
  Code2,
  Trophy,
  Zap
} from 'lucide-react';

const FloatingLogo = ({ position, rotation, color }: any) => {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};

const Social3D = () => {
  return (
    <Canvas camera={{ position: [0, 0, 8] }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      
      <FloatingLogo position={[-2, 1, 0]} rotation={[0, 0, 0]} color="#60a5fa" />
      <FloatingLogo position={[2, -1, 1]} rotation={[0, Math.PI/4, 0]} color="#c084fc" />
      <FloatingLogo position={[0, 2, -1]} rotation={[Math.PI/4, 0, 0]} color="#34d399" />
      <FloatingLogo position={[-1, -2, 0]} rotation={[0, Math.PI/3, Math.PI/4]} color="#f472b6" />
      <FloatingLogo position={[1.5, 0, 2]} rotation={[Math.PI/6, Math.PI/2, 0]} color="#fbbf24" />
      
      <OrbitControls 
        enableZoom={false} 
        autoRotate 
        autoRotateSpeed={0.5}
        enablePan={false}
      />
    </Canvas>
  );
};

const SocialLinks = () => {
  const socialPlatforms = [
    {
      icon: Github,
      name: 'GitHub',
      handle: '@alexchen',
      description: 'Open source projects and contributions',
      href: 'https://github.com/alexchen',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      hoverColor: 'hover:border-primary/50'
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      handle: '@alexchen-dev',
      description: 'Professional network and career updates',
      href: 'https://linkedin.com/in/alexchen-dev',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      hoverColor: 'hover:border-primary/50'
    },
    {
      icon: Twitter,
      name: 'Twitter',
      handle: '@alexchen_dev',
      description: 'Tech insights and industry discussions',
      href: 'https://twitter.com/alexchen_dev',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20',
      hoverColor: 'hover:border-secondary/50'
    },
    {
      icon: Instagram,
      name: 'Instagram',
      handle: '@alexchen.codes',
      description: 'Behind-the-scenes coding life',
      href: 'https://instagram.com/alexchen.codes',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20',
      hoverColor: 'hover:border-accent/50'
    },
    {
      icon: Youtube,
      name: 'YouTube',
      handle: '@AlexChenDev',
      description: 'Coding tutorials and project walkthroughs',
      href: 'https://youtube.com/@AlexChenDev',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20',
      hoverColor: 'hover:border-secondary/50'
    },
    {
      icon: Facebook,
      name: 'Facebook',
      handle: 'Alex Chen',
      description: 'Personal updates and community engagement',
      href: 'https://facebook.com/alexchen.developer',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      hoverColor: 'hover:border-primary/50'
    }
  ];

  const codingPlatforms = [
    {
      icon: Code2,
      name: 'LeetCode',
      handle: 'alexchen_dev',
      description: 'Algorithm and data structure solutions',
      href: 'https://leetcode.com/alexchen_dev',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20',
      stats: '500+ Problems Solved'
    },
    {
      icon: Trophy,
      name: 'HackerRank',
      handle: 'alexchen_coder',
      description: 'Competitive programming challenges',
      href: 'https://hackerrank.com/alexchen_coder',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      stats: 'Gold Badge Holder'
    },
    {
      icon: Zap,
      name: 'CodeChef',
      handle: 'alexchen',
      description: 'Programming contests and competitions',
      href: 'https://codechef.com/users/alexchen',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      borderColor: 'border-secondary/20',
      stats: '3-Star Rating'
    }
  ];

  return (
    <section id="social" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background to-background-secondary" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary font-medium mb-4">
              Connect With Me
            </span>
            <h2 className="text-4xl md:text-6xl font-bold font-orbitron mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Social Presence
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Stay connected across platforms for updates, insights, and behind-the-scenes content.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Social Platforms */}
            <div className="space-y-8">
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-2xl font-bold font-orbitron mb-6"
              >
                Social Platforms
              </motion.h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialPlatforms.map((platform, index) => {
                  const IconComponent = platform.icon;
                  return (
                    <motion.a
                      key={platform.name}
                      href={platform.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className={`skill-card group ${platform.bgColor} ${platform.borderColor} ${platform.hoverColor}`}
                      whileHover={{ 
                        scale: 1.05, 
                        y: -5,
                        rotateY: 10
                      }}
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <div className={`p-3 ${platform.bgColor} ${platform.borderColor} border rounded-lg mb-4 inline-block`}>
                        <IconComponent size={24} className={platform.color} />
                      </div>
                      
                      <h4 className={`font-semibold font-orbitron mb-2 ${platform.color}`}>
                        {platform.name}
                      </h4>
                      
                      <p className="text-sm text-muted-foreground mb-2">
                        {platform.handle}
                      </p>
                      
                      <p className="text-xs text-muted-foreground">
                        {platform.description}
                      </p>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* 3D Social Visualization */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-[500px] rounded-2xl overflow-hidden border border-border/30 bg-card/20 backdrop-blur-sm"
            >
              <Social3D />
            </motion.div>
          </div>

          {/* Coding Platforms */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold font-orbitron text-center mb-8">
              Coding Platforms
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {codingPlatforms.map((platform, index) => {
                const IconComponent = platform.icon;
                return (
                  <motion.a
                    key={platform.name}
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className={`p-6 ${platform.bgColor} backdrop-blur-sm border ${platform.borderColor} rounded-xl hover:bg-card/50 transition-all duration-300`}
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`p-3 ${platform.bgColor} ${platform.borderColor} border rounded-lg`}>
                        <IconComponent size={24} className={platform.color} />
                      </div>
                      <div>
                        <h4 className={`font-semibold font-orbitron ${platform.color}`}>
                          {platform.name}
                        </h4>
                        <span className="text-sm text-primary font-medium">{platform.stats}</span>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-2">
                      @{platform.handle}
                    </p>
                    
                    <p className="text-muted-foreground text-xs">
                      {platform.description}
                    </p>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SocialLinks;