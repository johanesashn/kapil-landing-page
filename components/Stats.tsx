import React from "react";

export const Stats: React.FC = () => {
  return (
    <section className="border-t border-b border-slate-100 bg-white/60 py-16 text-center backdrop-blur-sm">
      <div className="mx-auto max-w-3xl px-6 md:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          &ldquo;Nobody replies...&rdquo;
        </h2>
        <p className="mt-4 text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
          That's what customers say when you take 2 hours to respond. In today's economy, speed isn't a luxury—it's survival. If you don't reply within 5 minutes, your competitor will.
        </p>
        <p className="mt-4 text-xs font-medium tracking-wide text-slate-400 uppercase">
          (For 90% of missed opportunities, sales opportunities could have been saved)
        </p>
      </div>
    </section>
  );
};
