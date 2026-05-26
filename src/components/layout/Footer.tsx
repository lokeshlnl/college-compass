import React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Compass className="w-6 h-6 text-blue-600" />
            <span className="font-bold text-xl tracking-tight text-slate-900">
              CollegeCompass
            </span>
          </div>
          <div className="flex space-x-6 text-sm text-slate-500">
            <Link href="/colleges" className="hover:text-blue-600 transition-colors">Explore</Link>
            <Link href="/compare" className="hover:text-blue-600 transition-colors">Compare</Link>
            <Link href="/login" className="hover:text-blue-600 transition-colors">Sign In</Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-100 text-center text-sm text-slate-400">
          &copy; {new Date().getFullYear()} CollegeCompass. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
