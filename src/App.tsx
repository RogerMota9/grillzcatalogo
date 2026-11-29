import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BrandPresentation } from './components/BrandPresentation';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationAndContact } from './components/LocationAndContact';
import { Navbar } from './components/Navbar';
import { WorksGallery } from './components/WorksGallery';
import { WorkCategory } from './data/brand';

export default function App() {
  const [galleryCategory, setGalleryCategory] = useState<WorkCategory>('todos');

  const handleSelectClientsFromGoldCard = () => {
    setGalleryCategory('clientes');
    const el = document.getElementById('trabalhos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#141414] text-[#F5F5F5] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BrandPresentation onSelectClients={handleSelectClientsFromGoldCard} />
        <WorksGallery
          activeCategory={galleryCategory}
          onCategoryChange={setGalleryCategory}
        />
        <AboutSection />
        <LocationAndContact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
