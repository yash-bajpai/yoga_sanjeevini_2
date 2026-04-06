import useScrollReveal from '../hooks/useScrollReveal';
import { useModal } from '../context/ModalContext';

export default function AboutInstructor() {
  const { openRegistrationModal } = useModal();
  useScrollReveal();
  return (
    <div id="about-instructor">
<main>
{/*  Instructor Hero  */}
<section className="relative min-h-[70vh] md:min-h-[921px] flex items-center pt-20 px-6 md:px-12 overflow-hidden">
<div className="max-w-screen-2xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
<div className="lg:col-span-7 z-10 text-center lg:text-left reveal">
<h2 className="font-serif italic text-primary text-2xl md:text-3xl mb-4">The Presence Behind the Practice</h2>
<h1 className="font-serif text-5xl md:text-9xl text-primary font-bold leading-[0.9] mb-8">
                    Sanjeevini <br/>
<span className="italic text-primary-container">Agrawal</span>
</h1>
<p className="font-serif text-2xl md:text-4xl text-primary/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed italic mb-10">
                    "Yoga is not just an exercise; it is a way of living your life to the peak of your potential."
                </p>
<div className="flex flex-col gap-2">
<span className="text-sm uppercase tracking-[0.2em] font-bold text-primary/60">Credential</span>
<p className="font-serif text-xl font-medium text-primary">Certified Classical Hatha Yoga Instructor from Isha Foundation</p>
</div>
</div>
<div className="lg:col-span-5 relative mt-12 lg:mt-0 reveal delay-200">
<div className="aspect-[4/5] rounded-xl overflow-hidden editorial-shadow bg-surface-container-low max-w-md mx-auto lg:max-w-none">
<img alt="Sanjeevini Agrawal Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuABiGhLVGJWuHi-ooBagAcMZS85_cohDHI6nIEpxndx3-QbyX8rZFgQ2uwEqbK3QcSb_FAgjS1R2aNBglQ0xRzzlWQKcJCqRaNxrGHRFpZyYs3anDs_qn4SlqQcThisbGbLSs4ZM59_znpu4HvJqDDr1-s_VwI-QxBodiXYphkPihq_0JX4X9IP5Cg6pqsAHcjEOqgdEzcn7aMDPt5sCAEkwGVmrdxDMrh7hIlbzSxVCfJEo4z_SpmrVzOHJv9fGhpzT6db_MdVl-1R"/>
</div>
{/*  Decorative element  */}
<div className="absolute -bottom-8 -left-8 w-48 h-48 bg-secondary-fixed rounded-full -z-10 opacity-30 blur-3xl"></div>
</div>
</div>
</section>
{/*  Bio Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-low">
<div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
<div className="md:sticky md:top-40 text-center md:text-left reveal">
<h3 className="font-serif text-4xl md:text-6xl text-primary leading-tight">
                    A Journey Back <br/><span className="italic">to the Purest Form</span>
</h3>
</div>
<div className="space-y-8 text-lg md:text-2xl text-on-surface/80 leading-relaxed text-center md:text-left reveal delay-100">
<p>
                    Sanjeevini Agrawal is a dedicated practitioner and teacher of Classical Hatha Yoga, trained in the pristine and ancient lineage of the Isha Foundation. Her approach is rooted in the belief that yoga should be practiced in its purest form to truly transform the human system.
                </p>
<p>
                    Having completed her intensive Hatha Yoga Teacher Training in Coimbatore, India, she brings the weight of a 15,000-year-old tradition to her students, offering tools that go beyond physical flexibility into the realm of mental clarity and spiritual balance.
                </p>
<div className="pt-8 flex flex-col items-center md:items-start">
<div className="h-px w-24 bg-primary/20 mb-8 font-serif"></div>
<p className="font-serif italic text-2xl md:text-3xl text-primary leading-relaxed">Dedicated to preserving the sanctity of yoga through precise transmission.</p>
</div>
</div>
</div>
</section>
{/*  Credentials Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-background">
<div className="max-w-screen-2xl mx-auto">
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
<div className="p-8 md:p-12 rounded-lg bg-surface-container-lowest editorial-shadow border-outline-variant/10 border text-center hover-lift reveal">
<span className="material-symbols-outlined text-5xl text-primary mb-6 md:mb-8" data-icon="verified_user">verified_user</span>
<h4 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-4">Authentic Certification</h4>
<p className="font-serif text-lg md:text-xl text-on-surface/70">Certified Classical Hatha Yoga Instructor</p>
</div>
<div className="p-8 md:p-12 rounded-lg bg-primary text-surface-container-low editorial-shadow text-center hover-lift reveal delay-100">
<span className="material-symbols-outlined text-5xl text-secondary-fixed mb-6 md:mb-8" data-icon="temple_buddhist">temple_buddhist</span>
<h4 className="font-serif text-2xl md:text-3xl font-bold text-secondary-fixed mb-4 italic">Traditional Training</h4>
<p className="font-serif text-lg md:text-xl opacity-80">Extensive residential training at Isha Foundation</p>
</div>
<div className="p-8 md:p-12 rounded-lg bg-surface-container-lowest editorial-shadow border-outline-variant/10 border text-center hover-lift reveal delay-200">
<span className="material-symbols-outlined text-5xl text-primary mb-6 md:mb-8" data-icon="history_edu">history_edu</span>
<h4 className="font-serif text-2xl md:text-3xl font-bold text-primary mb-4">Ancient Lineage</h4>
<p className="font-serif text-lg md:text-xl text-on-surface/70">Preserving the 15,000-year authentic lineage of Hatha Yoga</p>
</div>
</div>
</div>
</section>
{/*  Guided Practices Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-surface-container-high/30">
<div className="max-w-screen-2xl mx-auto">
<div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 text-center md:text-left gap-6 reveal">
<div className="font-serif text-4xl md:text-6xl text-primary mb-4">
                  Guided <span className="italic">Practices</span>
                  <p className="font-serif text-lg md:text-xl text-primary/60 max-w-md">Experience the stillness through our introductory instructional sessions.</p>
</div>
<button 
  onClick={openRegistrationModal}
  className="font-serif font-bold text-primary flex items-center gap-2 group text-lg"
>
    View All Practices <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-12">
{/*  Video Card 1  */}
<div className="group cursor-pointer hover-lift reveal">
<div className="relative aspect-video rounded-xl overflow-hidden editorial-shadow mb-6">
<img alt="Surya Kriya Flow" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuByfPSTJW3ujolHjNIKMYIrgsd41HsiKEC4k9GGhnHGYihY_2WPqYH8OBLtAxPh-i5SevrIdBsDUTWS-O8Z-c1IksFYmjjrHd0OvnKpzcvfQ_GYxRJOr2zOc8wp3On-LPvmQBJJDAbMxHbKF7xte-c8VbwIu-rLNm9bmzYgPOe0l47GBk2rMmkHAdwjG3h-dYmf6fEi2uaf6odFgNMHsV-xyFy82ledvvbA863YpQHbRkieJstcZ7kGmVKKYudR3rNeNV6tPaCz-VID"/>
<div className="absolute inset-0 bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
<div className="w-16 h-16 md:w-20 md:h-20 bg-secondary-fixed rounded-full flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-4xl" data-icon="play_arrow" data-variation="fill">play_arrow</span>
</div>
</div>
<div className="absolute bottom-6 left-6 bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold text-primary font-serif">
                            12:45
                        </div>
</div>
<h5 className="font-serif text-3xl md:text-4xl text-primary mb-2 italic">Surya Kriya Flow</h5>
<p className="font-serif text-lg md:text-xl text-primary/60">A fire-based practice to align the inner system with the sun's cycle.</p>
</div>
{/*  Video Card 2  */}
<div className="group cursor-pointer hover-lift reveal delay-100">
<div className="relative aspect-video rounded-xl overflow-hidden editorial-shadow mb-6">
<img alt="Angamardana Basics" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCazo7GYVFhqR8tkWUAkLoXc-bWw-nIwkkNJUluVQw6_dJbzP4mkRjze3Z75T4ghXk9w4G-qKIBaMyqWPGezZb-STjzvo1_gg_En_Y1o2APOCg9AxXdjRCJ48T0wG0CKnl4Ks7qRMPx9NeYWjmA1JZUoDMTFIZfplJdIEliCvQccx8mubHEMUm-HBhj7QAT1LcFGHIpmB6pwJeTxh8pXPezbfMNtXZsjeN30aRdxHOqolpCjXaXhxEjClsBaDLxh6BsqYpIL3h4IUmI"/>
<div className="absolute inset-0 bg-primary/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
<div className="w-16 h-16 md:w-20 md:h-20 bg-secondary-fixed rounded-full flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-4xl" data-icon="play_arrow" data-variation="fill">play_arrow</span>
</div>
</div>
<div className="absolute bottom-6 left-6 bg-surface/90 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold text-primary font-serif">
                            18:20
                        </div>
</div>
<h5 className="font-serif text-3xl md:text-4xl text-primary mb-2 italic">Angamardana Basics</h5>
<p className="font-serif text-lg md:text-xl text-primary/60">Mastering the limbs: A dynamic system to invigorate the muscles and joints.</p>
</div>
</div>
</div>
</section>
{/*  Testimonials Section  */}
<section className="py-20 md:py-32 px-6 md:px-12 bg-background overflow-hidden">
<div className="max-w-screen-2xl mx-auto">
<h2 className="font-serif text-4xl md:text-6xl text-primary mb-16 text-center italic reveal">Voices from the Path</h2>
<div className="flex gap-6 md:gap-8 overflow-x-auto pb-12 no-scrollbar snap-x snap-mandatory reveal delay-100">
{/*  Testimonial 1  */}
<div className="flex-none w-[85vw] md:w-[600px] snap-center">
<div className="bg-surface-container-low p-8 md:p-16 rounded-xl relative h-full">
<span className="material-symbols-outlined text-primary/10 text-6xl md:text-8xl absolute top-6 md:top-8 right-6 md:right-8" data-icon="format_quote">format_quote</span>
<p className="font-serif text-2xl md:text-3xl text-primary leading-relaxed mb-8 italic">
                            "The depth of knowledge Sanjeevini brings to each session is profound. It's not just a workout; it's a recalibration of my entire being."
                        </p>
<div>
<h6 className="font-serif font-bold text-primary text-xl">Aditi Sharma</h6>
<p className="font-serif text-primary/60 uppercase tracking-widest text-xs">Pranayama Practitioner</p>
</div>
</div>
</div>
{/*  Testimonial 2  */}
<div className="flex-none w-[85vw] md:w-[600px] snap-center">
<div className="bg-primary text-surface p-8 md:p-16 rounded-xl relative h-full">
<span className="material-symbols-outlined text-surface/10 text-6xl md:text-8xl absolute top-6 md:top-8 right-6 md:right-8" data-icon="format_quote">format_quote</span>
<p className="font-serif text-2xl md:text-3xl text-secondary-fixed leading-relaxed mb-8 italic">
                            "Sanjeevini's presence is incredibly calming. She teaches with such precision and patience, making complex asanas feel accessible."
                        </p>
<div>
<h6 className="font-serif font-bold text-white text-xl">Rohan Mehta</h6>
<p className="font-serif text-surface/60 uppercase tracking-widest text-xs">Surya Kriya Student</p>
</div>
</div>
</div>
{/*  Testimonial 3  */}
<div className="flex-none w-[85vw] md:w-[600px] snap-center">
<div className="bg-surface-container-low p-8 md:p-16 rounded-xl relative h-full">
<span className="material-symbols-outlined text-primary/10 text-6xl md:text-8xl absolute top-6 md:top-8 right-6 md:right-8" data-icon="format_quote">format_quote</span>
<p className="font-serif text-2xl md:text-3xl text-primary leading-relaxed mb-8 italic">
                            "Authenticity is rare today. Learning yoga from someone trained in the Isha tradition feels like tapping into a source of pure energy."
                        </p>
<div>
<h6 className="font-serif font-bold text-primary text-xl">Kavita Iyer</h6>
<p className="font-serif text-primary/60 uppercase tracking-widest text-xs">Advanced Hatha Yoga</p>
</div>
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