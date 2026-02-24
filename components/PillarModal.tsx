
import React, { useEffect, useState } from 'react';
import { X, Check } from 'lucide-react';

interface PillarData {
  id: string;
  title: string;
  manifesto: string;
  bullets: string[];
}

interface PillarModalProps {
  pillar: PillarData | null;
  onClose: () => void;
}

const PillarModal: React.FC<PillarModalProps> = ({ pillar, onClose }) => {
  const [isClosing, setIsClosing] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (pillar) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [pillar]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 400);
  };

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert(`${pillar?.title} Guide initiated. Check your vault.`);
    }, 1500);
  };

  if (!pillar && !isClosing) return null;

  return (
    <div className={`fixed inset-0 z-[110] flex items-center justify-center transition-opacity duration-500 ${isClosing ? 'opacity-0' : 'opacity-100'}`}>
      {/* Heavy Blur Backdrop */}
      <div 
        className="absolute inset-0 bg-white/40 backdrop-blur-[60px]" 
        onClick={handleClose}
      />
      
      {/* Modal Content */}
      <div className={`relative w-full max-w-2xl px-8 md:px-16 text-center transition-all duration-500 transform ${isClosing ? 'scale-95 blur-md' : 'scale-100 blur-0'}`}>
        <button 
          onClick={handleClose}
          className="fixed top-8 right-8 w-12 h-12 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition-all hover:rotate-90"
        >
          <X size={24} className="text-black" strokeWidth={1.5} />
        </button>

        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-black/20 block mb-4">Pillar Manual</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-black uppercase leading-none">
              {pillar?.title}
            </h2>
          </div>

          <p className="text-xl font-bold tracking-tight text-black italic max-w-lg mx-auto leading-tight">
            "{pillar?.manifesto}"
          </p>

          <div className="bg-black/5 rounded-[40px] p-8 text-left max-w-md mx-auto">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-black/40 mb-4">Included in this blueprint:</h4>
            <ul className="space-y-4">
              {pillar?.bullets.map((bullet, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <div className="mt-1 flex-shrink-0">
                    <Check size={14} className="text-black" strokeWidth={3} />
                  </div>
                  <span className="text-sm font-bold text-black/70 leading-snug">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4">
            <button 
              onClick={handleDownload}
              disabled={downloading}
              className={`group relative overflow-hidden px-10 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all duration-300 ${
                downloading 
                ? 'bg-black text-white w-48' 
                : 'bg-[#f5f5f7] text-[#0071e3] hover:bg-[#0071e3] hover:text-white'
              }`}
            >
              {downloading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing
                </span>
              ) : (
                'Get Guide'
              )}
            </button>
            <p className="mt-4 text-[10px] font-black uppercase tracking-widest text-black/20">Free for Vetted Members</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PillarModal;
