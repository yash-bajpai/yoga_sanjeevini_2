import useScrollReveal from '../hooks/useScrollReveal';

export default function BenefitsFaq() {
  useScrollReveal();
  return (
    <div id="benefits-faq">
      <main>
{/*  Hero Section  */}
<section className="relative min-h-[60vh] md:min-h-[716px] flex items-center px-6 md:px-12 pt-20 pb-20 md:pb-32 overflow-hidden">
<div className="max-w-screen-2xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
<div className="md:col-span-7 z-10 text-center md:text-left reveal">
<span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-medium text-sm mb-6 tracking-wider font-serif italic">Holistic Wellness</span>
<h1 className="font-headline text-5xl md:text-9xl text-primary leading-[1] mb-8">
                    Cultivate Vitality <br/>
<span className="italic font-light md:block">&amp; Inner Clarity</span>
</h1>
<p className="text-xl md:text-2xl text-on-surface-variant max-w-xl leading-relaxed mb-10 font-serif mx-auto md:mx-0">
                    Discover the profound science of Classical Hatha Yoga. A journey to harmonize your physical body, calm your mind, and awaken your inner spirit.
                </p>
<div className="flex flex-wrap justify-center md:justify-start gap-4">
<button className="bg-primary-fixed text-on-primary-fixed px-8 md:px-10 py-4 rounded-full font-bold text-lg md:text-xl hover:opacity-80 transition-all shadow-xl shadow-primary/5 font-serif">
                        Join Today
                    </button>
<button className="px-8 md:px-10 py-4 rounded-full border border-outline-variant/20 text-primary font-bold text-lg md:text-xl hover:bg-surface-container-low transition-all font-serif">
                        View Schedule
                    </button>
</div>
</div>
<div className="md:col-span-5 relative mt-12 md:mt-0 reveal delay-200">
<div className="rounded-xl overflow-hidden aspect-[4/5] shadow-2xl relative z-10 max-w-sm mx-auto md:max-w-none">
<img alt="Peaceful practitioner in a seated yoga pose in a sun-drenched studio" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoUD6mLI0bkTBbLxgrlSdlAra9UGPPaovBTYmFsG4ThdCrJeOLbyp1p_EmTVDKfF-9jO2CltBxjthljTGWHT7y65VlVOkB7xBai_IY09vxbQBo5TF7IFSyxpmwYEfT5wFxbLlYt0ZB-qBJNdLgSrArJQ4VBl4i0X_aphnB02xicZdEK6Yz3mS3wc85T_DlOs0VLbUjZcLXt-LTDuELge8bag5fGiPLTlnm8PGGgvI0bs82o8wVqYNew1W3aZqoQ-c3slJKZuV5ZDpB"/>
</div>
<div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary-fixed opacity-30 blur-3xl rounded-full -z-10"></div>
</div>
</div>
</section>
{/*  Benefits Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low">
<div className="max-w-screen-2xl mx-auto">
<div className="max-w-3xl mb-16 md:mb-24 text-center md:text-left mx-auto md:mx-0 reveal">
<h2 className="font-headline text-4xl md:text-6xl text-primary mb-8 leading-tight italic">The Path to Alignment</h2>
<p className="text-2xl md:text-3xl font-serif italic text-on-surface-variant leading-relaxed">
                    "Our classical Hatha Yoga practices are designed to re-establish the system's natural alignment and unlock deeper dimensions of your existence."
                </p>
</div>
{/*  Asymmetric Bento Grid  */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
{/*  Item 1: Large  */}
<div className="md:col-span-2 bg-surface-container-lowest p-8 md:p-12 rounded-xl flex flex-col justify-between group hover:bg-primary transition-colors duration-500 hover-lift reveal">
<div className="flex justify-between items-start mb-12">
<span className="material-symbols-outlined text-4xl text-primary group-hover:text-secondary-fixed transition-colors">fitness_center</span>
<span className="text-primary/20 text-5xl md:text-7xl font-headline group-hover:text-white/10 transition-colors italic">01</span>
</div>
<div>
<h3 className="font-headline text-3xl md:text-4xl text-primary mb-4 group-hover:text-white transition-colors italic">Physical Strength &amp; Flexibility</h3>
<p className="text-on-surface-variant group-hover:text-surface-container-low transition-colors text-lg md:text-xl leading-relaxed max-w-xl font-serif">
                            Systematically strengthens muscles and ligaments while increasing range of motion in joints. Every posture is a deliberate step toward a more resilient body.
                        </p>
</div>
</div>
{/*  Item 2  */}
<div className="bg-surface-container-lowest p-8 md:p-12 rounded-xl flex flex-col justify-between group hover:bg-primary transition-colors duration-500 hover-lift reveal delay-100">
<div className="flex justify-between items-start mb-12">
<span className="material-symbols-outlined text-4xl text-primary group-hover:text-secondary-fixed transition-colors">self_improvement</span>
<span className="text-primary/20 text-5xl md:text-7xl font-headline group-hover:text-white/10 transition-colors italic">02</span>
</div>
<div>
<h3 className="font-headline text-3xl md:text-4xl text-primary mb-4 group-hover:text-white transition-colors italic">Calm &amp; Focused Mind</h3>
<p className="text-on-surface-variant group-hover:text-surface-container-low transition-colors text-lg md:text-xl leading-relaxed font-serif">
                            Stabilizes the mind and sharpens cognitive focus, reducing mental clutter of modern life.
                        </p>
</div>
</div>
{/*  Item 3  */}
<div className="bg-surface-container-lowest p-8 md:p-12 rounded-xl flex flex-col justify-between group hover:bg-primary transition-colors duration-500 hover-lift reveal delay-200">
<div className="flex justify-between items-start mb-12">
<span className="material-symbols-outlined text-4xl text-primary group-hover:text-secondary-fixed transition-colors">favorite</span>
<span className="text-primary/20 text-5xl md:text-7xl font-headline group-hover:text-white/10 transition-colors italic">03</span>
</div>
<div>
<h3 className="font-headline text-3xl md:text-4xl text-primary mb-4 group-hover:text-white transition-colors italic">Emotional Balance</h3>
<p className="text-on-surface-variant group-hover:text-surface-container-low transition-colors text-lg md:text-xl leading-relaxed font-serif">
                            Regulates the endocrine system to foster a steady sense of joy and inner equilibrium.
                        </p>
</div>
</div>
{/*  Item 4  */}
<div className="bg-surface-container-lowest p-8 md:p-12 rounded-xl flex flex-col justify-between group hover:bg-primary transition-colors duration-500 hover-lift reveal delay-300">
<div className="flex justify-between items-start mb-12">
<span className="material-symbols-outlined text-4xl text-primary group-hover:text-secondary-fixed transition-colors">spa</span>
<span className="text-primary/20 text-5xl md:text-7xl font-headline group-hover:text-white/10 transition-colors italic">04</span>
</div>
<div>
<h3 className="font-headline text-3xl md:text-4xl text-primary mb-4 group-hover:text-white transition-colors italic">Stress Relief</h3>
<p className="text-on-surface-variant group-hover:text-surface-container-low transition-colors text-lg md:text-xl leading-relaxed font-serif">
                            Activates the parasympathetic nervous system to effectively dissolve deep-rooted stress.
                        </p>
</div>
</div>
{/*  Item 5  */}
<div className="bg-surface-container-lowest p-8 md:p-12 rounded-xl flex flex-col justify-between group hover:bg-primary transition-colors duration-500 hover-lift reveal delay-400">
<div className="flex justify-between items-start mb-12">
<span className="material-symbols-outlined text-4xl text-primary group-hover:text-secondary-fixed transition-colors">all_inclusive</span>
<span className="text-primary/20 text-5xl md:text-7xl font-headline group-hover:text-white/10 transition-colors italic">05</span>
</div>
<div>
<h3 className="font-headline text-3xl md:text-4xl text-primary mb-4 group-hover:text-white transition-colors italic">Holistic Wellbeing</h3>
<p className="text-on-surface-variant group-hover:text-surface-container-low transition-colors text-lg md:text-xl leading-relaxed font-serif">
                            A comprehensive approach that nurtures the physical, mental, and spiritual self.
                        </p>
</div>
</div>
</div>
</div>
</section>
{/*  Quote Section  */}
<section className="py-24 md:py-40 px-6 md:px-12 bg-primary text-white text-center relative overflow-hidden">
<div className="absolute top-0 left-0 w-full h-full opacity-10">
<img alt="Soft focused background of mountain peaks at sunrise" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWpqXT3vh8C90992bHIvvR5xPYK8hsrFRXYmhZskB9Z6xLfnziKIW2aD5PVbTDg6I-jcxOGRPBtb7gKp89h7s2sjqGy18ok1oWn6F4xBoGCBnTJq-uGYV4Nf15bn7iCEvCU88Y7FxY92TjsYTK4tR6pqaVsMWz0tNYvArIEVFPBG_OGQnRiBAgItnCYn_K_f3fUrdE1q1aUstaJX3RnWVUJe43hlQHereOh5vwFow94SOZlWN4vuwN1bb8BqmK4gr_irGAn21qCgQi"/>
</div>
<div className="relative z-10 max-w-4xl mx-auto reveal">
<span className="material-symbols-outlined text-secondary-fixed text-5xl md:text-6xl mb-8">format_quote</span>
<blockquote className="font-headline text-4xl md:text-8xl italic leading-tight mb-8 font-light">
                "Yoga is not just an exercise; it is a way of living."
            </blockquote>
<div className="w-20 md:w-24 h-px bg-secondary-fixed mx-auto mb-8"></div>
<p className="uppercase tracking-widest text-secondary-fixed font-bold font-serif italic text-base md:text-lg">Wisdom of the Ages</p>
</div>
</section>
{/*  FAQ Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-background">
<div className="max-w-screen-xl mx-auto">
<div className="text-center mb-16 md:mb-20 reveal">
<h2 className="font-headline text-4xl md:text-6xl text-primary mb-4 italic">Common Enquiries</h2>
<p className="text-on-surface-variant font-serif text-lg md:text-xl italic">Finding clarity before you begin your practice.</p>
</div>
<div className="space-y-4 max-w-4xl mx-auto">
{/*  FAQ Item 1  */}
<div className="bg-surface-container-low rounded-xl overflow-hidden reveal">
<div className="p-6 md:p-8 cursor-pointer flex justify-between items-center group">
<h4 className="text-xl md:text-2xl font-headline text-primary group-hover:italic transition-all">Who can practice?</h4>
<span className="material-symbols-outlined text-primary/40">expand_more</span>
</div>
<div className="px-6 md:px-8 pb-6 md:pb-8">
<p className="text-on-surface-variant text-lg md:text-xl leading-relaxed font-serif">
                            Classical Hatha Yoga is designed for everyone. Regardless of age, physical condition, or lifestyle, these practices can be adapted to suit your unique needs and capacities.
                        </p>
</div>
</div>
{/*  FAQ Item 2  */}
<div className="bg-surface-container-low rounded-xl overflow-hidden reveal delay-100">
<div className="p-6 md:p-8 cursor-pointer flex justify-between items-center group">
<h4 className="text-xl md:text-2xl font-headline text-primary group-hover:italic transition-all">Is prior experience required?</h4>
<span className="material-symbols-outlined text-primary/40">expand_more</span>
</div>
<div className="px-6 md:px-8 pb-6 md:pb-8">
<p className="text-on-surface-variant text-lg md:text-xl leading-relaxed font-serif">
                            No prior experience is necessary. Our introductory programs are specifically crafted for beginners to build a solid foundation from the ground up, ensuring safe and effective practice.
                        </p>
</div>
</div>
{/*  FAQ Item 3  */}
<div className="bg-surface-container-low rounded-xl overflow-hidden reveal delay-200">
<div className="p-6 md:p-8 cursor-pointer flex justify-between items-center group">
<h4 className="text-xl md:text-2xl font-headline text-primary group-hover:italic transition-all">How soon can I feel the benefits?</h4>
<span className="material-symbols-outlined text-primary/40">expand_more</span>
</div>
<div className="px-6 md:px-8 pb-6 md:pb-8">
<p className="text-on-surface-variant text-lg md:text-xl leading-relaxed font-serif">
                            Many practitioners report a sense of lightness and clarity after the very first session. Consistent practice over 2–3 weeks usually yields noticeable improvements in physical flexibility and mental calmness.
                        </p>
</div>
</div>
{/*  FAQ Item 4  */}
<div className="bg-surface-container-low rounded-xl overflow-hidden reveal delay-300">
<div className="p-6 md:p-8 cursor-pointer flex justify-between items-center group">
<h4 className="text-xl md:text-2xl font-headline text-primary group-hover:italic transition-all">Is it suitable for working professionals?</h4>
<span className="material-symbols-outlined text-primary/40">expand_more</span>
</div>
<div className="px-6 md:px-8 pb-6 md:pb-8">
<p className="text-on-surface-variant text-lg md:text-xl leading-relaxed font-serif">
                            Absolutely. The practices are particularly beneficial for those with demanding careers, as they help manage stress, improve posture affected by desk work, and increase sustained energy levels throughout the day.
                        </p>
</div>
</div>
</div>
</div>
</section>
{/*  CTA Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-highest">
<div className="max-w-screen-2xl mx-auto">
<div className="bg-primary rounded-[2rem] md:rounded-[3rem] p-8 md:p-24 text-center relative overflow-hidden reveal">
<div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-primary-fixed/20 blur-[60px] md:blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
<div className="relative z-10 max-w-2xl mx-auto">
<h2 className="font-headline text-4xl md:text-8xl text-white mb-8 md:mb-10 leading-tight italic font-light">Begin Your Transformation</h2>
<p className="text-surface-container-low text-xl md:text-2xl mb-10 md:mb-12 leading-relaxed font-serif italic">
                        Start your journey with a community dedicated to authentic practice and holistic growth.
                    </p>
<button className="bg-primary-fixed text-on-primary-fixed px-10 md:px-12 py-4 md:py-5 rounded-full font-bold text-xl md:text-2xl hover:scale-105 transition-transform duration-300 shadow-2xl shadow-black/20 flex items-center gap-3 mx-auto font-serif">
                        Join Today
                        <span className="material-symbols-outlined text-2xl">arrow_right_alt</span>
</button>
</div>
</div>
</div>
</section>
</main>
{/*  Footer  */}
    </div>
  );
}