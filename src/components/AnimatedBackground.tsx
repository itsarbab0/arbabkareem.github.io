import { useEffect, useRef } from 'react';

const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const mouseTrail = useRef<Array<{ x: number; y: number; opacity: number }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      baseX: number;
      baseY: number;
      color: { r: number; g: number; b: number };
      pulsePhase: number;
    }> = [];

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Add to mouse trail
      mouseTrail.current.push({ 
        x: e.clientX, 
        y: e.clientY, 
        opacity: 1 
      });
      
      // Limit trail length
      if (mouseTrail.current.length > 15) {
        mouseTrail.current.shift();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const createParticles = () => {
      const particleCount = 120;
      for (let i = 0; i < particleCount; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        particles.push({
          x,
          y,
          baseX: x,
          baseY: y,
          size: Math.random() * 2.5 + 0.5,
          speedX: (Math.random() - 0.5) * 0.8,
          speedY: (Math.random() - 0.5) * 0.8,
          opacity: Math.random() * 0.6 + 0.2,
          color: {
            r: Math.random() > 0.5 ? 0 : 100,
            g: 212,
            b: 255
          },
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update mouse trail opacity
      mouseTrail.current.forEach((point, index) => {
        point.opacity -= 0.08;
      });
      mouseTrail.current = mouseTrail.current.filter(point => point.opacity > 0);

      // Draw mouse trail
      mouseTrail.current.forEach((point, index) => {
        const radius = (point.opacity * 15) * (index / mouseTrail.current.length);
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
        gradient.addColorStop(0, `rgba(0, 212, 255, ${point.opacity * 0.3})`);
        gradient.addColorStop(1, `rgba(0, 212, 255, 0)`);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      particles.forEach((particle, index) => {
        // Enhanced mouse interaction with multiple effects
        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 200;

        if (distance < maxDistance) {
          const force = (maxDistance - distance) / maxDistance;
          const angle = Math.atan2(dy, dx);
          
          // Repulsion effect
          particle.x -= Math.cos(angle) * force * 3;
          particle.y -= Math.sin(angle) * force * 3;
          
          // Size and opacity changes based on proximity
          particle.size = Math.min(particle.size + force * 2, 4);
          particle.opacity = Math.min(particle.opacity + force * 0.5, 1);
        } else {
          // Return to base position with spring physics
          const returnForceX = (particle.baseX - particle.x) * 0.02;
          const returnForceY = (particle.baseY - particle.y) * 0.02;
          particle.x += returnForceX;
          particle.y += returnForceY;
          
          // Reset size and opacity
          particle.size = Math.max(particle.size - 0.02, 0.5);
          particle.opacity = Math.max(particle.opacity - 0.01, 0.2);
        }

        // Floating movement with slight randomness
        particle.pulsePhase += 0.02;
        particle.x += particle.speedX + Math.sin(particle.pulsePhase) * 0.2;
        particle.y += particle.speedY + Math.cos(particle.pulsePhase) * 0.2;

        // Boundary collision with bounce
        if (particle.x < 0 || particle.x > canvas.width) {
          particle.speedX *= -0.8;
          particle.x = Math.max(0, Math.min(canvas.width, particle.x));
        }
        if (particle.y < 0 || particle.y > canvas.height) {
          particle.speedY *= -0.8;
          particle.y = Math.max(0, Math.min(canvas.height, particle.y));
        }

        // Enhanced particle rendering with glow
        const glowSize = particle.size * 3;
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, glowSize
        );
        
        gradient.addColorStop(0, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${particle.opacity})`);
        gradient.addColorStop(0.3, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${particle.opacity * 0.5})`);
        gradient.addColorStop(1, `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, 0)`);

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, glowSize, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particle.color.r}, ${particle.color.g}, ${particle.color.b}, ${Math.min(particle.opacity * 1.5, 1)})`;
        ctx.fill();

        // Enhanced connections with dynamic thickness
        particles.forEach((particle2, index2) => {
          if (index >= index2) return;
          
          const dx = particle.x - particle2.x;
          const dy = particle.y - particle2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const maxConnectionDistance = 120;

          if (distance < maxConnectionDistance) {
            const opacity = 0.15 * (1 - distance / maxConnectionDistance);
            const thickness = (1 - distance / maxConnectionDistance) * 2;
            
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
            ctx.lineWidth = thickness;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particle2.x, particle2.y);
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    };

    createParticles();
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles" />;
};

export default AnimatedBackground;
