import React from "react";

interface Step {
  num: number;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    num: 1,
    title: "Upload Knowledge",
    description: "Upload your FAQs, website links, or internal docs. KAPIL learns your specific business setup instantly."
  },
  {
    num: 2,
    title: "Connect Channels",
    description: "Integrate with your WhatsApp account, website widget, or social channels with a single secure click."
  },
  {
    num: 3,
    title: "Start Converting",
    description: "Watch as incoming inquiries instantly turn into qualified customer leads and confirmed appointments."
  }
];

export const Steps: React.FC = () => {
  return (
    <section className="bg-slate-50/50 py-20 md:py-28 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Go Live in Minutes
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Zero coding. Zero complex setups.
          </p>
        </div>

        {/* 3 Steps Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.num} className="flex flex-col items-center text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-md shadow-blue-500/20">
                {step.num}
              </div>
              <h3 className="mt-6 text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
