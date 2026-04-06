import { useModal } from '../context/ModalContext';
import { useEffect, useState } from 'react';

export default function RegistrationModal() {
  const { isRegistrationModalOpen, closeRegistrationModal } = useModal();
  const [shouldRender, setShouldRender] = useState(isRegistrationModalOpen);

  useEffect(() => {
    if (isRegistrationModalOpen) setShouldRender(true);
  }, [isRegistrationModalOpen]);

  const onAnimationEnd = () => {
    if (!isRegistrationModalOpen) setShouldRender(false);
  };

  if (!shouldRender) return null;

  return (
    <div 
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-primary/40 backdrop-blur-md px-4 transition-all duration-500 ease-out ${isRegistrationModalOpen ? 'opacity-100' : 'opacity-0'}`}
      onTransitionEnd={onAnimationEnd}
    >
      {/* Backdrop Close Click */}
      <div className="absolute inset-0" onClick={closeRegistrationModal}></div>

      <div 
        className={`bg-background w-full max-w-2xl rounded-2xl p-8 md:p-12 relative shadow-2xl transition-all duration-500 delay-75 transform ${isRegistrationModalOpen ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-12 scale-95 opacity-0'}`}
      >
        <button 
          onClick={closeRegistrationModal}
          className="absolute top-6 right-6 md:top-8 md:right-8 text-primary/50 hover:text-primary transition-colors z-10"
        >
          <span className="material-symbols-outlined text-3xl">close</span>
        </button>

        <div className="mb-8 md:mb-10 text-center md:text-left">
          <h2 className="font-headline text-4xl md:text-5xl text-primary mb-2 italic">Begin Your Journey</h2>
          <p className="text-on-surface-variant font-body">Complete the details below to join our botanical sanctuary of wellness.</p>
        </div>

        <form className="space-y-6 font-body" onSubmit={(e) => { e.preventDefault(); closeRegistrationModal(); alert('Thank you for registering! We will contact you soon.'); }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Full Name</label>
              <input 
                required
                className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 rounded-none py-3 px-0 placeholder:text-on-surface-variant/30 italic transition-colors" 
                placeholder="Ex. Aarav Sharma" 
                type="text"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Email Address</label>
              <input 
                required
                className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 rounded-none py-3 px-0 placeholder:text-on-surface-variant/30 italic transition-colors" 
                placeholder="official@sanctuary.com" 
                type="email"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Phone Number</label>
              <input 
                required
                className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 rounded-none py-3 px-0 placeholder:text-on-surface-variant/30 italic transition-colors" 
                placeholder="+91 79753 0XXXX" 
                type="tel"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Interest</label>
              <select className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 rounded-none py-3 px-0 italic appearance-none">
                <option>Classical Hatha Yoga</option>
                <option>Corporate Wellness</option>
                <option>Live Online Sessions</option>
                <option>Private Coaching</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Residential Address</label>
            <textarea 
              required
              rows="2"
              className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 rounded-none py-3 px-0 placeholder:text-on-surface-variant/30 italic transition-colors resize-none" 
              placeholder="Your sanctuary address..."
            ></textarea>
          </div>

          <div className="pt-4">
            <button className="w-full bg-primary text-white py-5 rounded-full font-bold text-lg hover-lift transition-all hover:shadow-2xl flex items-center justify-center gap-2 group">
              Confirm Registration
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">shutter_speed</span>
            </button>
            <p className="text-[10px] text-center text-on-surface-variant/50 mt-4 uppercase tracking-[0.2em]">Authentic Transmission in its Purest Form</p>
          </div>
        </form>
      </div>
    </div>
  );
}