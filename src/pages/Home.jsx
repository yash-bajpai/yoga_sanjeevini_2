import useScrollReveal from '../hooks/useScrollReveal';
import { useModal } from '../context/ModalContext';
import { EtheralShadow } from '../components/ui/etheral-shadow';

export default function Home() {
  const { openRegistrationModal } = useModal();
  useScrollReveal();
  return (
    <div id="home">
      {/*  Hero Section  */}
<header className="relative min-h-[600px] md:min-h-[921px] flex items-center overflow-hidden">
<div className="absolute inset-0 z-0">
  <video
    autoPlay
    loop
    muted
    playsInline
    className="w-full h-full object-cover"
  >
    <source src="/main_page.mp4" type="video/mp4" />
  </video>
  {/*  Gradient Scrim for Legibility  */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent pointer-events-none"></div>
</div>
<div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-12 pt-20">
<div className="max-w-3xl">
<h1 className="font-headline text-4xl md:text-8xl text-white editorial-text-shadow leading-[0.9] mb-8 reveal">
                    Success Means Nothing <br/> <span className="swash-italic text-primary-fixed">Without Health</span>
</h1>
<p className="text-white/90 text-lg md:text-2xl font-light mb-10 max-w-xl leading-relaxed font-body reveal delay-100">
                    You may achieve everything you call success — money, car, home — but without good health, can you truly enjoy it?
                </p>
<div className="flex flex-wrap gap-4 md:gap-6 mb-16 reveal delay-200">
<button 
  onClick={openRegistrationModal}
  className="bg-primary-fixed text-on-primary-fixed px-8 md:px-10 py-4 rounded-full font-bold text-lg flex items-center gap-2 group hover:opacity-90 transition-all font-body hover-lift"
>
    Get Started
    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
<button className="border-2 border-white/30 text-white hover:bg-white/10 px-8 md:px-10 py-4 rounded-full font-bold text-lg transition-all backdrop-blur-sm font-body">
                        Know More
                    </button>
</div>
<div className="border-l-2 border-primary-fixed pl-6 md:pl-8 max-w-lg">
<blockquote className="swash-italic text-xl md:text-2xl text-white/90 leading-snug">
                        "Yoga is a technology that upgrades your internal system, allowing you to live a life of depth and balance."
                    </blockquote>
</div>
</div>
</div>
</header>
{/*  Programs Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-surface">
<div className="max-w-screen-2xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20 items-end text-center md:text-left">
<div className="md:col-span-6">
<h2 className="font-headline text-4xl md:text-7xl text-primary mb-6 reveal">Our <span className="swash-italic">Programs</span></h2>
<p className="text-lg md:text-xl text-on-surface-variant max-w-lg leading-relaxed font-body mx-auto md:mx-0 reveal delay-100">
                        Embark on a journey of self-discovery with our carefully crafted programs designed to transform your life.
                    </p>
</div>
<div className="md:col-span-6 flex justify-end">
<div className="h-px w-full md:w-32 bg-outline-variant/30 mb-4 hidden md:block"></div>
</div>
</div>
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
{/*  Program 1  */}
<div className="group bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-surface-container reveal hover-lift">
<div className="relative h-40 md:h-64 overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="top-down view of yoga mats arranged in a circle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKAsFZq96KnAqr50XLF-T8eBylB2ST1WONfTge2oG9jcR1qn4X9PJ54LP5RJ9naK9vbVzPx9G6g5LYdV4eZZezWVNsIrcbZxt3SXSOokElY8asGFHdGU9uqVoCpTyuG_0R2JkyLlhLBA56X2kZaoi5J1R9dYPUHMilVyC3v9OX1XrkOgDhRuB5qqKV8zBA6ztVU7TUxUbx1VXDOpTr21rjw2oeT3v1B20FwTNFvNjkmrvTTlhB2zNGvuc9yRvH5eLIJK2H80S_oEPu"/>
</div>
<div className="p-4 md:p-10 flex-grow">
<div className="text-primary-container text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-2 md:mb-4 font-body">In-Person</div>
<h3 className="font-headline text-lg md:text-3xl text-primary mb-2 md:mb-4 italic">In-Person Sessions</h3>
<p className="text-on-surface-variant text-sm md:text-lg leading-relaxed font-body">
                            Experience the power of direct guidance in intimate group settings.
                        </p>
</div>
</div>
{/*  Program 2  */}
<div className="group bg-primary text-surface-container-low rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full reveal delay-100 hover-lift">
<div className="relative h-40 md:h-64 overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" data-alt="laptop screen showing a yoga instructor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWRcqKAdPGL37wX4hD6WW58UWBrTgJNILlNGBdSfLt9VR_bAp383kIYgxYeUNM1QPTYYUoygS3GqHSXKQJBZJNLDc8tOXbH_hBqg2TWc-uBWpGMYT-4K4V4XfrKQVoP4EmSs_Nbzge40d5M5CkY95E5n_THOfOuqlUrnb01jnIcT7s6abvZxdESlwsNEEPdsO3BwBdaP86I_MTMaNm9S_xfnyhYF-GfKGCHNObkJVgRnw4XmLlyHrgq5n9hNj1RVNcufyWLZNfw4Re"/>
</div>
<div className="p-4 md:p-10 flex-grow">
<div className="text-secondary-fixed text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-2 md:mb-4 font-body">Digital Sanctuary</div>
<h3 className="font-headline text-lg md:text-3xl text-white mb-2 md:mb-4 italic">Live Online Sessions</h3>
<p className="text-surface-container-low/80 text-sm md:text-lg leading-relaxed font-body">
                            Join from anywhere with our interactive live sessions.
                        </p>
</div>
</div>
{/*  Program 3  */}
<div className="group bg-surface-container-lowest rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-surface-container reveal delay-200 hover-lift">
<div className="relative h-40 md:h-64 overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" data-alt="corporate employees practicing yoga" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6QT08P0L2jjmsBqjIGrQxdaNPGmtzBPyMtA5kRLwxDpgtyvoKEcR8T5lDq28xM4y5EXMgzVjjeFXv9khbDbkCAi9W-YD_6wdxVa9IviuG3TLysjN7_67KFlT7ZhylwFqUY2pj1FTTcRMgquL0DPsNVADm2KPgAGa9bdKrBJYc1ESXjUB77QTKtqTGsMBD6hF3UMObQSgPUU-PgwhJM0ZLAxRw7nK1AqydCkoy1NDf5wr-HkgaWnxbQsSaWbinKvisOR_cFZGrzWFM"/>
</div>
<div className="p-4 md:p-10 flex-grow">
<div className="text-primary-container text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-2 md:mb-4 font-body">Enterprise</div>
<h3 className="font-headline text-lg md:text-3xl text-primary mb-2 md:mb-4 italic">Corporate Wellness</h3>
<p className="text-on-surface-variant text-sm md:text-lg leading-relaxed font-body">
                            Bring wellbeing to your workplace with customized programs.
                        </p>
</div>
</div>
{/*  Program 4  */}
<div className="group bg-primary text-surface-container-low rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col h-full reveal delay-300 hover-lift">
<div className="relative h-40 md:h-64 overflow-hidden">
<img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" data-alt="Personal yoga coaching session" src="/private_coaching.png"/>
</div>
<div className="p-4 md:p-10 flex-grow">
<div className="text-secondary-fixed text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-2 md:mb-4 font-body">Exclusive</div>
<h3 className="font-headline text-xl md:text-3xl text-white mb-2 md:mb-4 italic">Private Coaching</h3>
<p className="text-surface-container-low/80 text-sm md:text-lg leading-relaxed font-body">
                            One-on-one sessions tailored specifically to your physiology and goals.
                        </p>
</div>
</div>
</div>
</div>
</section>
{/*  Inquiry Section  */}
<section className="relative py-20 md:py-32 px-6 md:px-12 overflow-hidden">
  <div className="absolute inset-0 z-0">
    <EtheralShadow 
      color="rgba(113, 127, 107, 0.4)" // Soft Sage
      animation={{ scale: 80, speed: 60 }} // Faster and more pronounced for visibility
      noise={{ opacity: 0.6, scale: 1.2 }}
      sizing="fill"
    />
  </div>
  <div className="max-w-4xl mx-auto text-center relative z-10">
    <h2 className="swash-italic text-4xl md:text-6xl text-primary mb-12 reveal">How can we help your journey?</h2>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
      <label className="cursor-pointer group reveal delay-100 hover-lift">
        <input className="peer hidden" name="interest" type="radio"/>
        <div className="p-4 md:p-8 rounded-xl bg-surface/80 backdrop-blur-md border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary-container peer-checked:text-white transition-all h-full flex flex-col items-center justify-center text-center">
          <span className="material-symbols-outlined text-3xl md:text-4xl mb-2 md:mb-4 block group-hover:scale-110 transition-transform">bolt</span>
          <span className="font-headline font-bold text-base md:text-xl italic">Physical Vitality</span>
        </div>
      </label>
      <label className="cursor-pointer group reveal delay-200 hover-lift">
        <input className="peer hidden" name="interest" type="radio"/>
        <div className="p-4 md:p-8 rounded-xl bg-surface/80 backdrop-blur-md border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary-container peer-checked:text-white transition-all h-full flex flex-col items-center justify-center text-center">
          <span className="material-symbols-outlined text-3xl md:text-4xl mb-2 md:mb-4 block group-hover:scale-110 transition-transform">psychology</span>
          <span className="font-headline font-bold text-base md:text-xl italic">Mental Clarity</span>
        </div>
      </label>
      <label className="cursor-pointer group reveal delay-300 hover-lift">
        <input className="peer hidden" name="interest" type="radio"/>
        <div className="p-4 md:p-8 rounded-xl bg-surface/80 backdrop-blur-md border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary-container peer-checked:text-white transition-all h-full flex flex-col items-center justify-center text-center">
          <span className="material-symbols-outlined text-3xl md:text-4xl mb-2 md:mb-4 block group-hover:scale-110 transition-transform">auto_awesome</span>
          <span className="font-headline font-bold text-base md:text-xl italic">Spiritual Growth</span>
        </div>
      </label>
      <label className="cursor-pointer group reveal delay-400 hover-lift">
        <input className="peer hidden" name="interest" type="radio"/>
        <div className="p-4 md:p-8 rounded-xl bg-surface/80 backdrop-blur-md border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary-container peer-checked:text-white transition-all h-full flex flex-col items-center justify-center text-center">
          <span className="material-symbols-outlined text-3xl md:text-4xl mb-2 md:mb-4 block group-hover:scale-110 transition-transform">spa</span>
          <span className="font-headline font-bold text-base md:text-xl italic">Inner Peace</span>
        </div>
      </label>
    </div>
    <button 
      onClick={openRegistrationModal}
      className="bg-primary text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-primary-container transition-all shadow-xl font-body relative z-20"
    >
        Submit Inquiry
    </button>
  </div>
</section>
{/*  Footer  */}
    </div>
  );
}