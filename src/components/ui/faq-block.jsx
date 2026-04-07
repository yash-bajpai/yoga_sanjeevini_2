"use client";

import React from 'react';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from './accordion';
import { Users, CheckCircle, Sun, Briefcase } from 'lucide-react';

const faqItems = [
  {
    id: "item-1",
    question: "Who can practice?",
    answer: "Classical Hatha Yoga is designed for everyone. Regardless of age, physical condition, or lifestyle, these practices can be adapted to suit your unique needs and capacities.",
    icon: Users
  },
  {
    id: "item-2",
    question: "Is prior experience required?",
    answer: "No prior experience is necessary. Our introductory programs are specifically crafted for beginners to build a solid foundation from the ground up, ensuring safe and effective practice.",
    icon: CheckCircle
  },
  {
    id: "item-3",
    question: "How soon can I feel the benefits?",
    answer: "Many practitioners report a sense of lightness and clarity after the very first session. Consistent practice over 2–3 weeks usually yields noticeable improvements in physical flexibility and mental calmness.",
    icon: Sun
  },
  {
    id: "item-4",
    question: "Is it suitable for working professionals?",
    answer: "Absolutely. The practices are particularly beneficial for those with demanding careers, as they help manage stress, improve posture affected by desk work, and increase sustained energy levels throughout the day.",
    icon: Briefcase
  }
];

export default function FAQBlock() {
  return (
    <section className="bg-surface-container-low py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-24">
          <div className="lg:w-1/3">
            <div className="sticky top-32 reveal">
              <h2 className="font-headline text-4xl md:text-6xl text-primary mb-6 leading-tight italic">
                Frequently <br className="hidden lg:block" /> Asked <br className="hidden lg:block" /> Enquiries
              </h2>
              <p className="text-on-surface-variant font-serif text-lg md:text-xl italic max-w-xs">
                Finding clarity before you begin your transformation.
              </p>
              <div className="mt-10 pt-10 border-t border-outline-variant/10">
                <p className="text-sm text-primary/40 uppercase tracking-widest font-bold mb-4">Need more help?</p>
                <a href="#home" className="text-primary font-headline text-xl italic hover:underline underline-offset-4 decoration-primary/30 leading-relaxed block">
                  Connect with our <br/> guidance team
                </a>
              </div>
            </div>
          </div>
          <div className="lg:w-2/3">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem 
                  key={item.id} 
                  value={item.id}
                  className={`bg-surface p-2 md:p-4 rounded-2xl border-none shadow-sm reveal delay-${(index + 1) * 100}`}
                >
                  <AccordionTrigger className="px-4 hover:no-underline">
                    <div className="flex items-center gap-6">
                      <div className="flex shrink-0 size-10 md:size-12 bg-primary/5 rounded-full items-center justify-center text-primary/60">
                        <item.icon className="size-5 md:size-6" strokeWidth={1.5} />
                      </div>
                      <span>{item.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 md:px-6">
                    <div className="pl-16 md:pl-18">
                      <p>{item.answer}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
