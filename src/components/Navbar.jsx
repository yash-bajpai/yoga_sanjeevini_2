import { useState } from 'react';
import { useModal } from '../context/ModalContext';

export default function Navbar() {
  const { openRegistrationModal } = useModal();
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClasses = "font-headline text-lg italic tracking-tight transition-all duration-300 text-on-surface-variant hover:text-primary";
  const mobileNavLinkClasses = "font-headline text-2xl italic pb-2 transition-colors text-on-surface-variant hover:text-primary";

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Fallback for home if id not found
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-surface/80 backdrop-blur-xl docked full-width top-0 sticky z-50 tonal-shift-only">
      <div className="flex justify-between items-center w-full px-6 md:px-12 py-4 max-w-screen-2xl mx-auto">
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-headline text-2xl font-bold text-primary uppercase tracking-widest italic cursor-pointer"
        >
          Yoga Sanjeevini
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className={navLinkClasses}>Home</a>
          <a href="#classical-hatha-yoga" onClick={(e) => handleNavClick(e, 'classical-hatha-yoga')} className={navLinkClasses}>Classical Hatha Yoga</a>
          <a href="#about-instructor" onClick={(e) => handleNavClick(e, 'about-instructor')} className={navLinkClasses}>About Instructor</a>
          <a href="#benefits-faq" onClick={(e) => handleNavClick(e, 'benefits-faq')} className={navLinkClasses}>Benefits &amp; FAQ</a>
        </div>

        {/* Mobile Toggle & CTA */}
        <div className="flex items-center gap-4">
          <button 
  onClick={openRegistrationModal}
  className="hidden md:block bg-primary-fixed text-on-primary-fixed px-8 py-2.5 rounded-full font-bold hover:opacity-80 transition-all duration-300 scale-95 hover:scale-100 ease-in-out font-body"
>
  Get Started
</button>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary p-2 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-4xl">
              {isOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant/10 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col p-6 space-y-4">
            <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className={mobileNavLinkClasses}>Home</a>
            <a href="#classical-hatha-yoga" onClick={(e) => handleNavClick(e, 'classical-hatha-yoga')} className={mobileNavLinkClasses}>Classical Hatha Yoga</a>
            <a href="#about-instructor" onClick={(e) => handleNavClick(e, 'about-instructor')} className={mobileNavLinkClasses}>About Instructor</a>
            <a href="#benefits-faq" onClick={(e) => handleNavClick(e, 'benefits-faq')} className={mobileNavLinkClasses}>Benefits &amp; FAQ</a>
            <button 
  onClick={() => { setIsOpen(false); openRegistrationModal(); }}
  className="bg-primary-fixed text-on-primary-fixed w-full py-4 rounded-full font-bold text-xl mt-4"
>
  Get Started
</button>
          </div>
        </div>
      )}
    </nav>
  );
}
