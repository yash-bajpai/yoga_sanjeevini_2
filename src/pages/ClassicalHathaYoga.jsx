import useScrollReveal from '../hooks/useScrollReveal';
import { useModal } from '../context/ModalContext';

export default function ClassicalHathaYoga() {
  const { openRegistrationModal } = useModal();
  useScrollReveal();
  return (
    <div id="classical-hatha-yoga">
<main className="pt-24">
{/*  Hero Section  */}
<section className="relative min-h-[600px] md:min-h-[800px] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
<div className="absolute inset-0 z-0 text-center">
<img className="w-full h-full object-cover opacity-20" data-alt="Serene morning light filtering through a minimalist yoga studio with wooden floors and a single woven mat in the center, soft shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARTb3CwNz3C5A5N0O3zTkSkGmNpDjh_kRthE07jdilXPCQRmseeET8lDF1aMzU-Gu3H0OfPaBvQZ8iDg8PLJoX2RgN3rB2xXqZ4VvhCwcvqJMjWswOziIWNcdPFy05lTREx2JUL8HXYZGqDO7azIWrblXsHq1K7_Y4_09jUbRL4tt2Y3eLQHo3Cm8vCsWAuRgNrFjpLfAS8Hjgnu4_pc95rll-Kkmgvbp3A3ERy-_md2ZFaS2HwIVSpnYR6-C0q5-DVK8HomvQ9-74"/>
</div>
<div className="relative z-10 max-w-4xl mx-auto space-y-6 md:space-y-8">
<h1 className="font-headline text-4xl md:text-8xl font-light tracking-tight leading-[1.1] text-primary reveal">
                A precise, <span className="italic">systematic</span>, and efficient approach to inner wellbeing.
            </h1>
<p className="font-headline italic text-lg md:text-3xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed reveal delay-100">
                Yoga Sanjeevini brings the timeless wisdom of Isha Classical Hatha Yoga to the modern seeker. Not as an exercise, but as a gateway to liberation.
            </p>
<div className="pt-6 reveal delay-200">
<button 
  onClick={openRegistrationModal}
  className="bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-container transition-all shadow-xl hover-lift"
>
    Register Now
</button>
</div>
</div>
</section>
{/*  Authentic Lineage Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low">
<div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
<div className="relative">
<div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl max-w-md mx-auto lg:max-w-none reveal">
<img className="w-full h-full object-cover text-center" data-alt="Ancient stone statue of Adiyogi Shiva in a meditative pose surrounded by lush green foliage and mystical mist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfwqd2G7tLwkb9gAheT8CjxZMY5oa18ZsnmCbXQQfSYlNs6kZfmZ5qA8jjidXdBIJFEjPLRRk2pm4DKjsg2AfopkwvDejWr7lD7HY0PSoWREITFvi75-0GDxgO31fXESKDv3Fdri4pyOfFpuv0243N6ex6j3URl6THJsXDdCPt06AiRf_Zz_1S51-PZF5dEy5i1LPrmvJKOwnIkU05sMXIWpyEkH8BEidicQLx4wzH5lpHIRiwEjczE5LLvGZwB4N8gQQbN35FMZ56"/>
</div>
<div className="absolute -bottom-6 -right-4 md:-bottom-12 md:-right-12 bg-primary p-6 md:p-12 rounded-xl text-white max-w-[280px] md:max-w-sm reveal delay-200">
<p className="font-headline text-xl md:text-3xl italic leading-relaxed">
                        "Yoga is not an evolution of mind or body, it is a tool to transcend them."
                    </p>
</div>
</div>
<div className="space-y-8 md:space-y-12 text-center lg:text-left mt-12 lg:mt-0 reveal delay-100">
<div className="space-y-6">
<h2 className="font-headline text-4xl md:text-6xl text-primary leading-tight italic">Authentic Lineage</h2>
<p className="text-on-surface-variant text-lg md:text-2xl leading-relaxed">
                        Classical Hatha Yoga at Yoga Sanjeevini is taught as a holistic process stemming from the Adiyogi, who first transmitted this science 15,000 years ago. Practices are offered exactly as originally intended — without dilution or modification. 
                    </p>
<p className="text-on-surface-variant text-lg md:text-2xl leading-relaxed">
                        Instructors have undergone intensive residential training in the Isha tradition, ensuring every movement and breath is guided by ancestral precision.
                    </p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 pt-8">
<div className="flex flex-col gap-2 border-l-2 border-primary-fixed pl-6 text-left">
<span className="font-bold text-primary text-lg md:text-xl">15,000 Years</span>
<span className="text-xs md:text-sm text-on-surface-variant uppercase tracking-widest font-label">of History</span>
</div>
<div className="flex flex-col gap-2 border-l-2 border-primary-fixed pl-6 text-left">
<span className="font-bold text-primary text-lg md:text-xl">Isha Certified</span>
<span className="text-xs md:text-sm text-on-surface-variant uppercase tracking-widest font-label">Tradition</span>
</div>
<div className="flex flex-col gap-2 border-l-2 border-primary-fixed pl-6 text-left">
<span className="font-bold text-primary text-lg md:text-xl">Modular</span>
<span className="text-xs md:text-sm text-on-surface-variant uppercase tracking-widest font-label">Learning</span>
</div>
</div>
</div>
</div>
</section>
{/*  Three Core Practices Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-background">
<div className="max-w-screen-2xl mx-auto mb-16 md:mb-20 text-center">
<h2 className="font-headline text-4xl md:text-7xl text-primary mb-4 italic reveal">Core Practices</h2>
<div className="h-px w-20 md:w-32 bg-primary-fixed mx-auto"></div>
</div>
<div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
{/*  Practice 1  */}
<div className="group relative bg-surface-container-lowest rounded-xl p-8 md:p-10 flex flex-col h-full transition-all hover:translate-y-0 hover-lift reveal">
<div className="mb-8 overflow-hidden rounded-lg aspect-video">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A person performing gentle joint rotations in a bright white space, focusing on mindful movement and clarity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4-LTz0LbVQS2qV_nETmGkfsjSLPiWHPzZHoE1Eb5QSVdgb1I33oforE2PG6nh3fBs9BMYW-8NiZTilDTjnNoiFO8c4q03vVMCSktt6Nkx1r9mWkMmiULC-d3iADuVXQ3Kn4dc98z5Yb1e0oJw2iGPPhOKF9-pn3WPAC5-nJiDZOOLpsVFqXhRae1W-zP-BJ_JILOskI-kbCVlf_9c70yXi5WF9oVMgL-zGhosUHW6x6asLVgjAWlRpHnmWcq79K6NevSTi4q5QYDo"/>
</div>
<h3 className="font-headline text-3xl md:text-4xl text-primary mb-4 italic text-center md:text-left">Upa Yoga</h3>
<p className="text-on-surface-variant text-lg md:text-xl leading-relaxed mb-8 flex-grow italic text-center md:text-left">
                    A simple yet powerful set of 10 practices that activate the joints, muscles, and energy system. Ideal for those starting their path or with limited time.
                </p>
<a className="text-primary font-bold flex items-center justify-center md:justify-start gap-2 group-hover:gap-4 transition-all italic text-lg" href="#">
                    Discover Upa Yoga <span className="material-symbols-outlined">east</span>
</a>
</div>
{/*  Practice 2  */}
<div className="group relative bg-surface-container-lowest rounded-xl p-8 md:p-10 flex flex-col h-full transition-all hover:translate-y-0 hover-lift reveal delay-100">
<div className="mb-8 overflow-hidden rounded-lg aspect-video">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="A fit practitioner performing a dynamic dynamic yoga posture showing strength and agility on a dark earth-toned background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEL7vJ0pciKd9yn3FOTd2YM5D5wGjmbwbxnnndt23xygRtSg7cDyTlHne-D5W3BhC2fRkjogaIoCoybsB_GSri75qmKb4t1TU3LYvD7cjJSqRIZ5Iy7gyiuDf0AwRIJvEyGbwgG78M6u_hDzLb1EvWGoIUgLzjf9CwMElwLSqoq1594cVaqm6UsyivD-m1eWZAvu8aKIYgbV7KlN3wNX1nxS4IMcAjk7EibIdlTENeUYLvl-cY1ap4wtfkuE1qvB9oz6h9HwQ2mvY9"/>
</div>
<h3 className="font-headline text-3xl md:text-4xl text-primary mb-4 italic text-center md:text-left">Angamardana</h3>
<p className="text-on-surface-variant text-lg md:text-xl leading-relaxed mb-8 flex-grow italic text-center md:text-left">
                    Meaning "mastery over limbs", a series of 31 dynamic processes to invigorate the body and reach peak physical fitness and mental clarity.
                </p>
<a className="text-primary font-bold flex items-center justify-center md:justify-start gap-2 group-hover:gap-4 transition-all italic text-lg" href="#">
                    Explore Strength <span className="material-symbols-outlined">east</span>
</a>
</div>
{/*  Practice 3  */}
<div className="group relative bg-surface-container-lowest rounded-xl p-8 md:p-10 flex flex-col h-full transition-all hover:translate-y-0 hover-lift reveal delay-200">
<div className="mb-8 overflow-hidden rounded-lg aspect-video">
<img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Silhouetted figure practicing sun salutations at dawn against a soft golden sun, atmospheric and sacred mood" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2nTER9psqnqxQWBlrTlIOWCqcew460kUiHdg_rez9JDOxR0UcfxTJ9p0KbgFz9MTgNNbUuyax_a01qMu2KzT_qQ1hAt89VBDbUftPMrw71Ok2l30PomH5VLkZ6f4px2Mx4Q-c1_BDU5_KQ51srVmhIbiT12ymPZRrvckaXDedcxuKR2BksKxIF9X5Fe0HqzzJBIUmNqO-K6kcUHYgqVzLV7tL3v0mVwOq-9m48Ff2OdXPqVGl08pUC2-sqRfsjxTOr1UV5rhmIwOa"/>
</div>
<h3 className="font-headline text-3xl md:text-4xl text-primary mb-4 italic text-center md:text-left">Surya Kriya</h3>
<p className="text-on-surface-variant text-lg md:text-xl leading-relaxed mb-8 flex-grow italic text-center md:text-left">
                    A potent 21-step process of tremendous antiquity, designed as a holistic process for health, wellness, and complete inner well-being.
                </p>
<a className="text-primary font-bold flex items-center justify-center md:justify-start gap-2 group-hover:gap-4 transition-all italic text-lg" href="#">
                    Learn Surya Kriya <span className="material-symbols-outlined">east</span>
</a>
</div>
</div>
</section>
{/*  Why Isha Hatha Yoga Section  */}
<section className="bg-primary text-surface-container-low py-20 md:py-32 px-6 md:px-12">
<div className="max-w-screen-2xl mx-auto">
<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-start">
<div className="space-y-12 text-center lg:text-left reveal">
<h2 className="font-headline text-4xl md:text-7xl italic font-light">The Isha Approach</h2>
<div className="space-y-8">
<div className="flex flex-col sm:flex-row gap-6 items-center lg:items-start text-center lg:text-left">
<div className="bg-primary-fixed/20 p-3 rounded-full flex-shrink-0">
<span className="material-symbols-outlined text-primary-fixed">verified</span>
</div>
<div>
<h4 className="text-2xl md:text-3xl font-headline italic mb-2">Purity of Transmission</h4>
<p className="opacity-70 text-lg md:text-xl font-headline italic">Practices are taught in their purest form, without personal interpretations or modern fitness shortcuts.</p>
</div>
</div>
<div className="flex flex-col sm:flex-row gap-6 items-center lg:items-start text-center lg:text-left">
<div className="bg-primary-fixed/20 p-3 rounded-full flex-shrink-0">
<span className="material-symbols-outlined text-primary-fixed">energy_savings_leaf</span>
</div>
<div>
<h4 className="text-2xl md:text-3xl font-headline italic mb-2">Biological Alignment</h4>
<p className="opacity-70 text-lg md:text-xl font-headline italic">Every movement is designed to align your system with the natural cycles of the earth and cosmos.</p>
</div>
</div>
<div className="flex flex-col sm:flex-row gap-6 items-center lg:items-start text-center lg:text-left">
<div className="bg-primary-fixed/20 p-3 rounded-full flex-shrink-0">
<span className="material-symbols-outlined text-primary-fixed">self_improvement</span>
</div>
<div>
<h4 className="text-2xl md:text-3xl font-headline italic mb-2">Sustainable Health</h4>
<p className="opacity-70 text-lg md:text-xl font-headline italic">Builds a foundation of physical and mental health that lasts a lifetime, not just a workout session.</p>
</div>
</div>
</div>
</div>
<div className="bg-primary-container p-8 md:p-16 rounded-xl space-y-10 border border-on-primary-container/20 text-center md:text-left reveal delay-200">
<h3 className="font-headline text-3xl md:text-5xl italic font-light">Your Path to Practice</h3>
<p className="text-lg md:text-2xl font-headline italic opacity-90 leading-relaxed">
                        Weekend foundation program available. No prior experience required. Our sessions are structured to take you from a complete beginner to a confident practitioner.
                    </p>
<div className="flex flex-col gap-4">
<button 
  onClick={openRegistrationModal}
  className="bg-primary-fixed text-on-primary-fixed w-full py-4 md:py-5 rounded-full font-bold text-lg hover:brightness-110 transition-all flex justify-center items-center gap-3"
>
    Register Now <span className="material-symbols-outlined">app_registration</span>
</button>
<button className="bg-transparent border border-surface-container-low/30 text-surface-container-low w-full py-4 md:py-5 rounded-full font-bold text-lg hover:bg-surface-container-low/10 transition-all">
                            Book a Free Consultation
                        </button>
<button className="bg-transparent border border-surface-container-low/30 text-surface-container-low w-full py-4 md:py-5 rounded-full font-bold text-lg hover:bg-surface-container-low/10 transition-all">
                            View Class Schedule
                        </button>
</div>
</div>
</div>
</div>
</section>
</main>

{/*  Footer  */}
    </div>
  );
}