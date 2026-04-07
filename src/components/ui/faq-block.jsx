"use client";

import React from 'react';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from './accordion';

// Simple placeholder icons since lucide-react@1.7.0 might be missing exports
const UsersIcon = () => <span className="material-symbols-outlined">groups</span>;
const CheckCircleIcon = () => <span className="material-symbols-outlined">verified</span>;
const SunIcon = () => <span className="material-symbols-outlined">light_mode</span>;
const BriefcaseIcon = () => <span className="material-symbols-outlined">work</span>;

const faqItems = [
  {
    question: "Do I need previous yoga experience?",
    answer: "No, our classes are designed for all levels. Whether you're a complete beginner or an experienced practitioner, our instructors will guide you through the practices at a pace that's right for you.",
    icon: <UsersIcon />
  },
  {
    question: "What should I bring to class?",
    answer: "Comfortable, breathable clothing is recommended. We provide all necessary props and equipment. You may bring your own yoga mat if you prefer.",
    icon: <CheckCircleIcon />
  },
  {
    question: "How often should I practice?",
    answer: "For best results, we recommend practicing at least 2-3 times per week. However, even once a week can provide significant benefits to your physical and mental well-being.",
    icon: <SunIcon />
  },
  {
    question: "Can I join online sessions?",
    answer: "Yes, we offer both in-person and live online sessions. Our online classes provide the same high-quality instruction and personal attention as our in-person sessions.",
    icon: <BriefcaseIcon />
  }
];

export const FAQBlock = () => {
  return (
    <section className="py-20 md:py-32 px-6 md:px-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">
          {/* Left Side: Header */}
          <div className="md:col-span-4 lg:sticky lg:top-32 h-fit">
            <h2 className="font-headline text-4xl md:text-6xl text-[#1b2e11] italic leading-tight mb-6 reveal">
              Common <br /> <span className="swash-italic">Enquiries</span>
            </h2>
            <p className="font-serif text-lg text-[#1b2e11]/60 italic leading-relaxed reveal delay-100">
              Find answers to the most frequently asked questions about our practices, registration, and sessions.
            </p>
          </div>

          {/* Right Side: Accordion */}
          <div className="md:col-span-8 reveal delay-200">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqItems.map((item, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-[#ECEEE5] border border-[#1b2e11]/10 rounded-2xl overflow-hidden px-6 py-2 transition-all duration-300 hover:border-[#1b2e11]/30 hover:shadow-lg hover:shadow-[#1b2e11]/5"
                >
                  <AccordionTrigger className="hover:no-underline group">
                    <div className="flex items-center gap-4 text-left">
                      <div className="p-2 rounded-full bg-[#1b2e11]/5 text-[#1b2e11] group-hover:bg-[#1b2e11] group-hover:text-white transition-colors duration-300">
                         {item.icon}
                      </div>
                      <span className="font-headline text-xl md:text-2xl text-[#1b2e11] italic">
                        {item.question}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="font-serif text-lg text-[#1b2e11]/70 leading-relaxed pb-6 pt-2 pl-14">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQBlock;
