"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Industry {
  id: string;
  label: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  bullets: string[];
}

const INDUSTRIES: Industry[] = [
  {
    id: "gyms",
    label: "Gyms",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    title: "Engage fitness members instantly.",
    description: "Gym seekers make decisions quickly. When they inquire about class schedules, membership pricing, or personal training slots, KAPIL answers in seconds, converting interest into class bookings before they check out another gym.",
    bullets: [
      "24/7 Membership & Pricing Inquiries",
      "Instant Class Booking & Tour Links",
      "Seamless Personal Trainer Matchmaking"
    ]
  },
  {
    id: "clinics",
    label: "Clinics",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Patient care starts with responsiveness.",
    description: "Patients seeking appointments or asking about services expect instant replies. KAPIL helps answer common queries about hours and treatments while ensuring smooth, secure routing for complex consultations.",
    bullets: [
      "Secure Patient Inbound Coordination",
      "Real-Time Appointment Scheduling Links",
      "Automatic Clinic & Treatment FAQ Answers"
    ]
  },
  {
    id: "education",
    label: "Education",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
      </svg>
    ),
    title: "Nurture student enrollments automatically.",
    description: "Prospective students or parents exploring programs have dozens of questions about curriculums, pricing, and deadlines. KAPIL handles the initial inquiries, collects student info, and sets up tours.",
    bullets: [
      "24/7 Admissions & Program Q&A",
      "Virtual Tour Signups & Calendar Invites",
      "Pre-qualified Lead Capture for Admissions Counselors"
    ]
  },
  {
    id: "properties",
    label: "Properties",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: "Capture property leads on the spot.",
    description: "Real estate moves fast. When a prospective buyer or renter inquires about a listing at midnight, KAPIL shares listing details, gathers budget parameters, and books viewing slots automatically.",
    bullets: [
      "Instant Property Listing Details Delivery",
      "Pre-Qualification of Budget & Location Preferences",
      "Showing/Viewing Schedule Booking Integration"
    ]
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
    title: "Reduce cart abandonment in real-time.",
    description: "Shoppers have immediate questions about sizes, shipping, or return policies. KAPIL answers their queries right on the product page or via WhatsApp, turning hesitation into immediate checkouts.",
    bullets: [
      "Instant Order Status & Shipping FAQ Details",
      "Product Recommendation & Sizing Assistance",
      "Discount Code Distribution & Promo Engagement"
    ]
  },
  {
    id: "services",
    label: "Services",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Book service jobs while you are in the field.",
    description: "Whether you run an agency, consulting firm, or local trade services, you can't always answer the phone. KAPIL answers incoming leads, scopes the project size, and books discovery calls.",
    bullets: [
      "Service Pricing Estimations & Inbound Intake",
      "Automated Discovery Call Scheduling Options",
      "Lead Intake Form Syncing to your CRM System"
    ]
  }
];

export const IndustryTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState("gyms");
  const activeIndustry = INDUSTRIES.find((ind) => ind.id === activeTab) || INDUSTRIES[0];

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        {/* Header with layout match */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Built For Growing Businesses
            </h2>
            <p className="mt-3 text-base text-slate-600">
              KAPIL adapts to your specific industry workflows.
            </p>
          </div>
          <a
            href="#trial"
            className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-blue-700 md:mt-0"
          >
            <span>View all industries</span>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Industry Selector Tabs Bar */}
        <div className="mt-10 overflow-x-auto pb-2 scrollbar-none">
          <div className="flex gap-2 min-w-max border-b border-slate-100 pb-px">
            {INDUSTRIES.map((industry) => {
              const isActive = activeTab === industry.id;
              return (
                <button
                  key={industry.id}
                  onClick={() => setActiveTab(industry.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-blue-50 text-blue-700 shadow-sm border border-blue-100/60"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800 border border-transparent"
                  }`}
                >
                  {industry.icon}
                  {industry.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Content Panel Grid */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          
          {/* Left Column: Image Asset */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 aspect-[4/3] shadow-sm">
            <Image
              src="/business-professional.png"
              alt="Business professional working on laptop"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Right Column: Tab Information */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {activeIndustry.title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {activeIndustry.description}
            </p>

            {/* Bullets */}
            <ul className="mt-6 space-y-3.5">
              {activeIndustry.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>
    </section>
  );
};
