import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticlesBackground = () => {

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: {
          enable: true,
          zIndex: -1
        },

        background: {
          color: "transparent"
        },

        particles: {
          number: {
            value: 30,   // 🔥 less particles = better spacing
            density: {
              enable: true,
              area: 1400   // 🔥 spread them out (no clustering)
            }
          },

          color: {
            value: "#cde7e4"
          },

          links: {
  enable: true,
  color: "#cde7e4",
  distance: 200,
  opacity: 0.06,   // 👈 very light lines (was 0.10)
  width: 1
},

          move: {
            enable: true,
            speed: 0.3,      // smooth slow
            random: true,    // 🔥 breaks grouping
            straight: false, // 🔥 natural motion
            outModes: {
              default: "out"
            }
          },

          size: {
            value: { min: 1, max: 2 }   // 🔥 different sizes
          },

          opacity: {
            value: 1,
            random: true   // 🔥 natural variation
          }
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab"
            }
          },
          modes: {
            grab: {
              distance: 140,
              links: {
                opacity: 0.2
              }
            }
          }
        }
      }}
    />
  );
};

export default ParticlesBackground;