import React from "react";

export const Cta: React.FC = () => {
  return (
    <section id="trial" className="mx-auto max-w-7xl px-6 py-12 md:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-16 text-center text-white shadow-xl shadow-blue-500/10 md:px-12 md:py-20 lg:py-24">
        
        {/* Ambient Background Shimmer / Gradients inside card */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700" />
        <div className="absolute top-[-30%] left-[-10%] -z-10 h-[350px] w-[350px] rounded-full bg-blue-500/30 blur-[80px]" />
        <div className="absolute bottom-[-20%] right-[-10%] -z-10 h-[300px] w-[350px] rounded-full bg-indigo-500/20 blur-[80px]" />

        <div className="relative mx-auto max-w-3xl">
          
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl md:leading-[1.1]">
            Start Turning Conversations<br />
            Into Customers
          </h2>
          
          <p className="mx-auto mt-6 max-w-xl text-base text-blue-100/90 sm:text-lg">
            Join over 500 businesses that never miss an opportunity. Get started with your free 14-day trial today.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row sm:items-center">
            <a
              href="#trial"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-white px-7 text-base font-semibold text-blue-700 shadow-md transition-all hover:bg-blue-50 active:scale-[0.98]"
            >
              Start Free Trial
            </a>
            <a
              href="#trial"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-blue-400 bg-blue-500/20 px-7 text-base font-semibold text-white transition-all hover:bg-blue-500/40 active:scale-[0.98]"
            >
              Book a Demo
            </a>
          </div>

          <p className="mt-6 text-xs text-blue-200/80">
            No credit card required. Setup takes less than 5 minutes.
          </p>

        </div>
      </div>
    </section>
  );
};
