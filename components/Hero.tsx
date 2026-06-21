import React from "react";

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden px-6 pt-20 pb-24 text-center md:px-8 md:pt-32 md:pb-36 lg:pt-40">
      {/* Subtle Background Glows */}
      <div className="absolute top-[-10%] left-[20%] -z-10 h-[400px] w-[600px] rounded-full bg-blue-100/40 blur-[120px]" />
      <div className="absolute bottom-[10%] right-[10%] -z-10 h-[300px] w-[500px] rounded-full bg-indigo-100/30 blur-[100px]" />

      <div className="mx-auto max-w-4xl animate-fade-in-up">
        
        {/* Top Pill Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/60 bg-blue-50/70 px-4 py-1.5 text-xs font-semibold text-blue-700 backdrop-blur-sm">
          <svg className="h-3.5 w-3.5 animate-pulse text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          AI-Powered Inquiry Management
        </div>

        {/* Main Headline */}
        <h1 className="mt-8 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-[4rem] lg:leading-[1.1]">
          Every Customer Inquiry<br />
          <span className="text-slate-900">Matters.</span>
        </h1>

        {/* Subheading */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">
          Missed messages are missed sales. KAPIL answers every point-to-read lead—captured, engaged, and converted—while you focus on growing your business.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row sm:items-center">
          <a
            href="#trial"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-7 text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-500/25 active:scale-[0.98]"
          >
            Start Free Trial
          </a>
          <a
            href="#trial"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-7 text-base font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98]"
          >
            Book a Demo
          </a>
        </div>

      </div>
    </section>
  );
};
