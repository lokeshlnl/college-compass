import React from "react";
import Link from "next/link";
import { collegeService } from "@/services/college.service";
import { College } from "@/types/college";
import SearchBar from "@/components/colleges/SearchBar";
import CollegeGrid from "@/components/colleges/CollegeGrid";
import { ArrowRight, Trophy, Users, BookOpen } from "lucide-react";

export const revalidate = 3600; // Revalidate every hour

export default async function HomePage() {
  // Fetch top colleges based on rating
  const { colleges: topColleges } = await collegeService.getColleges({
    limit: 6,
    sortBy: "rating",
    sortOrder: "desc",
  });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden border-b border-gray-100">
        <div className="absolute inset-0 bg-blue-50/50"></div>
        <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-blue-100/50 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
              Find the perfect college <br/>
              <span className="text-blue-600">for your future</span>
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
              Discover, compare, and apply to the best colleges in India based on authentic reviews, placement records, and fee structures.
            </p>
            
            <div className="flex justify-center mb-12">
              <SearchBar className="shadow-lg shadow-blue-900/5" />
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-blue-500" />
                <span>50+ Top Institutions</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                <span>Verified Reviews</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-500" />
                <span>Detailed Course Data</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Colleges Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Colleges</h2>
              <p className="text-slate-600">Top-rated institutions across India</p>
            </div>
            <Link 
              href="/colleges" 
              className="hidden sm:flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors"
            >
              View all colleges <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          
          <CollegeGrid colleges={topColleges as College[]} />
          
          <div className="mt-10 sm:hidden flex justify-center">
            <Link 
              href="/colleges" 
              className="flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors"
            >
              View all colleges <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
