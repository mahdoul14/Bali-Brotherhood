
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import OfferSection from './components/OfferSection';
import PillarsSection from './components/PillarsSection';
import Footer from './components/Footer';
import Modal from './components/Modal';
import VaultModal from './components/VaultModal';
import BackgroundEngine from './components/BackgroundEngine';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVaultOpen, setIsVaultOpen] = useState(false);

  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href')?.substring(1);
        const targetElement = document.getElementById(targetId || '');
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const openVault = () => setIsVaultOpen(true);
  const closeVault = () => setIsVaultOpen(false);

  return (
    <div className="relative min-h-screen flex flex-col selection:bg-black selection:text-white overflow-x-hidden">
      <BackgroundEngine />

      {/* Background Blobs - Now Oscillating */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#99f6e4]/20 rounded-full blur-[120px] animate-oscillate"></div>
        <div className="absolute top-[30%] right-[-5%] w-[45%] h-[45%] bg-[#fef08a]/15 rounded-full blur-[120px] animate-oscillate [animation-delay:-10s]"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[55%] h-[55%] bg-[#f1f5f9]/50 rounded-full blur-[120px] animate-oscillate [animation-delay:-20s]"></div>
      </div>

      {/* Main Content with Depth Transition */}
      <div 
        className={`flex flex-col transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isVaultOpen ? 'scale-95 blur-sm brightness-90 pointer-events-none' : 'scale-100 blur-0 brightness-100'
        }`}
      >
        <Header onOpenInnerCircle={openModal} />
        <main className="flex-grow">
          <Hero onOpenInnerCircle={openModal} />
          <OfferSection onOpenInnerCircle={openModal} onOpenVault={openVault} />
          <PillarsSection />
        </main>
        <Footer />
      </div>
      
      <Modal isOpen={isModalOpen} onClose={closeModal} />
      <VaultModal isOpen={isVaultOpen} onClose={closeVault} />
    </div>
  );
};

export default App;
