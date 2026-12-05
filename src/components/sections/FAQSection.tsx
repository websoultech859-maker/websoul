import { useState } from 'react';
import { Reveal } from '../../motion';
import { FAQS } from '../../data/site';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // FAQPage structured data is emitted by pageMeta('home').

  return (
    <section className="py-14 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#0B192C] dark:text-blue-400 font-semibold block mb-2">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Frequently Asked Questions About Our Digital Solutions
          </h2>
          <p className="text-xs sm:text-base text-[#475569] dark:text-slate-400 mt-2">
            Everything you need to know about our services, technology, and process.
          </p>
        </div>
      </Reveal>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => (
          <Reveal key={idx} delay={idx * 50}>
            <div className={`border rounded-xl bg-white dark:bg-slate-800 overflow-hidden shadow-xs transition-[border-color,box-shadow] duration-300 ${openIndex === idx ? 'border-[#0B192C]/30 dark:border-blue-500/40 shadow-md' : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'}`}>
              <button
                type="button"
                id={`faq-q-${idx}`}
                aria-controls={`faq-a-${idx}`}
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-5 sm:p-6 text-left flex justify-between items-center gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                aria-expanded={openIndex === idx}
              >
                <h3 className="text-sm sm:text-base font-bold text-[#0B192C] dark:text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {faq.question}
                </h3>
                {/* Plus that rotates into a cross */}
                <span
                  aria-hidden="true"
                  className={`text-lg font-mono-tech font-bold text-[#0B192C] dark:text-blue-400 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${openIndex === idx ? 'rotate-45' : ''}`}
                >
                  +
                </span>
              </button>

              {/* Answers stay in the DOM (crawlers and AI engines read every one); the panel
                  animates its height via grid rows, which needs no measuring. */}
              <div
                id={`faq-a-${idx}`}
                role="region"
                aria-labelledby={`faq-q-${idx}`}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${openIndex === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden" inert={openIndex !== idx}>
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
