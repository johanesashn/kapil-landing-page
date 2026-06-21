"use client";

import React, { useState, useEffect } from "react";

interface FlowStep {
  label: string;
  icon: React.ReactNode;
}

const FLOW_STEPS: FlowStep[] = [
  {
    label: "WhatsApp & Web Chat",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    )
  },
  {
    label: "KAPIL AI",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  },
  {
    label: "Human Agent",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    label: "Happy Customer",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  }
];

export const FlowDiagram: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FLOW_STEPS.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-blue-50/30">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Simple, Seamless Flow
          </h2>
          <div className="mt-4 h-1.5 w-16 mx-auto rounded-full bg-blue-600/20" />
        </div>

        {/* Visual Flow diagram container */}
        <div className="mt-16 rounded-3xl bg-blue-50/70 border border-blue-100 p-8 shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 w-full px-4">
            
            {FLOW_STEPS.map((step, idx) => {
              const isActive = activeIndex === idx;
              
              return (
                <React.Fragment key={idx}>
                  
                  {/* Step Card */}
                  <div className="flex flex-col items-center text-center transition-all duration-500 w-32 shrink-0">
                    <div
                      className={`relative flex h-16 w-16 items-center justify-center rounded-full transition-all duration-500 shadow-sm ${
                        isActive
                          ? "bg-blue-600 text-white scale-110 shadow-md shadow-blue-500/20"
                          : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      {step.icon}
                      
                      {/* Active indicator dot */}
                      {isActive && (
                        <span className="absolute bottom-0 right-0 flex h-4 w-4 rounded-full border-2 border-white bg-blue-500">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        </span>
                      )}
                    </div>
                    <h4
                      className={`mt-4 text-xs md:text-sm transition-all duration-500 ${
                        isActive ? "font-bold text-blue-700" : "font-semibold text-slate-700"
                      }`}
                    >
                      {step.label}
                    </h4>
                  </div>

                  {/* Connector Line (Horizontal on Desktop, Vertical on Mobile) */}
                  {idx < FLOW_STEPS.length - 1 && (
                    <div className="flex-1 flex justify-center items-center w-full md:w-auto">
                      {/* Desktop Line */}
                      <div
                        className={`hidden md:block h-0.5 w-full border-t-2 border-dashed transition-colors duration-500 ${
                          activeIndex > idx
                            ? "border-blue-500"
                            : "border-slate-300"
                        }`}
                      />
                      {/* Mobile Line */}
                      <div
                        className={`block md:hidden w-0.5 h-8 border-l-2 border-dashed transition-colors duration-500 ${
                          activeIndex > idx
                            ? "border-blue-500"
                            : "border-slate-300"
                        }`}
                      />
                    </div>
                  )}

                </React.Fragment>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
};
