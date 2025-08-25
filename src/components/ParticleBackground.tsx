import { useCallback } from 'react';
import { loadSlim } from 'tsparticles-slim';
import Particles from 'react-particles';
import type { Container, Engine } from 'tsparticles-engine';

interface ParticleBackgroundProps {
  id: string;
  className?: string;
  variant?: 'hero' | 'default' | 'contact';
}

const ParticleBackground = ({ id, className = '', variant = 'default' }: ParticleBackgroundProps) => {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async (container: Container | undefined) => {
    // Particles loaded callback
  }, []);

  const getParticleConfig = () => {
    const baseConfig = {
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onClick: {
            enable: true,
            mode: "push",
          },
          onHover: {
            enable: true,
            mode: "repulse",
          },
          resize: true,
        },
        modes: {
          push: {
            quantity: 4,
          },
          repulse: {
            distance: 200,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value: ["#60a5fa", "#c084fc", "#34d399"],
        },
        links: {
          color: "#60a5fa",
          distance: 150,
          enable: true,
          opacity: 0.3,
          width: 1,
        },
        move: {
          direction: "none" as const,
          enable: true,
          outModes: {
            default: "bounce" as const,
          },
          random: false,
          speed: 1,
          straight: false,
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 80,
        },
        opacity: {
          value: 0.5,
          random: true,
          animation: {
            enable: true,
            speed: 1,
            minimumValue: 0.1,
          },
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 5 },
          animation: {
            enable: true,
            speed: 2,
            minimumValue: 1,
          },
        },
      },
      detectRetina: true,
    };

    // Customize based on variant
    switch (variant) {
      case 'hero':
        return {
          ...baseConfig,
          particles: {
            ...baseConfig.particles,
            number: {
              ...baseConfig.particles.number,
              value: 120,
            },
            move: {
              ...baseConfig.particles.move,
              speed: 1.5,
            },
            opacity: {
              ...baseConfig.particles.opacity,
              value: 0.7,
            },
          },
        };
      case 'contact':
        return {
          ...baseConfig,
          particles: {
            ...baseConfig.particles,
            number: {
              ...baseConfig.particles.number,
              value: 60,
            },
            color: {
              value: ["#34d399", "#60a5fa"],
            },
            links: {
              ...baseConfig.particles.links,
              color: "#34d399",
              opacity: 0.4,
            },
          },
        };
      default:
        return baseConfig;
    }
  };

  return (
    <Particles
      id={id}
      init={particlesInit}
      loaded={particlesLoaded}
      options={getParticleConfig()}
      className={`absolute inset-0 -z-10 ${className}`}
    />
  );
};

export default ParticleBackground;