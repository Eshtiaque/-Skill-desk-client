'use client';

import { useState } from 'react';

const FAQS = [
  {
    question: 'How does booking a live workshop work?',
    answer:
      'Browse the workshop catalog, choose a session with available seats, and follow the booking flow. Your booking details are available from your dashboard.',
  },
  {
    question: 'How are online payments secured?',
    answer:
      'Checkout is handled through Stripe in sandbox mode. The server verifies the payment result before updating the booking and available seat count.',
  },
  {
    question: 'Can beginners join, or do I need prior experience?',
    answer:
      'Many workshops are suitable for beginners, while others expect some background. Check each workshop description for its recommended experience level.',
  },
  {
    question: 'What happens after I book and pay?',
    answer:
      'Your booking appears in the dashboard so you can follow its status as it moves through the booking lifecycle, including paid, approved, completed, or cancelled.',
  },
  {
    question: 'Can I become an instructor and host workshops?',
    answer:
      'Yes. Once your account has the instructor role, you can create and manage your own workshops from the instructor dashboard.',
  },
  {
    question: 'Can I cancel, and how is double booking prevented?',
    answer:
      'Cancellation options depend on the booking status and available dashboard actions. Seat availability is checked by the server during booking, and payment verification protects the booking flow.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="space-y-6" aria-labelledby="faq-heading">
      <div className="text-center">
        <h2
          id="faq-heading"
          className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent"
        >
          Frequently Asked Questions
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          A few helpful details before you book your next workshop.
        </p>
      </div>

      <div className="mx-auto max-w-3xl space-y-3">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          const answerId = `faq-answer-${index}`;

          return (
            <article
              key={faq.question}
              className={`overflow-hidden rounded-xl border bg-slate-900/80 transition-colors duration-200 ${
                isOpen
                  ? 'border-fuchsia-500/50 shadow-lg shadow-purple-500/5'
                  : 'border-slate-800 hover:border-purple-500/40'
              }`}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-100 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-purple-500 sm:text-base"
                >
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-colors ${
                      isOpen
                        ? 'border-fuchsia-400/40 bg-purple-500/15 text-fuchsia-300'
                        : 'border-slate-700 text-slate-400'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
              </h3>
              <div
                id={answerId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
                aria-hidden={!isOpen}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-6 text-slate-400">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
