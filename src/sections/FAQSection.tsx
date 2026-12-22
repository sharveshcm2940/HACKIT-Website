
import React, { useState } from 'react';
import { CinemaReveal } from '../components/CinemaReveal';

const faqs = [
  {
    question: 'Who can participate in HACKIT 5.0?',
    answer:
      'HACKIT 5.0 welcomes aspiring innovators, developers and problem-solvers who are eager to collaborate, learn and build creative solutions.',
  },
  {
    question: 'How can I register?',
    answer:
      'Participants can register through the official registration link provided on the HACKIT 5.0 website. Follow the registration instructions to complete your application.',
  },
  {
    question: 'Is prior hackathon experience required?',
    answer:
      'No! Participants with a willingness to learn, experiment and work on innovative ideas are encouraged to take part.',
  },
  {
    question: 'What should participants bring?',
    answer:
      'Participants should bring their laptops, chargers and any other personal equipment required for development.',
  },
  {
    question: 'How are projects evaluated?',
    answer:
      'Projects are evaluated based on innovation, technical implementation, feasibility and real-world impact.',
  },
  {
    question: 'Can we choose our own problem statement?',
    answer:
      "Participants can explore the available problem statements and select a challenge based on their interests and strengths, subject to the event's selection process.",
  },
  {
    question: 'Will participants receive certificates?',
    answer:
      'Information regarding certificates and recognition will be communicated through the official event announcements.',
  },
  {
    question: 'What if I have questions during registration?',
    answer:
      'For registration-related queries or assistance, participants can reach out to the event organisers through the official communication channels.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#100D0B] text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        <CinemaReveal variant="pop">
          <div className="mb-12 text-center">
            <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#E5A93C] mb-3">
              THE FINAL CUT · YOUR QUESTIONS ANSWERED
            </p>

            <h2 className="mahaan-heading text-4xl sm:text-6xl">
              FREQUENTLY ASKED QUESTIONS
            </h2>

            <p className="font-editorial-serif text-base sm:text-lg text-[#F2ECE1]/65 mt-5 max-w-2xl mx-auto">
              Everything you need to know before stepping into HACKIT 5.0.
            </p>
          </div>
        </CinemaReveal>

        <div className="border-t border-[#E5A93C]/40">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <CinemaReveal key={faq.question} variant="fade">
                <div className="border-b border-[#F2ECE1]/20">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="w-full flex items-center gap-4 sm:gap-6 py-6 text-left group"
                  >
                    <span className="font-typewriter text-sm text-[#E5A93C] shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="font-cinema-serif text-base sm:text-xl font-bold flex-1 group-hover:text-[#E5A93C] transition-colors">
                      {faq.question}
                    </span>

                    <span className="text-[#E5A93C] text-2xl shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pl-10 sm:pl-14 pr-6 pb-6">
                      <p className="font-editorial-serif text-sm sm:text-base text-[#F2ECE1]/75 leading-relaxed max-w-3xl">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              </CinemaReveal>
            );
          })}
        </div>

        <CinemaReveal variant="fade">
          <p className="font-typewriter text-[10px] sm:text-xs tracking-[0.2em] text-[#E5A93C]/70 text-center mt-10 uppercase">
            STILL HAVE QUESTIONS? CONTACT THE EVENT ORGANISERS.
          </p>
        </CinemaReveal>

      </div>
    </section>
  );
};
