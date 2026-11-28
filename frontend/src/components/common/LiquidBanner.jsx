import React, { useRef, useEffect } from 'react';

/**
 * LiquidBanner: Organic fluid water mixing animation
 * Matches the docx requirement:
 * "animasi seperti air yang mencoba bercampur dengan air dengan warna berbeda...
 * gradasi warna biru tua dan hijau limau (warna platform) yang bergerak pelan
 * dan saling bercampur seperti tinta dalam air, berulang terus (loop) dengan halus.
 * Animasi tidak boleh mengganggu keterbacaan teks."
 */
const LiquidBanner = ({ children, className = '' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.offsetWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    // Fluid blobs representing dark navy, lime green, and deep teal
    const blobs = [
      { x: width * 0.2, y: height * 0.4, r: 120, vx: 0.35, vy: 0.25, color: 'rgba(34, 197, 94, 0.35)' }, // lime green
      { x: width * 0.8, y: height * 0.6, r: 160, vx: -0.3, vy: -0.2, color: 'rgba(56, 189, 248, 0.28)' }, // sky blue
      { x: width * 0.5, y: height * 0.3, r: 140, vx: 0.2, vy: -0.35, color: 'rgba(163, 230, 53, 0.25)' }, // lime accent
      { x: width * 0.7, y: height * 0.2, r: 180, vx: -0.25, vy: 0.3, color: 'rgba(14, 116, 144, 0.4)' }, // deep cyan
    ];

    let t = 0;

    const render = () => {
      t += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Deep navy oceanic base gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#0c1b30');
      bgGrad.addColorStop(0.5, '#122b4d');
      bgGrad.addColorStop(1, '#0e233d');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw and blend organic fluid blobs
      blobs.forEach((b, i) => {
        b.x += b.vx + Math.sin(t + i) * 0.4;
        b.y += b.vy + Math.cos(t + i) * 0.4;

        if (b.x - b.r < -50 || b.x + b.r > width + 50) b.vx *= -1;
        if (b.y - b.r < -50 || b.y + b.r > height + 50) b.vy *= -1;

        const radial = ctx.createRadialGradient(b.x, b.y, b.r * 0.1, b.x, b.y, b.r);
        radial.addColorStop(0, b.color);
        radial.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = radial;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Subtle water wave rippling overlay
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(0, height * (0.6 + i * 0.15));
        for (let x = 0; x <= width; x += 30) {
          const y = height * (0.6 + i * 0.15) + Math.sin(x * 0.008 + t * 2 + i) * 12;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className={`relative overflow-hidden rounded-[28px] shadow-xl ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default LiquidBanner;
