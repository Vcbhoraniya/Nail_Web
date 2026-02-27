import { useEffect, useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { Button } from './ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [
  {
    name: 'Home',
    href: '#hero'
  },
  // {
  //   name: 'Services',
  //   href: '#services'
  // },
  {
    name: 'Portfolio',
    href: '#gallery'
  }];
  // {
  //   name: 'About',
  //   href: '#about'
  // }];

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#hero');
            }}
            className="flex items-center gap-2 group">

            <div className="bg-[#B76E79] p-1.5 rounded-full text-white group-hover:scale-110 transition-transform duration-300">
              <Sparkles size={18} />
            </div>
            <span
              className={`font-serif text-2xl font-bold tracking-tight ${isScrolled ? 'text-[#2D2D2D]' : 'text-[#2D2D2D]'}`}>

              Nail_By_Vishvaa<span className="text-[#B76E79]">.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-sm font-medium text-[#2D2D2D] hover:text-[#B76E79] transition-colors relative group">

                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B76E79] transition-all duration-300 group-hover:w-full" />
              </a>
            )}
            <Button
              variant="primary"
              size="sm"
              onClick={() => scrollToSection('#booking')}>

              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-[#2D2D2D]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu">

            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <motion.div
          initial={{
            opacity: 0,
            height: 0
          }}
          animate={{
            opacity: 1,
            height: 'auto'
          }}
          exit={{
            opacity: 0,
            height: 0
          }}
          className="md:hidden bg-white border-t border-gray-100 overflow-hidden">

            <div className="px-4 py-6 space-y-4 flex flex-col items-center">
              {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="text-lg font-medium text-[#2D2D2D] hover:text-[#B76E79] py-2">

                  {link.name}
                </a>
            )}
              <Button
              variant="primary"
              className="w-full max-w-xs mt-4"
              onClick={() => scrollToSection('#booking')}>

                Book Appointment
              </Button>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </nav>);

}