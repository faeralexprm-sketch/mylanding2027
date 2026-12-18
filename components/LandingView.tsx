
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useEffect, useRef } from 'react';

interface LandingViewProps {
  onStart: () => void;
}

const RisingEmbers: React.FC<{ count?: number; color?: string; speedMult?: number }> = ({ 
  count = 80, 
  color = '255, 70, 0',
  speedMult = 1
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Ember[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    class Ember {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      life: number;
      maxLife: number;
      wobble: number;
      wobbleSpeed: number;

      constructor() {
        this.reset();
        // Start randomly on screen for initial load
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 20;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedY = (Math.random() * -2 - 1) * speedMult;
        this.speedX = (Math.random() - 0.5) * 1;
        this.maxLife = Math.random() * 200 + 100;
        this.life = this.maxLife;
        this.wobble = Math.random() * Math.PI * 2;
        this.wobbleSpeed = Math.random() * 0.05 + 0.02;
      }

      update() {
        this.y += this.speedY;
        this.x += Math.sin(this.wobble) * 0.5 + this.speedX;
        this.wobble += this.wobbleSpeed;
        this.life--;

        if (this.life <= 0 || this.y < -20) {
          this.reset();
        }
      }

      draw() {
        if (!ctx) return;
        const opacity = this.life / this.maxLife;
        ctx.fillStyle = `rgba(${color}, ${opacity})`;
        ctx.shadowBlur = 8 * opacity;
        ctx.shadowColor = `rgba(${color}, 0.8)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particles = Array.from({ length: count }, () => new Ember());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'lighter';
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [count, color, speedMult]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 5 }} />;
};

export const LandingView: React.FC<LandingViewProps> = ({ onStart }) => {
  return (
    <div className="relative h-screen w-full bg-[#0a0000] overflow-hidden flex flex-col items-center justify-center font-sans text-white">
      {/* Deep Burgundy Base Layer */}
      <div className="absolute inset-0 z-0 bg-radial-gradient from-[#1a0505] to-[#050000]"></div>
      
      {/* Background Starfield Layer */}
      <div className="absolute inset-0 z-1 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

      {/* Particle Layer (Bottom) */}
      <RisingEmbers count={40} color="255, 100, 0" speedMult={0.8} />

      {/* Planet Visualization - MOVED TO BACKGROUND LAYER */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[600px] h-[600px] md:w-[1200px] md:h-[1200px] pointer-events-none opacity-40 overflow-hidden">
         {/* Atmospheric Rim Glow */}
         <div className="absolute inset-0 rounded-full shadow-[0_0_150px_rgba(255,60,0,0.2)] animate-pulse-slow"></div>
         <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Earth_Western_Hemisphere_transparent_background.png/1200px-Earth_Western_Hemisphere_transparent_background.png" 
            alt="Eterna"
            className="w-full h-full object-contain mix-blend-screen filter brightness-50 contrast-125 grayscale-[0.3] animate-slow-rotate"
         />
         {/* Inner Shadow for depth */}
         <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-black/90 via-transparent to-transparent"></div>
      </div>

      {/* Particle Layer (Top) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <RisingEmbers count={30} color="255, 180, 50" speedMult={1.2} />
      </div>

      {/* Connection Badge */}
      <div className="absolute top-12 z-40 flex items-center gap-3 px-6 py-2 bg-black/60 border border-[#00FF94]/30 rounded-full backdrop-blur-2xl shadow-lg">
        <div className="w-2.5 h-2.5 rounded-full bg-[#00FF94] shadow-[0_0_15px_#00FF94] animate-pulse"></div>
        <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-[#00FF94]">
          Связь с Этерной: <span className="opacity-80">Установлена</span>
        </span>
      </div>

      {/* Main Content Overlay - Layer 30+ */}
      <div className="relative z-30 flex flex-col items-center w-full px-6 text-center">
        {/* Cinematic Title */}
        <div className="mb-12 select-none">
            <h1 className="flex flex-col items-center">
                <span className="text-6xl md:text-9xl font-black uppercase tracking-[-0.05em] text-white drop-shadow-[0_15px_15px_rgba(0,0,0,1)] leading-[0.8] mix-blend-difference">
                    PROMETHEUS
                </span>
                <div className="flex flex-col items-center mt-2">
                  <span className="text-4xl md:text-8xl font-black italic uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-[#FFD700] via-[#FF8A00] to-[#E65100] drop-shadow-[0_8px_20px_rgba(255,138,0,0.6)]">
                      PROJECT
                  </span>
                  <span className="text-xl md:text-5xl font-light uppercase tracking-[0.8em] text-white/40 mt-4 ml-6">
                      INFINITY
                  </span>
                </div>
            </h1>
        </div>

        {/* Quote Block */}
        <div className="max-w-2xl w-full mb-12 relative">
            <div className="absolute -left-4 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#FF2E00] to-transparent"></div>
            <div className="pl-8 text-left">
              <p className="text-lg md:text-2xl text-white/80 italic font-medium leading-relaxed mb-3 drop-shadow-md">
                  «Человек не должен работать на деньги. <br/>
                  Деньги должны работать на человека.» ©
              </p>
              <p className="text-xs md:text-sm font-black uppercase tracking-[0.5em] text-[#FF8A00] drop-shadow-lg">
                  — Нация «Инфинити»
              </p>
            </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-6 w-full max-w-[380px] mt-4">
            <button 
                onClick={onStart}
                className="group relative overflow-hidden bg-gradient-to-b from-[#FF9F00] to-[#FF4500] py-5 rounded-2xl font-black text-2xl uppercase tracking-widest text-black shadow-[0_15px_40px_rgba(255,69,0,0.4)] transition-all hover:scale-105 hover:shadow-[0_20px_50px_rgba(255,69,0,0.6)] active:scale-95 border-t border-white/40"
            >
                Начать
                <div className="absolute inset-0 bg-white/30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-[45deg]"></div>
            </button>

            <button 
                className="py-5 rounded-2xl font-black text-xs md:text-sm uppercase tracking-[0.6em] text-white/50 border border-white/10 bg-black/60 backdrop-blur-xl hover:bg-white/10 hover:text-white transition-all shadow-xl"
            >
                Продолжить
            </button>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="absolute bottom-10 flex w-full justify-between px-12 text-[10px] font-mono text-white/30 uppercase tracking-[0.4em] pointer-events-none z-40">
        <div className="flex items-center gap-4">
          <span className="w-8 h-[1px] bg-white/20"></span>
          SYST_KERN: 2.5.0_ETR
        </div>
        <div className="flex items-center gap-4">
          © 2025 PROMETHEUS_CORP
          <span className="w-8 h-[1px] bg-white/20"></span>
        </div>
      </div>

      <style>{`
        .bg-radial-gradient {
          background: radial-gradient(circle at center, var(--tw-gradient-from) 0%, var(--tw-gradient-to) 100%);
        }
        @keyframes slow-rotate {
          from { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(5deg) scale(1.05); }
          to { transform: rotate(0deg) scale(1); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        .animate-slow-rotate {
          animation: slow-rotate 60s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
