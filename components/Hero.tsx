
import React, { useEffect, useRef } from 'react';
import { ChevronRight, Twitter, Linkedin, Instagram, Share2 } from 'lucide-react';

interface HeroProps {
  onOpenInnerCircle: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenInnerCircle }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;
    canvas.width = width;
    canvas.height = height;

    const dots: { x: number; y: number; baseX: number; baseY: number; size: number }[] = [];
    const spacing = 40;
    const mouse = { x: -1000, y: -1000 };

    const init = () => {
      dots.length = 0;
      for (let x = 0; x < width; x += spacing) {
        for (let y = 0; y < height; y += spacing) {
          dots.push({ x, y, baseX: x, baseY: y, size: 1 });
        }
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      
      dots.forEach((dot) => {
        const dx = mouse.x - dot.x;
        const dy = mouse.y - dot.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const radius = 150;
        
        // Pulse logic
        const pulse = Math.sin(time * 0.002 + dot.baseX * 0.01 + dot.baseY * 0.01) * 0.5 + 0.5;
        
        // Interaction logic
        let shiftX = 0;
        let shiftY = 0;
        if (dist < radius) {
          const force = (radius - dist) / radius;
          shiftX = (dx / dist) * force * -20;
          shiftY = (dy / dist) * force * -20;
        }

        dot.x = dot.baseX + shiftX;
        dot.y = dot.baseY + shiftY;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size + (dist < radius ? 1 : 0), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 0, 0, ${0.05 + pulse * 0.1 + (dist < radius ? 0.2 : 0)})`;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleResize = () => {
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width;
      canvas.height = height;
      init();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    
    init();
    requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const sharePage = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent("Bali Brotherhood: A Sovereign Collective for the Modern Man.");
    
    let shareLink = '';
    switch (platform) {
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
        break;
      case 'linkedin':
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard');
        return;
      case 'instagram':
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied! Instagram sharing is best done by pasting the link into your Stories or Bio.');
        return;
      default:
        return;
    }
    
    if (shareLink) {
      window.open(shareLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-16 overflow-hidden">
      {/* Local Hero Dot Animation */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-40"
      />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 className="text-[64px] md:text-[110px] lg:text-[140px] font-black tracking-tighter text-black leading-[0.8] uppercase mb-4">
          Bali<br />Brotherhood
        </h1>
        
        <p className="text-lg md:text-xl text-black/50 mb-8 max-w-2xl mx-auto font-medium tracking-tight leading-snug">
          A Sovereign Collective for the Modern Man.<br className="hidden md:block" />
          Building the foundation for a life without compromise.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button 
            onClick={onOpenInnerCircle}
            className="w-full sm:w-auto px-10 py-4 bg-black text-white font-bold rounded-full hover:bg-black/80 transition-all duration-300 shadow-2xl shadow-black/20 text-sm tracking-wide"
          >
            Enter the Collective
          </button>
          
          <button className="w-full sm:w-auto px-10 py-4 bg-white/30 backdrop-blur-md border border-white/50 text-black font-bold rounded-full hover:bg-white/50 transition-all duration-300 flex items-center justify-center gap-1 text-sm tracking-wide">
            Learn More
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Social Share Group */}
        <div className="flex flex-col items-center gap-3 animate-fade-in">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black/20">Spread the Word</span>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => sharePage('twitter')}
              className="w-9 h-9 rounded-full bg-white/40 backdrop-blur-md border border-white flex items-center justify-center text-black/40 hover:text-black hover:bg-white/60 transition-all duration-300 soft-shadow"
              title="Share on Twitter"
            >
              <Twitter size={14} strokeWidth={2.5} />
            </button>
            <button 
              onClick={() => sharePage('linkedin')}
              className="w-9 h-9 rounded-full bg-white/40 backdrop-blur-md border border-white flex items-center justify-center text-black/40 hover:text-black hover:bg-white/60 transition-all duration-300 soft-shadow"
              title="Share on LinkedIn"
            >
              <Linkedin size={14} strokeWidth={2.5} />
            </button>
            <button 
              onClick={() => sharePage('copy')}
              className="w-9 h-9 rounded-full bg-white/40 backdrop-blur-md border border-white flex items-center justify-center text-black/40 hover:text-black hover:bg-white/60 transition-all duration-300 soft-shadow"
              title="Copy Link"
            >
              <Share2 size={14} strokeWidth={2.5} />
            </button>
            <button 
              onClick={() => sharePage('instagram')}
              className="w-9 h-9 rounded-full bg-white/40 backdrop-blur-md border border-white flex items-center justify-center text-black/40 hover:text-black hover:bg-white/60 transition-all duration-300 soft-shadow"
              title="Share on Instagram (Copy Link)"
            >
              <Instagram size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
