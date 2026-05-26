import React from "react";
import Link from "next/link";
import { MapPin, Star, IndianRupee, GraduationCap, Building2 } from "lucide-react";
import { College, Course, Placement } from "@/types/college";

interface CollegeCardProps {
  college: College;
}

export default function CollegeCard({ college }: CollegeCardProps) {
  // Find minimum fee from courses if available
  const courses = college.courses || [];
  const minFee = courses.length > 0 ? Math.min(...courses.map((c: Course) => c.feesPerYear)) : null;

  // Find max placement if available
  const placements = college.placements || [];
  const maxPlacement = placements.length > 0 ? Math.max(...placements.map((p: Placement) => p.highestPackageLpa)) : null;

  return (
    <Link href={`/colleges/${college.slug}`} className="block h-full">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden h-full flex flex-col card-hover">
        {/* Header / Image Area */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700 relative p-4 flex flex-col justify-end">
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="text-sm font-bold text-gray-800">{college.rating.toFixed(1)}</span>
          </div>
          {college.logoUrl && (
            <div className="w-16 h-16 bg-white rounded-xl shadow-md flex items-center justify-center p-2 mb-[-2rem] z-10 border border-gray-100 relative">
              <img src={college.logoUrl} alt={`${college.name} logo`} className="max-w-full max-h-full object-contain" />
            </div>
          )}
        </div>
        
        {/* Content Area */}
        <div className="p-5 pt-10 flex flex-col flex-1">
          <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">{college.name}</h3>
          
          <div className="flex items-center text-gray-500 text-sm mb-4">
            <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
            <span className="truncate">{college.location}, {college.state}</span>
          </div>

          <div className="mt-auto space-y-3">
            {minFee !== null && (
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-600">
                  <GraduationCap className="w-4 h-4 mr-2 text-blue-500" />
                  <span>Fees from</span>
                </div>
                <span className="font-semibold text-gray-900">
                  ₹{(minFee / 100000).toFixed(1)}L <span className="text-gray-400 font-normal">/yr</span>
                </span>
              </div>
            )}
            
            {maxPlacement !== null && (
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center text-gray-600">
                  <Building2 className="w-4 h-4 mr-2 text-green-500" />
                  <span>Top Placement</span>
                </div>
                <span className="font-semibold text-green-600">
                  {maxPlacement.toFixed(1)} LPA
                </span>
              </div>
            )}
          </div>
          
          <div className="mt-5 pt-4 border-t border-gray-50 flex items-center justify-between">
            <span className="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg">
              {college.category}
            </span>
            <span className="text-sm font-medium text-blue-600 flex items-center">
              View Details <span className="ml-1">→</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
