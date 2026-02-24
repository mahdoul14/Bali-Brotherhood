
import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface OfferCardProps {
  title: string;
  subtitle: string;
  description: string;
  isPremium?: boolean;
  ctaText: string;
  link?: string;
  onClick?: () => void;
}

const OfferCard: React.FC<OfferCardProps> = ({ title, subtitle, description, isPremium, ctaText, link, onClick }) => (
  <div className="relative flex flex-col p-10 rounded-[32px] border border-white/50 bg-white/40 backdrop-blur-2xl h-full transition-all duration-500 soft-shadow hover:-translate-y-3 group">
    {isPremium && (
      <div className="absolute top-6 right-6 bg-[#d4af37]/10 text-[#d4af37] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#d4af37]/20">
        Premium
      </div>
    )}
    
    <h3 className="text-[10px] font-black text-black/30 uppercase tracking-[0.25em] mb-3">{subtitle}</h3>
    <h2 className="text-2xl font-black mb-4 text-black tracking-tighter leading-none">{title}</h2>
    <p className="text-black/50 text-base leading-snug mb-8 flex-grow font-medium">
      {description}
    </p>

    {link ? (
      <a 
        href={link}
        className={`flex items-center justify-center gap-2 py-3.5 px-8 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 ${
          isPremium 
          ? 'bg-black text-white hover:bg-black/80' 
          : 'bg-white/40 backdrop-blur-md border border-white text-black hover:bg-white/60'
        }`}
      >
        {ctaText}
        <ArrowUpRight size={14} />
      </a>
    ) : (
      <button 
        onClick={onClick}
        className={`flex items-center justify-center gap-2 py-3.5 px-8 rounded-full font-bold text-xs uppercase tracking-widest transition-all duration-300 ${
          isPremium 
          ? 'bg-black text-white hover:bg-black/80' 
          : 'bg-white/40 backdrop-blur-md border border-white text-black hover:bg-white/60'
        }`}
      >
        {ctaText}
        <ArrowUpRight size={14} />
      </button>
    )}
  </div>
);

interface OfferSectionProps {
  onOpenInnerCircle: () => void;
  onOpenVault: () => void;
}

const OfferSection: React.FC<OfferSectionProps> = ({ onOpenInnerCircle, onOpenVault }) => {
  return (
    <section id="offers" className="py-20 relative">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-2">The Tiers</h2>
            <p className="text-black/40 text-lg font-medium tracking-tight">Access the brotherhood at your level.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          <OfferCard 
            subtitle="The Community"
            title="The WhatsApp"
            description="Our sovereign heartbeat. Direct intel, daily connection, and a brotherhood of hundreds within reach. Vetted entry required."
            ctaText="Join Now"
            link="#"
          />
          <OfferCard 
            subtitle="The High-End"
            title="Inner Circle"
            description="Elite networking for high-performing men. Private dinners, yacht retreats, and monthly masterminds with island leaders."
            isPremium
            ctaText="Apply Now"
            onClick={onOpenInnerCircle}
          />
          <OfferCard 
            subtitle="The Blueprint"
            title="The Vault"
            description="Digital arsenal of masculine mastery. Full access to the 4 Pillars curriculum, resource library, and expert workshops."
            ctaText="Enter Vault"
            onClick={onOpenVault}
          />
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
