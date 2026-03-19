import React, { useEffect, useRef } from 'react';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';

const ParticlesBackground = () => {
    const theme = useTheme();
    const containerRef = useRef(null);
    const particlesRef = useRef([]);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const particleCount = 30;
        const particles = [];

        // Création des particules
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');

            const size = Math.random() * 5 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const delay = Math.random() * 5;
            const duration = Math.random() * 10 + 10;

            particle.style.position = 'absolute';
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.borderRadius = '50%';
            particle.style.backgroundColor = theme.palette.mode === 'dark'
                ? 'rgba(255, 255, 255, 0.3)'
                : 'rgb(5,138,246)';
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite alternate`;
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '-1';

            container.appendChild(particle);
            particles.push(particle);
        }

        particlesRef.current = particles;

        // Nettoyage
        return () => {
            particles.forEach(particle => {
                if (container.contains(particle)) {
                    container.removeChild(particle);
                }
            });
        };
    }, [theme.palette.mode]); // Re-crée les particules quand le thème change

    // Styles pour l'animation
    const styles = `
    @keyframes float {
      0% {
        transform: translateY(0) translateX(0);
      }
      50% {
        transform: translateY(-20px) translateX(10px);
      }
      100% {
        transform: translateY(0) translateX(0);
      }
    }
  `;

    return (
        <>
            <style>{styles}</style>
            <Box
                ref={containerRef}
                sx={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    overflow: 'hidden',
                    zIndex: -1,
                    pointerEvents: 'none'
                }}
            />
        </>
    );
};

export default ParticlesBackground;