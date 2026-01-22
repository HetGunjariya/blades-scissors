import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import Button from './Button';

interface NavItem {
  name: string;
  id?: string;
  action?: () => void;
}

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle body scroll locking and background blur class
  useEffect(() => {
    const mainContent = document.querySelector('main') || document.getElementById('root');
    
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      if (mainContent) {
        mainContent.style.filter = 'blur(10px)';
        mainContent.style.transition = 'filter 0.5s ease-in-out';
      }
    } else {
      document.body.style.overflow = 'unset';
      if (mainContent) {
        mainContent.style.filter = 'none';
      }
    }
    
    return () => {
      document.body.style.overflow = 'unset';
      if (mainContent) mainContent.style.filter = 'none';
    };
  }, [isMenuOpen]);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookAppointment = () => {
    setIsMenuOpen(false);
    window.open("https://calendly.com/manthanpatel0017/blades-scissors-salon-appointment", "_blank");
  };

  const handleDirections = () => {
    setIsMenuOpen(false);
    window.open("https://maps.app.goo.gl/kTFfhnrrtRm4yx8C7", "_blank");
  };

  // Unified Navigation Items
  const navItems: NavItem[] = [
    { name: 'Philosophy', id: 'philosophy' },
    { name: 'Services', id: 'services' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' },
    { name: 'Book Now', action: handleBookAppointment },
  ];

  const linkStyles = "text-xs font-bold font-sans tracking-[0.25em] text-brand-cream/70 hover:text-brand-gold transition-colors uppercase relative group py-2 whitespace-nowrap";
  const underlineStyles = "absolute bottom-0 left-0 w-0 h-[0.5px] bg-brand-gold transition-all duration-300 group-hover:w-full";

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 border-b ${
          isScrolled || isMenuOpen
            ? 'bg-brand-dark/95 backdrop-blur-md border-brand-gold/10 py-3 shadow-lg' 
            : 'bg-transparent border-transparent py-8'
        }`}
      >
        {/* Changed from 'container mx-auto' to 'w-full' to align items to the absolute edges */}
        <div className="w-full px-6 md:px-12 relative flex items-center justify-between h-14 md:h-16">
          
          {/* LOGO SECTION - Moved to Left */}
          <div 
            className="z-40 cursor-pointer flex flex-col justify-center w-auto max-w-[75%] md:max-w-none md:w-max transition-all duration-500 items-start"
            onClick={() => scrollToSection('hero')}
          >
            <div className="relative flex flex-col group select-none w-full items-start text-left">
              <h1 className={`font-serif font-bold whitespace-nowrap transition-all duration-500 flex items-center gap-1.5 md:gap-3 z-10 w-full
                ${isScrolled || isMenuOpen ? 'text-lg md:text-xl' : 'text-[1.1rem] sm:text-2xl md:text-3xl'}
                tracking-[0.15em] md:tracking-widest
                justify-start
              `}>
                <span className="text-brand-gold transition-colors duration-500 group-hover:text-brand-cream">BLADES</span>
                <span className="font-light italic text-brand-cream transition-colors duration-500 group-hover:text-brand-gold">&</span>
                <span className="text-brand-gold transition-colors duration-500 group-hover:text-brand-cream">SCISSORS</span>
              </h1>
              
              <div className={`flex flex-col transition-all duration-500 overflow-hidden w-full 
                items-start
                ${isScrolled || isMenuOpen ? 'max-h-0 opacity-0 mt-0' : 'max-h-24 opacity-100 mt-2 md:mt-3'}
              `}>
                  <span className="text-[0.5rem] md:text-[0.7rem] tracking-[0.2em] md:tracking-[0.3em] uppercase text-brand-cream/50 mb-1 md:mb-1.5 text-left">
                    Unisex Salon
                  </span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDirections();
                    }}
                    className="flex items-center gap-1 md:gap-2 w-full hover:opacity-80 transition-opacity group/loc justify-start"
                  >
                     <MapPin size={12} className="text-brand-gold shrink-0 group-hover/loc:scale-110 transition-transform" />
                     <span className="text-[0.6rem] sm:text-[0.7rem] md:text-sm tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] uppercase text-brand-gold font-bold whitespace-nowrap border-b border-transparent group-hover/loc:border-brand-gold transition-colors">
                       Sindhubhawan Ahmedabad
                     </span>
                  </button>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION: Navigation Links (Desktop) & Hamburger (Mobile) */}
          <div className="flex items-center gap-12">
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8 xl:gap-12">
              {navItems.map((item) => (
                item.name === 'Book Now' ? (
                  <Button 
                    key={item.name} 
                    onClick={item.action}
                    variant="primary"
                    className="!px-6 !py-2.5 !text-[10px] ml-4"
                  >
                    {item.name}
                  </Button>
                ) : (
                <button 
                  key={item.name} 
                  onClick={item.action || (() => scrollToSection(item.id || ''))}
                  className={linkStyles}
                >
                  {item.name}
                  <span className={underlineStyles}></span>
                </button>
                )
              ))}
            </div>

            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="lg:hidden text-brand-gold hover:text-white transition-all duration-300 p-2 focus:outline-none relative z-[110] rounded-full hover:bg-white/10"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Full Screen Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-[90] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          isMenuOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
          {/* Semi-transparent dark overlay */}
          <div className="absolute inset-0 bg-brand-dark/80"></div>
          
          <div className="relative flex flex-col items-center justify-center h-full px-6 pt-20">
            <div className="flex flex-col gap-8 md:gap-10 text-center w-full max-w-sm mx-auto">
              {navItems.map((item, index) => (
                <button 
                  key={item.name} 
                  onClick={() => {
                     if (item.action) item.action();
                     else if (item.id) scrollToSection(item.id);
                  }}
                  className={`
                    font-serif italic text-4xl md:text-6xl tracking-tight transition-all duration-500 transform
                    ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
                    ${item.name === 'Book Now' ? 'text-brand-gold font-bold' : 'text-brand-cream hover:text-brand-gold'}
                  `}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {item.name}
                </button>
              ))}
              
              <div className={`w-12 h-[1px] bg-brand-gold/30 mx-auto my-4 transition-all duration-1000 ${isMenuOpen ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}></div>
              
              <div className={`flex flex-col items-center gap-4 transition-all duration-700 delay-[300ms] ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <span className="text-[10px] tracking-[0.4em] uppercase text-brand-cream/40 font-bold">The Experience</span>
                  <p className="text-xs tracking-[0.2em] uppercase text-brand-gold font-sans">Sindhubhawan Ahmedabad</p>
                  <div className="mt-4">
                    <Button 
                       variant="outline" 
                       onClick={handleDirections}
                       className="!py-3 !px-8 !text-[9px] border-brand-gold/40 bg-brand-dark/40"
                    >
                      View on Map
                    </Button>
                  </div>
              </div>
            </div>
          </div>
      </div>
    </>
  );
};

export default Navbar;