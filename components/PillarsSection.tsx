
import React, { useState } from 'react';
import { Users, Heart, Wallet, Compass } from 'lucide-react';
import PillarModal from './PillarModal';

interface PillarData {
  id: string;
  title: string;
  manifesto: string;
  icon: React.ReactNode;
  bullets: string[];
}

const PILLARS: PillarData[] = [
  {
    id: 'family',
    title: 'Family',
    manifesto: "Lead with integrity and build a legacy that echoes through generations.",
    icon: <Users />,
    bullets: [
      "Generational Wealth Transfer Blueprint",
      "The Sovereign Fatherhood Framework",
      "Integrity-First Leadership Protocols"
    ]
  },
  {
    id: 'faith',
    title: 'Faith',
    manifesto: "Master your inner realm to remain unshakeable in an uncertain world.",
    icon: <Heart />,
    bullets: [
      "Iron-Clad Stoic Mindset Manual",
      "Spiritual Grounding in High-Stakes Environments",
      "Daily Rituals for Mental Sovereignty"
    ]
  },
  {
    id: 'finance',
    title: 'Finance',
    manifesto: "Achieve true sovereignty through intelligence, network, and leverage.",
    icon: <Wallet />,
    bullets: [
      "Offshore Asset Protection Guide",
      "High-Leverage Network Access Strategies",
      "Digital Sovereignty & Income Hardening"
    ]
  },
  {
    id: 'freedom',
    title: 'Freedom',
    manifesto: "Own your time, your health, and your location with absolute autonomy.",
    icon: <Compass />,
    bullets: [
      "Geographical Arbitrage Playbook",
      "The Peak Performance Biology Protocol",
      "Absolute Autonomy & Travel Intel"
    ]
  }
];

const PillarItem: React.FC<{
  pillar: PillarData;
  onClick: (pillar: PillarData) => void;
}> = ({ pillar, onClick }) => (
  <button 
    onClick={() => onClick(pillar)}
    className="relative flex flex-col items-center text-center p-10 rounded-[48px] border border-white/40 bg-white/20 backdrop-blur-3xl transition-all duration-700 soft-shadow group/pillar hover:scale-[1.05] hover:-translate-y-2 hover:bg-white/40 hover:border-white/80 group-hover/pillars-grid:blur-[4px] group-hover/pillars-grid:opacity-30 hover:!blur-none hover:!opacity-100 ring-1 ring-inset ring-white/10"
  >
    {/* Inner Glow Effect */}
    <div className="absolute inset-0 rounded-[48px] bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover/pillar:opacity-100 transition-opacity duration-700 pointer-events-none" />

    <div className="text-black/20 mb-8 group-hover/pillar:text-black group-hover/pillar:scale-110 transition-all duration-500 z-10">
      {React.cloneElement(pillar.icon as React.ReactElement, { size: 40, strokeWidth: 1 })}
    </div>
    <h3 className="text-[10px] font-black mb-4 text-black uppercase tracking-[0.4em] opacity-40 group-hover/pillar:opacity-100 transition-opacity z-10">
      {pillar.title}
    </h3>
    <p className="text-black text-lg font-bold tracking-tighter leading-tight italic z-10">
      "{pillar.manifesto}"
    </p>
    
    <div className="mt-6 flex items-center gap-2 opacity-0 group-hover/pillar:opacity-100 transition-all duration-500 translate-y-2 group-hover/pillar:translate-y-0 z-10">
      <span className="text-[9px] font-black uppercase tracking-widest text-black/40">Open Blueprint</span>
      <div className="w-1.5 h-1.5 rounded-full bg-black/20" />
    </div>
  </button>
);

const PillarsSection: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState<PillarData | null>(null);

  return (
    <section id="pillars" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <span className="text-[10px] font-black text-black/20 uppercase tracking-[0.5em] block mb-2">Foundation</span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-black">The 4 Pillars</h2>
          <p className="mt-4 text-black/40 text-base font-medium">Select a dimension to expand your mastery.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 group/pillars-grid">
          {PILLARS.map((p) => (
            <PillarItem 
              key={p.id}
              pillar={p}
              onClick={setSelectedPillar}
            />
          ))}
        </div>
      </div>

      <PillarModal 
        pillar={selectedPillar} 
        onClose={() => setSelectedPillar(null)} 
      />
    </section>
  );
};

export default PillarsSection;
