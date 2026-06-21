"use client";

import React, { useState, useEffect, useRef } from "react";

export const ChatSimulator: React.FC = () => {
  // Interactive Chat Simulation States
  const [chatStep, setChatStep] = useState(0); // 0: init, 1: typing user message, 2: user message sent, 3: AI typing, 4: AI response sent, 5: Badge popped
  const [userText, setUserText] = useState("");
  const targetUserText = "Hi, do you have any appointments left for the morning shift-wednesday?";
  const [showAiResponse, setShowAiResponse] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [showBadge, setShowBadge] = useState(false);

  // Chat Trigger on Scroll
  const chatSectionRef = useRef<HTMLDivElement>(null);
  const hasTriggeredChat = useRef(false);

  const startChatSimulation = () => {
    setChatStep(0);
    setUserText("");
    setShowAiResponse(false);
    setIsAiTyping(false);
    setShowBadge(false);

    // Type user message letter by letter
    let currentIdx = 0;
    const typingInterval = setInterval(() => {
      if (currentIdx < targetUserText.length) {
        setUserText((prev) => prev + targetUserText.charAt(currentIdx));
        currentIdx++;
      } else {
        clearInterval(typingInterval);
        // User message sent
        setChatStep(2);
        
        // Wait 800ms, then AI starts typing
        setTimeout(() => {
          setIsAiTyping(true);
          setChatStep(3);

          // AI types for 1.8s, then shows response
          setTimeout(() => {
            setIsAiTyping(false);
            setShowAiResponse(true);
            setChatStep(4);

            // Pop lead badge 600ms later
            setTimeout(() => {
              setShowBadge(true);
              setChatStep(5);
            }, 600);
          }, 1800);
        }, 800);
      }
    }, 25);
  };

  useEffect(() => {
    startChatSimulation();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggeredChat.current) {
            hasTriggeredChat.current = true;
            startChatSimulation();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (chatSectionRef.current) {
      observer.observe(chatSectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={chatSectionRef} className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        
        {/* Chat Simulator Graphic Column */}
        <div className="relative flex flex-col items-center">
          
          {/* "New Lead Captured!" Floating Badge */}
          <div className={`absolute top-0 right-4 z-20 flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-2 text-xs font-bold text-emerald-700 shadow-lg shadow-emerald-500/10 transition-all duration-500 md:right-10 ${showBadge ? 'opacity-100 scale-100 translate-y-[-12px]' : 'opacity-0 scale-95 translate-y-0'}`}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            New Lead Captured!
          </div>

          {/* Chat Container */}
          <div className="w-full max-w-[420px] rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-100">
            
            {/* Chat Header */}
            <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">Conversation Thread</h4>
                  <p className="text-[10px] text-slate-400">KAPIL AI Agent</p>
                </div>
              </div>
              
              {/* Status Indicator */}
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                <span className="text-[10px] font-medium text-blue-500">Live</span>
              </div>
            </div>

            {/* Chat Bubbles Container */}
            <div className="space-y-4 min-h-[200px] py-2">
              
              {/* User Bubble */}
              {userText.length > 0 && (
                <div className="flex flex-col items-end gap-1.5">
                  <div className="rounded-2xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white max-w-[85%] rounded-tr-sm shadow-sm leading-snug">
                    {userText}
                  </div>
                  <span className="text-[9px] text-slate-400 mr-1">You</span>
                </div>
              )}

              {/* AI Typing Indicator */}
              {isAiTyping && (
                <div className="flex flex-col items-start gap-1.5">
                  <div className="flex items-center rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-500 rounded-tl-sm">
                    <div className="dot-typing">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              )}

              {/* AI Response Bubble */}
              {showAiResponse && (
                <div className="flex flex-col items-start gap-1.5 animate-fade-in-up">
                  <div className="rounded-2xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-800 max-w-[85%] rounded-tl-sm leading-snug border border-slate-150">
                    Yes! We have a slot at <strong className="text-blue-700">9:00 AM on Wednesday</strong>. Would you like me to book it for you? Click here: <span className="text-blue-600 underline cursor-pointer hover:text-blue-700">kapil.ai/book-wed</span>
                  </div>
                  <span className="text-[9px] text-slate-400 ml-1">KAPIL AI</span>
                </div>
              )}

            </div>

            {/* Simulation Control */}
            <div className="mt-4 border-t border-slate-100 pt-3 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">Auto-simulating chat</span>
              <button
                onClick={startChatSimulation}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H18" />
                </svg>
                Replay Simulation
              </button>
            </div>

          </div>

        </div>

        {/* "Imagine This" Text Column */}
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Imagine This.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            It's 11 PM. Your office is closed. A potential client lands on your site with an urgent question.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            While you sleep, KAPIL handles the introduction, answers the pricing questions, and routes the high-value lead already to your phone for the morning. No missed chance. No lost call.
          </p>
        </div>

      </div>
    </section>
  );
};
