import React, { useRef, useEffect } from 'react';

const ParticleBackground3D = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const particles = [];
        const particleCount = 120;
        const focalLength = 320;
        const speed = 0.0006; // Constant orbital speed

        // Track mouse position relative to canvas center
        let mouseX = 0;
        let mouseY = 0;
        let targetMouseX = 0;
        let targetMouseY = 0;

        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            targetMouseX = e.clientX - rect.left - width / 2;
            targetMouseY = e.clientY - rect.top - height / 2;
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Generate particles in 3D coordinate space (X, Y, Z)
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: (Math.random() - 0.5) * width * 1.5,
                y: (Math.random() - 0.5) * height * 1.5,
                z: Math.random() * focalLength * 2 - focalLength,
                radius: Math.random() * 1.8 + 0.6
            });
        }

        // 3D Matrix Rotations
        const rotateY = (particle, angle) => {
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            const x = particle.x * cos - particle.z * sin;
            const z = particle.z * cos + particle.x * sin;
            return { ...particle, x, z };
        };

        const rotateX = (particle, angle) => {
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            const y = particle.y * cos - particle.z * sin;
            const z = particle.z * cos + particle.y * sin;
            return { ...particle, y, z };
        };

        const resize = () => {
            if (canvas) {
                width = canvas.width = window.innerWidth;
                height = canvas.height = window.innerHeight;
            }
        };

        window.addEventListener('resize', resize);

        // Animation Loop
        const draw = () => {
            ctx.clearRect(0, 0, width, height);

            // Interpolate mouse movements for inertia smooth sways
            mouseX += (targetMouseX - mouseX) * 0.05;
            mouseY += (targetMouseY - mouseY) * 0.05;

            const angleY = speed + (mouseX / width) * 0.003;
            const angleX = speed + (mouseY / height) * 0.003;

            // Sort by Z coordinate (painter's algorithm) so elements in front render on top
            particles.sort((a, b) => b.z - a.z);

            const projectedParticles = [];

            // Project 3D points onto 2D viewport
            for (let i = 0; i < particles.length; i++) {
                let p = particles[i];

                p = rotateY(p, angleY);
                p = rotateX(p, angleX);
                particles[i] = p; // save back updated coordinates

                if (focalLength + p.z <= 0) continue;
                const scale = focalLength / (focalLength + p.z);
                const projX = p.x * scale + width / 2;
                const projY = p.y * scale + height / 2;

                if (projX >= 0 && projX <= width && projY >= 0 && projY <= height) {
                    projectedParticles.push({
                        x: projX,
                        y: projY,
                        z: p.z,
                        scale: scale,
                        radius: p.radius * scale
                    });
                }
            }

            // Draw connecting lines (Web effect)
            ctx.lineWidth = 0.5;
            for (let i = 0; i < projectedParticles.length; i++) {
                const p1 = projectedParticles[i];
                for (let j = i + 1; j < projectedParticles.length; j++) {
                    const p2 = projectedParticles[j];

                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    // If nodes are close, draw a line
                    if (dist < 110) {
                        const zOpacity = (focalLength - (p1.z + p2.z) / 2) / (focalLength * 2);
                        const distOpacity = (110 - dist) / 110;
                        const opacity = Math.max(0, Math.min(0.1, zOpacity * distOpacity * 0.35));

                        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }

            // Draw individual particle nodes
            for (let i = 0; i < projectedParticles.length; i++) {
                const p = projectedParticles[i];
                const zOpacity = (focalLength - p.z) / (focalLength * 2);
                const opacity = Math.max(0.12, Math.min(0.7, zOpacity * p.scale));

                ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();

                // Draw high-intensity glowing core for particles closer to the camera
                if (p.z < -50) {
                    ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
                    ctx.shadowBlur = 4 * p.scale;
                    ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.6})`;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius * 0.4, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.shadowBlur = 0; // reset canvas shadow
                }
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas 
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
        />
    );
};

export default ParticleBackground3D;
