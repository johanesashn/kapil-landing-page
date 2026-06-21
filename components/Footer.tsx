import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-100 bg-slate-50/50 py-12 text-slate-500">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-8">
        
        {/* Logo & Copyright */}
        <div className="flex flex-col gap-2">
          <a href="#" className="flex items-center gap-1 text-lg font-bold tracking-tight text-slate-800">
            KAPIL<span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
          </a>
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} KAPIL Inc. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold">
          <a href="#" className="hover:text-slate-800 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-slate-800 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-slate-800 transition-colors">Contact Us</a>
          <a href="#" className="hover:text-slate-800 transition-colors">Twitter</a>
          <a href="#" className="hover:text-slate-800 transition-colors">LinkedIn</a>
        </div>

      </div>
    </footer>
  );
};
