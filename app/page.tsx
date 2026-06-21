import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { ChatSimulator } from "@/components/ChatSimulator";
import { Features } from "@/components/Features";
import { FlowDiagram } from "@/components/FlowDiagram";
import { IndustryTabs } from "@/components/IndustryTabs";
import { Steps } from "@/components/Steps";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50/50 font-sans text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <ChatSimulator />
        <Features />
        <FlowDiagram />
        <IndustryTabs />
        <Steps />
        <FaqAccordion />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
