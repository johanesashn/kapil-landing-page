"use client";

import React, { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How does the AI handle complex questions?",
    answer: "KAPIL is trained on your specific business knowledge base (FAQs, website links, and uploaded files). If a customer asks a highly custom or complex question that isn't covered in your knowledge base, KAPIL is smart enough to gracefully collect their contact details and hand the conversation off to a human agent, notifying your team immediately."
  },
  {
    question: "Can I integrate with my current WhatsApp?",
    answer: "Yes, absolutely! KAPIL supports seamless integrations with WhatsApp Business API, allowing you to automate customer chats on your existing number. The transition between AI responses and human agent handoff happens inside the same chat window for the user."
  },
  {
    question: "Is my customer data secure?",
    answer: "Security is our top priority. KAPIL is built with enterprise-grade security protocols and is SOC 2 Type II compliant. All customer data, chat logs, and business files are encrypted both in transit and at rest, and we never share your data or use it to train public AI models."
  },
  {
    question: "Do I need coding skills to get set up?",
    answer: "No coding skills are required. You can get set up in under 5 minutes. Simply copy-paste your website URL or upload a document containing your business information, and our AI will automatically parse it and build your custom knowledge base. You can test it immediately in our playground."
  }
];

export const FaqAccordion: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-white py-20 md:py-28 border-t border-slate-100">
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/30 transition-colors duration-200"
              >
                {/* Header Button */}
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-slate-800 hover:text-slate-900 cursor-pointer"
                >
                  <span>{item.question}</span>
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full bg-slate-100/80 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-blue-50 text-blue-600' : ''}`}>
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {/* Content Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px] border-t border-slate-100/60 bg-white" : "max-h-0"
                  }`}
                >
                  <div className="px-6 py-5 text-sm leading-relaxed text-slate-500">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
