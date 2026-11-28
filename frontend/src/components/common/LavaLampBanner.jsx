import React, { useRef, useEffect, useState, useId } from 'react';

/**
 * LavaLampBanner: Authentic fluid metaball lava lamp animation.
 * Features:
 * - Thermal convection physics: wax blobs warm up at the bottom, stretch vertically as they rise,
 *   linger and cool at the top, and slowly drift back down.
 * - Organic squish & stretch deformation.
 * - Hardware-accelerated SVG Gooey filter (feGaussianBlur + feColorMatrix) for real liquid surface tension & merging.
 * - Platform brand palette: Electric Lime, Emerald, Aqua Teal, Chartreuse, and Deep Marine Navy.
 * - Ambient lamp base glow, glass chamber reflections, and subtle interactive cursor disturbance.
 */
const LavaLampBanner = ({ children, className = '' }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const filterId = useId().replace(/:/g, '_');
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    let animationFrameId;

    let width = (canvas.width = container.offsetWidth);
    let height = (canvas.height = container.offsetHeight);

    const handleResize = () => {
      if (!container) return;
      width = canvas.width = container.offsetWidth;
      height = canvas.height = container.offsetHeight;
      initBlobs();
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // Color palette for lava wax (vibrant lime, radiant emerald, aqua cyan, neon chartreuse)
    const waxColors = [
      { r: 163, g: 230, b: 53 },   // Lime 400 (#a3e635)
      { r: 132, g: 204, b: 22 },   // Lime 500 (#84cc16)
      { r: 34,  g: 197, b: 94 },   // Emerald 500 (#22c55e)
      { r: 20,  g: 184, b: 166 },  // Teal 500 (#14b8a6)
      { r: 6,   g: 182, b: 212 },  // Cyan 500 (#06b6d4)
      { r: 190, g: 242, b: 100 },  // Chartreuse (#bef264)
      { r: 56,  g: 189, b: 248 },  // Sky 400 (#38bdf8)
    ];

    let blobs = [];

    const initBlobs = () => {
      blobs = [];
      const numBlobs = Math.max(9, Math.floor(width / 110));

      for (let i = 0; i < numBlobs; i++) {
        const radius = 32 + Math.random() * 48; // 32px to 80px
        const color = waxColors[i % waxColors.length];
        const state = Math.random() > 0.5 ? 'rising' : 'sinking';
        const startY = state === 'rising' 
          ? height * 0.7 + Math.random() * (height * 0.3)
          : height * 0.1 + Math.random() * (height * 0.4);

        blobs.push({
          x: (width / (numBlobs + 1)) * (i + 1) + (Math.random() - 0.5) * 40,
          y: startY,
          baseX: (width / (numBlobs + 1)) * (i + 1),
          radius,
          baseRadius: radius,
          vy: state === 'rising' ? -(0.35 + Math.random() * 0.45) : (0.25 + Math.random() * 0.35),
          state, // 'rising' | 'cooling' | 'sinking' | 'warming'
          dwellTimer: 0,
          swayFreq: 0.008 + Math.random() * 0.012,
          swayAmp: 18 + Math.random() * 28,
          wobbleFreq: 0.02 + Math.random() * 0.03,
          wobblePhase: Math.random() * Math.PI * 2,
          color,
          alpha: 0.92,
        });
      }
    };

    initBlobs();

    let t = 0;

    const render = () => {
      t += 1;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw bottom molten reservoir (continuous lava pool where blobs erupt from)
      const bottomPoolHeight = 46;
      ctx.fillStyle = 'rgba(132, 204, 22, 0.95)';
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 30) {
        const wave = Math.sin(x * 0.008 + t * 0.015) * 14 + Math.cos(x * 0.015 - t * 0.02) * 8;
        ctx.lineTo(x, height - bottomPoolHeight + wave);
      }
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      // 2. Draw top collector pool (where cooled wax gathers and hangs)
      const topPoolHeight = 32;
      ctx.fillStyle = 'rgba(6, 182, 212, 0.88)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      for (let x = 0; x <= width; x += 30) {
        const wave = Math.sin(x * 0.01 - t * 0.012) * 10 + Math.cos(x * 0.018 + t * 0.018) * 6;
        ctx.lineTo(x, topPoolHeight + wave);
      }
      ctx.lineTo(width, 0);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();

      // 3. Update & render individual lava blobs
      blobs.forEach((blob) => {
        // Horizontal organic sway
        const targetX = blob.baseX + Math.sin(t * blob.swayFreq + blob.wobblePhase) * blob.swayAmp;
        blob.x += (targetX - blob.x) * 0.05;

        // Interactive mouse avoidance/attraction
        if (mouseRef.current.active) {
          const dx = blob.x - mouseRef.current.x;
          const dy = blob.y - mouseRef.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 0) {
            const force = (140 - dist) / 140;
            blob.x += (dx / dist) * force * 3;
            blob.y += (dy / dist) * force * 2;
          }
        }

        // Convection cycle logic
        if (blob.state === 'rising') {
          blob.y += blob.vy;
          // Near top: decelerate and transition to cooling
          if (blob.y <= blob.radius * 0.8 + 25) {
            blob.y = blob.radius * 0.8 + 25;
            blob.state = 'cooling';
            blob.dwellTimer = 100 + Math.floor(Math.random() * 200);
          }
        } else if (blob.state === 'cooling') {
          blob.dwellTimer--;
          if (blob.dwellTimer <= 0) {
            blob.state = 'sinking';
            blob.vy = 0.28 + Math.random() * 0.35;
          }
        } else if (blob.state === 'sinking') {
          blob.y += blob.vy;
          // Near bottom: decelerate and transition to warming
          if (blob.y >= height - blob.radius * 0.8 - 35) {
            blob.y = height - blob.radius * 0.8 - 35;
            blob.state = 'warming';
            blob.dwellTimer = 120 + Math.floor(Math.random() * 220);
          }
        } else if (blob.state === 'warming') {
          blob.dwellTimer--;
          if (blob.dwellTimer <= 0) {
            blob.state = 'rising';
            blob.vy = -(0.38 + Math.random() * 0.45);
          }
        }

        // Squish and stretch physics:
        // Rising -> elongated vertically (oval, radiusY > radiusX)
        // Dwelling -> squashed horizontally (radiusX > radiusY)
        let scaleX = 1;
        let scaleY = 1;
        if (blob.state === 'rising') {
          scaleY = 1.25 + Math.sin(t * blob.wobbleFreq) * 0.08;
          scaleX = 0.82;
        } else if (blob.state === 'sinking') {
          scaleY = 1.18 + Math.sin(t * blob.wobbleFreq) * 0.06;
          scaleX = 0.88;
        } else {
          // Flattened pool state
          scaleX = 1.22 + Math.sin(t * blob.wobbleFreq) * 0.05;
          scaleY = 0.82;
        }

        const rx = blob.radius * scaleX;
        const ry = blob.radius * scaleY;

        // Draw organic lava ellipse
        ctx.save();
        ctx.translate(blob.x, blob.y);

        // Fluid color fill
        ctx.fillStyle = `rgba(${blob.color.r}, ${blob.color.g}, ${blob.color.b}, ${blob.alpha})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.max(10, rx), Math.max(10, ry), 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[32px] shadow-2xl border border-white/10 ${className}`}
    >
      {/* 1. Deep Oceanic Base Gradient */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, #061426 0%, #0d2746 45%, #081a33 75%, #051020 100%)',
        }}
      />

      {/* 2. Hidden SVG Gooey Metaball Filter */}
      <svg className="absolute w-0 h-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={`lava-goo-${filterId}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="22" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  
                      0 1 0 0 0  
                      0 0 1 0 0  
                      0 0 0 32 -13"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* 3. Canvas rendering the Lava Lamp blobs through the Gooey filter */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          filter: `url(#lava-goo-${filterId})`,
          opacity: 0.88,
        }}
      />

      {/* 4. Ambient Illumination & Lamp Glow Effects (Bottom heater glow + soft diffuse lighting) */}
      <div 
        className="absolute inset-0 pointer-events-none mix-blend-screen opacity-70"
        style={{
          background: 'radial-gradient(ellipse 65% 50% at 50% 100%, rgba(132, 204, 22, 0.35) 0%, rgba(6, 182, 212, 0.15) 50%, transparent 80%)',
        }}
      />

      {/* 5. Glass Chamber Cylindrical Reflection & Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none rounded-[32px] shadow-[inset_0_0_80px_rgba(0,0,0,0.5)] border border-white/15"
      />

      {/* 6. Foreground Content (Header, Text, Action Buttons, Photo) */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default LavaLampBanner;
