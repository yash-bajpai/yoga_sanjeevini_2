"use client";

import React, { useState, useEffect } from 'react';

// Using Material Symbols to avoid lucide-react@1.7.0 built-time export issues
const WhatsAppIcon = () => <span className="material-symbols-outlined text-2xl">chat</span>;
const MailIcon = () => <span className="material-symbols-outlined text-2xl">mail</span>;
const InstagramIcon = () => <span className="material-symbols-outlined text-2xl">photo_camera</span>;

export const GetInTouch = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const socialPlatforms = [
    {
      name: 'WhatsApp',
      handle: '(+91) 79753 07028',
      icon: <WhatsAppIcon />,
      gradient: 'from-[#1b2e11]/10 to-[#1b2e11]/5',
      shadowColor: 'rgba(27, 46, 17, 0.2)',
      link: 'https://wa.me/917975307028',
      description: 'Instant Connection'
    },
    {
      name: 'Email',
      handle: 'yogasanjeevini11@gmail.com',
      icon: <MailIcon />,
      gradient: 'from-[#1b2e11]/10 to-[#1b2e11]/5',
      shadowColor: 'rgba(27, 46, 17, 0.2)',
      link: 'mailto:yogasanjeevini11@gmail.com',
      description: 'Professional Enquiries'
    },
    {
      name: 'Instagram',
      handle: '@yoga.sanjeevini',
      icon: <InstagramIcon />,
      gradient: 'from-[#1b2e11]/10 to-[#1b2e11]/5',
      shadowColor: 'rgba(27, 46, 17, 0.2)',
      link: 'https://instagram.com/yoga.sanjeevini',
      description: 'Daily Inspiration'
    }
  ];

  return (
    <div className="bg-[#ECEEE5] overflow-hidden relative w-full py-20 px-6 md:px-12">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1b2e11]/5 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1b2e11]/5 rounded-full blur-[128px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">
        <div className={`text-center mb-16 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-6 px-4 py-1 bg-[#1b2e11]/10 rounded-full border border-[#1b2e11]/20">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1b2e11]/60 font-body">
              Connect & Collaborate
            </span>
          </div>
          
          <h2 className="font-headline text-4xl md:text-7xl text-[#1b2e11] mb-8 italic">
            Get In <span className="swash-italic">Touch</span>
          </h2>
          
          <p className="font-serif italic text-lg md:text-xl text-[#1b2e11]/70 max-w-2xl mx-auto leading-relaxed">
            Begin your transformation today. Reach out across our platforms for guidance, schedules, or personal enquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
          {socialPlatforms.map((platform, index) => (
            <a
              key={platform.name}
              href={platform.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative bg-white/50 backdrop-blur-xl rounded-3xl p-10 border border-[#1b2e11]/10 overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:bg-white hover:shadow-2xl hover:shadow-[#1b2e11]/10 h-full flex flex-col items-center text-center">
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${platform.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>

                <div className="relative z-10 flex flex-col items-center w-full">
                  <div className={`mb-8 p-5 rounded-full bg-[#1b2e11]/5 text-[#1b2e11] transform transition-all duration-500 group-hover:scale-110 group-hover:bg-[#1b2e11] group-hover:text-white flex items-center justify-center`}>
                    {platform.icon}
                  </div>
                  
                  <h3 className="font-headline text-2xl text-[#1b2e11] mb-2 italic">
                    {platform.name}
                  </h3>
                  <p className="text-[#1b2e11]/40 text-sm uppercase tracking-widest font-bold mb-6 font-body">
                    {platform.description}
                  </p>
                  
                  <div className="w-12 h-px bg-[#1b2e11]/10 mb-6 group-hover:w-24 transition-all duration-500"></div>
                  
                  <span className="font-serif text-lg md:text-xl text-[#1b2e11]/80 group-hover:text-[#1b2e11] transition-colors break-all">
                    {platform.handle}
                  </span>
                  
                  <div className="mt-8 flex items-center text-[#1b2e11]/40 group-hover:text-[#1b2e11] transition-all duration-300">
                    <span className="text-xs font-bold uppercase tracking-widest font-body">
                      Connect
                    </span>
                    <svg 
                      className="w-4 h-4 ml-2 transform transition-transform duration-300 group-hover:translate-x-2" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>

                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-[#1b2e11]/5 to-transparent"></div>
              </div>
            </a>
          ))}
        </div>
      </div>

      <div 
        className="pointer-events-none fixed w-64 h-64 rounded-full opacity-10 blur-[80px] transition-all duration-200 ease-out hidden md:block"
        style={{
          background: 'radial-gradient(circle, rgba(27, 46, 17, 0.4), transparent)',
          left: `${mousePosition.x - 128}px`,
          top: `${mousePosition.y - 128}px`,
        }}
      />
    </div>
  );
};

export default GetInTouch;
