import React, { useRef, useEffect } from "react";

const GalaxyStarsBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Star data structures
    const stars = [];
    const starCount = 350;

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.2, // various star sizes
        baseAlpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2
      });
    }

    // Nebula cloud coordinates (soft gas highlights)
    const nebulas = [
      {
        x: width * 0.3,
        y: height * 0.4,
        radius: Math.min(width, height) * 0.6,
        color: "rgba(106, 17, 203, 0.06)" // deep violet
      },
      {
        x: width * 0.7,
        y: height * 0.6,
        radius: Math.min(width, height) * 0.7,
        color: "rgba(37, 117, 252, 0.05)" // deep blue
      },
      {
        x: width * 0.5,
        y: height * 0.3,
        radius: Math.min(width, height) * 0.5,
        color: "rgba(224, 86, 253, 0.03)" // soft pink gas
      }
    ];

    const handleResize = () => {
      if (canvas) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        // Re-randomize positions so they cover the new dimensions
        stars.forEach(s => {
          s.x = Math.random() * width;
          s.y = Math.random() * height;
        });
        nebulas[0].radius = Math.min(width, height) * 0.6;
        nebulas[1].radius = Math.min(width, height) * 0.7;
        nebulas[2].radius = Math.min(width, height) * 0.5;
        nebulas[0].x = width * 0.3;
        nebulas[0].y = height * 0.4;
        nebulas[1].x = width * 0.7;
        nebulas[1].y = height * 0.6;
        nebulas[2].x = width * 0.5;
        nebulas[2].y = height * 0.3;
      }
    };

    window.addEventListener("resize", handleResize);

    let time = 0;

    // Render loop
    const animate = () => {
      time++;
      
      // 1. Draw base dark space background
      ctx.fillStyle = "#020005";
      ctx.fillRect(0, 0, width, height);

      // 2. Draw soft nebula gaseous gradients
      nebulas.forEach((nebula) => {
        const grad = ctx.createRadialGradient(
          nebula.x,
          nebula.y,
          0,
          nebula.x,
          nebula.y,
          nebula.radius
        );
        grad.addColorStop(0, nebula.color);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(nebula.x, nebula.y, nebula.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Draw and animate the twinkling star points
      stars.forEach((star) => {
        // Compute current alpha using sine oscillations
        const alphaOffset = Math.sin(time * star.twinkleSpeed + star.phase) * 0.25;
        const currentAlpha = Math.max(0.05, Math.min(1.0, star.baseAlpha + alphaOffset));

        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Add a micro-glow highlight for brighter/larger stars
        if (star.radius > 1.2 && currentAlpha > 0.7) {
          ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha * 0.3})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default GalaxyStarsBackground;
