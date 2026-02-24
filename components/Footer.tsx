
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="pt-20 pb-16">
      <div className="container mx-auto px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-md">
            <h4 className="text-lg font-black tracking-[0.3em] mb-4">BALI BROTHERHOOD</h4>
            <p className="text-black/40 font-medium text-base leading-snug">
              A private ecosystem dedicated to the evolution of the modern man. Built in Bali, exported to the world.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h5 className="text-[10px] font-black uppercase tracking-widest text-black/30">Connect</h5>
            <div className="flex flex-col gap-2 font-bold text-sm">
              <a href="#" className="hover:opacity-50 transition-opacity">Instagram</a>
              <a href="#" className="hover:opacity-50 transition-opacity">WhatsApp</a>
              <a href="#" className="hover:opacity-50 transition-opacity">Newsletter</a>
            </div>
          </div>

          <div className="flex-grow max-w-sm">
            <h5 className="text-[10px] font-black uppercase tracking-widest text-black/30 mb-4">Manifest Updates</h5>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-grow bg-black/5 rounded-full px-6 py-4 text-sm font-semibold focus:outline-none focus:bg-black/10 transition-all"
              />
              <button className="bg-black text-white p-4 rounded-full hover:bg-black/80 transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 14 0"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-black/5 gap-6 text-[9px] text-black/20 font-black tracking-[0.3em] uppercase">
          <p>© 2024 BALI BROTHERHOOD</p>
          <div className="flex gap-8">
             <a href="#" className="hover:text-black transition-colors">Privacy</a>
             <a href="#" className="hover:text-black transition-colors">Sovereignty</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
