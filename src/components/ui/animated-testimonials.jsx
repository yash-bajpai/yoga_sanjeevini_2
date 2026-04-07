import { Avatar, AvatarFallback } from './avatar';
import { Separator } from './separator';
import { Quote } from 'lucide-react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export function AnimatedTestimonials({
  title = 'Voices from the Path',
  subtitle = 'Reflections from those who have walked this journey.',
  testimonials = [],
  autoRotateInterval = 6000,
  className,
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const controls = useAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  useEffect(() => {
    if (isInView) controls.start('visible');
  }, [isInView, controls]);

  useEffect(() => {
    if (autoRotateInterval <= 0 || testimonials.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, autoRotateInterval);
    return () => clearInterval(interval);
  }, [autoRotateInterval, testimonials.length]);

  if (testimonials.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className={`py-20 md:py-32 px-6 md:px-12 bg-[#ECEEE5] overflow-hidden ${className || ''}`}
    >
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center"
        >
          {/* Left — Heading & navigation dots */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center space-y-6">
            <h2 className="font-headline text-4xl md:text-6xl text-[#1b2e11] italic leading-tight">
              {title}
            </h2>
            <p className="font-serif text-lg md:text-xl text-[#1b2e11]/60 italic leading-relaxed max-w-md">
              {subtitle}
            </p>

            {/* Navigation dots */}
            <div className="flex items-center gap-3 pt-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    activeIndex === index
                      ? 'w-10 bg-[#1b2e11]'
                      : 'w-2.5 bg-[#1b2e11]/25'
                  }`}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next arrows */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() =>
                  setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
                }
                className="w-11 h-11 rounded-full border border-[#1b2e11]/20 flex items-center justify-center text-[#1b2e11]/60 hover:bg-[#1b2e11] hover:text-white transition-all duration-300"
                aria-label="Previous"
              >
                ‹
              </button>
              <button
                onClick={() =>
                  setActiveIndex((i) => (i + 1) % testimonials.length)
                }
                className="w-11 h-11 rounded-full border border-[#1b2e11]/20 flex items-center justify-center text-[#1b2e11]/60 hover:bg-[#1b2e11] hover:text-white transition-all duration-300"
                aria-label="Next"
              >
                ›
              </button>
            </div>
          </motion.div>

          {/* Right — Animated testimonial card stack */}
          <motion.div variants={itemVariants} className="relative min-h-[360px] md:min-h-[420px]">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                className="absolute inset-0"
                initial={{ opacity: 0, x: 60 }}
                animate={{
                  opacity: activeIndex === index ? 1 : 0,
                  x: activeIndex === index ? 0 : 60,
                  scale: activeIndex === index ? 1 : 0.96,
                }}
                transition={{ duration: 0.55, ease: 'easeInOut' }}
                style={{ zIndex: activeIndex === index ? 10 : 0, pointerEvents: activeIndex === index ? 'auto' : 'none' }}
              >
                {/* Card — alternating light / dark like the original */}
                <div
                  className={`rounded-2xl p-8 md:p-12 h-full flex flex-col shadow-xl ${
                    index % 2 === 0
                      ? 'bg-[#ECEEE5] border border-[#1b2e11]/10'
                      : 'bg-[#1b2e11] text-white'
                  }`}
                >
                  {/* Quote icon */}
                  <Quote
                    className={`h-8 w-8 mb-6 rotate-180 ${
                      index % 2 === 0 ? 'text-[#1b2e11]/15' : 'text-white/15'
                    }`}
                  />

                  <p
                    className={`font-serif text-xl md:text-2xl italic leading-relaxed flex-1 ${
                      index % 2 === 0 ? 'text-[#1b2e11]' : 'text-[#ECEEE5]'
                    }`}
                  >
                    {testimonial.content}
                  </p>

                  <Separator className="my-6" />

                  {/* Author row */}
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-[#1b2e11]/10">
                      <AvatarFallback
                        className={
                          index % 2 === 0
                            ? 'bg-[#1b2e11] text-[#ECEEE5]'
                            : 'bg-[#ECEEE5] text-[#1b2e11]'
                        }
                      >
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3
                        className={`font-serif font-bold text-lg ${
                          index % 2 === 0 ? 'text-[#1b2e11]' : 'text-white'
                        }`}
                      >
                        {testimonial.name}
                      </h3>
                      <p
                        className={`font-serif text-xs uppercase tracking-widest ${
                          index % 2 === 0 ? 'text-[#1b2e11]/50' : 'text-[#ECEEE5]/60'
                        }`}
                      >
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Decorative blobs */}
            <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-2xl bg-[#1b2e11]/5 -z-10" />
            <div className="absolute -top-8 -right-8 h-28 w-28 rounded-2xl bg-[#1b2e11]/5 -z-10" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
