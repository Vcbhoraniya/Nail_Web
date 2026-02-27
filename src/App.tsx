import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
export function App() {
  return (
    <div className="min-h-screen bg-[#FFF8F0] font-sans selection:bg-[#B76E79] selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        {/* <ServicesSection /> */}
        <GallerySection />
        {/* <AboutSection /> */}
        <BookingSection />
      </main>
      <Footer />
    </div>);

}