
import React, { useState } from 'react';
import { X, ChevronRight } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/10 backdrop-blur-sm transition-opacity duration-500" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div 
        className={`relative w-full max-w-4xl bg-white/70 backdrop-blur-2xl rounded-t-[48px] p-8 md:p-16 shadow-[0_-20px_80px_rgba(0,0,0,0.1)] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 w-10 h-10 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <X size={20} className="text-black/40" />
        </button>

        <div className="max-w-2xl mx-auto">
          {step === 1 ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#d4af37] mb-6 block">The Inner Circle</span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 text-black leading-tight">
                Vetted Mastery.<br />High-Level Exposure.
              </h2>
              
              <div className="space-y-6 mb-12">
                <div className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-[#d4af37]/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-[#d4af37]" />
                  </div>
                  <p className="text-black/60 font-medium">Access to private mastermind sessions with island entrepreneurs and global leaders.</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-[#d4af37]/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-[#d4af37]" />
                  </div>
                  <p className="text-black/60 font-medium">Monthly curated socials in the island's most exclusive private locations.</p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-6 h-6 rounded-full bg-[#d4af37]/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 rounded-full bg-[#d4af37]" />
                  </div>
                  <p className="text-black/60 font-medium">Personal vetting and high-impact introductions within the sovereign network.</p>
                </div>
              </div>

              <button 
                onClick={() => setStep(2)}
                className="w-full bg-black text-white font-bold py-5 rounded-full flex items-center justify-center gap-2 hover:bg-black/80 transition-all shadow-2xl shadow-black/20"
              >
                Begin Application
                <ChevronRight size={20} />
              </button>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h2 className="text-3xl font-black tracking-tighter mb-8 text-black uppercase">Application</h2>
              
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Application Received. Vetting process started.'); onClose(); }}>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-black/30 mb-2">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="Enter your email" 
                    className="w-full bg-black/5 border-none rounded-2xl px-6 py-4 font-semibold text-black focus:ring-2 focus:ring-[#d4af37]/20 focus:bg-white/50 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-black/30 mb-2">Are you a business owner?</label>
                  <div className="flex gap-4">
                    <label className="flex-1 cursor-pointer">
                      <input type="radio" name="owner" className="hidden peer" required />
                      <div className="w-full p-4 rounded-2xl bg-black/5 peer-checked:bg-black peer-checked:text-white transition-all text-center font-bold text-sm">
                        Yes
                      </div>
                    </label>
                    <label className="flex-1 cursor-pointer">
                      <input type="radio" name="owner" className="hidden peer" required />
                      <div className="w-full p-4 rounded-2xl bg-black/5 peer-checked:bg-black peer-checked:text-white transition-all text-center font-bold text-sm">
                        No
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-black/30 mb-2">Primary Location in Bali</label>
                  <select 
                    required
                    className="w-full bg-black/5 border-none rounded-2xl px-6 py-4 font-semibold text-black focus:ring-2 focus:ring-[#d4af37]/20 focus:bg-white/50 transition-all outline-none appearance-none"
                  >
                    <option value="">Select Area</option>
                    <option value="Canggu">Canggu</option>
                    <option value="Uluwatu">Uluwatu</option>
                    <option value="Ubud">Ubud</option>
                    <option value="Seminyak">Seminyak</option>
                    <option value="Other">Other / Frequent Visitor</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full bg-black text-white font-bold py-5 rounded-full shadow-2xl shadow-black/20 hover:bg-black/80 transition-all uppercase tracking-widest text-xs"
                  >
                    Submit for Vetting
                  </button>
                  <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-black/20 hover:text-black/40 transition-colors mt-2"
                  >
                    Back to Details
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
