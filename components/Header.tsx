
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onOpenInnerCircle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenInnerCircle }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
        ? 'bg-white/70 backdrop-blur-xl py-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)]' 
        : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-8 flex justify-between items-center max-w-7xl">
        <div className="flex items-center">
          <span className="text-sm font-black tracking-[0.3em] text-black">BALI BROTHERHOOD</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-12">
          <a href="#offers" className="text-[10px] font-bold text-black/40 hover:text-black transition-colors uppercase tracking-[0.2em]">Network</a>
          <a href="#pillars" className="text-[10px] font-bold text-black/40 hover:text-black transition-colors uppercase tracking-[0.2em]">Manifesto</a>
          <button 
            onClick={onOpenInnerCircle}
            className="px-6 py-2.5 rounded-full bg-black text-white text-[11px] font-bold hover:bg-black/80 transition-all uppercase tracking-widest shadow-xl shadow-black/10"
          >
            Login
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-black p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-2xl transition-all duration-500 ${isMenuOpen ? 'opacity-100 visible h-screen p-8' : 'opacity-0 invisible h-0 overflow-hidden'}`}>
        <nav className="flex flex-col space-y-8 pt-12">
          <a href="#offers" onClick={() => setIsMenuOpen(false)} className="text-3xl font-bold tracking-tighter">The Network</a>
          <a href="#pillars" onClick={() => setIsMenuOpen(false)} className="text-3xl font-bold tracking-tighter">Our Manifesto</a>
          <button 
            onClick={() => { setIsMenuOpen(false); onOpenInnerCircle(); }} 
            className="bg-black text-white py-4 rounded-full font-bold text-center"
          >
            Join Collective
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
