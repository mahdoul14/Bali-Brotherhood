
import React, { useState, useEffect } from 'react';
import { X, Lock, Download, ChevronRight } from 'lucide-react';

interface VaultModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ASSETS = [
  { id: 'I', title: 'Legacy & Lineage', pillar: 'Family' },
  { id: 'II', title: 'Internal Fortitude', pillar: 'Faith' },
  { id: 'III', title: 'Wealth & Leverage', pillar: 'Finance' },
  { id: 'IV', title: 'Sovereign Mobility', pillar: 'Freedom' },
];

const VaultModal: React.FC<VaultModalProps> = ({ isOpen, onClose }) => {
  const [state, setState] = useState<'gate' | 'unveiling'>('gate');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      // Reset state when closing
      setTimeout(() => setState('gate'), 500);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setState('unveiling');
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 md:p-12 overflow-hidden">
      {/* Heavy Blur Tinted Backdrop */}
      <div 
        className="absolute inset-0 bg-white/60 backdrop-blur-2xl transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
        onClick={onClose}
      />

      {/* Close Button */}
      <button 
        onClick={onClose}
        className="fixed top-8 right-8 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/50 flex items-center justify-center text-black/40 hover:text-black hover:bg-white/40 transition-all duration-500 z-[160] shadow-xl"
      >
        <X size={20} strokeWidth={1.5} />
      </button>

      {/* Main Content Area */}
      <div className="relative w-full max-w-5xl z-[155]">
        
        {state === 'gate' && (
          <div className="flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-8 duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
            <div className="w-16 h-16 rounded-full bg-black/5 flex items-center justify-center mb-6">
              <Lock size={28} className="text-black/30" />
            </div>
            
            <div className="max-w-xl">
              <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-2 text-black leading-none uppercase">
                Unlocked<br />Sovereignty
              </h2>
              <p className="text-black/50 text-lg font-medium mb-8 leading-snug">
                Enter your email to gain immediate access to the 4 Pillar Blueprints and our digital arsenal.
              </p>

              <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3">
                <input 
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@sovereign.com"
                  className="w-full px-8 py-5 rounded-3xl bg-white/30 border border-white/80 backdrop-blur-sm text-lg font-bold text-black placeholder:text-black/20 focus:outline-none focus:bg-white/50 transition-all duration-500 text-center"
                />
                <button 
                  disabled={isSubmitting}
                  className="group relative overflow-hidden bg-black text-white font-black uppercase tracking-[0.2em] text-[10px] py-5 rounded-3xl hover:bg-black/80 transition-all duration-500 shadow-2xl shadow-black/20 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Join the Brotherhood
                      <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}

        {state === 'unveiling' && (
          <div className="animate-in fade-in zoom-in-95 slide-in-from-bottom-8 duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
            <div className="text-center mb-8">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-black/20 block mb-2">Access Granted</span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tighter text-black uppercase">The Arsenal</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ASSETS.map((asset) => (
                <div 
                  key={asset.id} 
                  className="group relative p-8 rounded-[40px] bg-white/20 border border-white/60 backdrop-blur-xl transition-all duration-500 hover:bg-white/40 hover:-translate-y-1 soft-shadow"
                >
                  <span className="absolute top-8 right-8 text-2xl font-black text-black/5 font-serif">{asset.id}</span>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-black/30 mb-1">{asset.pillar}</h4>
                  <h3 className="text-2xl font-black text-black mb-6 tracking-tighter">{asset.title}</h3>
                  
                  <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-black/5 border border-white/20 text-[10px] font-black uppercase tracking-widest text-black hover:bg-black hover:text-white transition-all duration-500">
                    <Download size={12} />
                    Download PDF
                  </button>
                </div>
              ))}
            </div>

            <p className="mt-12 text-center text-[10px] font-black uppercase tracking-[0.3em] text-black/20">
              New Intelligence Added Weekly
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default VaultModal;
