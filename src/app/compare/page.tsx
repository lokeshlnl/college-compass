"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2, X, AlertCircle } from "lucide-react";
import EmptyState from "@/components/common/EmptyState";
import { College, Course, Placement } from "@/types/college";

export default function ComparePage() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchColleges = async (slugs: string[]) => {
    if (slugs.length === 0) {
      setColleges([]);
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch(`/api/colleges/compare?slugs=${slugs.join(",")}`);
      const data = await res.json();
      if (data.success) {
        setColleges(data.data);
      }
    } catch (err) {
      console.error("Failed to fetch compare data", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const compareList = JSON.parse(localStorage.getItem("compareColleges") || "[]");
    fetchColleges(compareList);
  }, []);

  const handleRemove = (slug: string) => {
    const compareList = JSON.parse(localStorage.getItem("compareColleges") || "[]");
    const updated = compareList.filter((s: string) => s !== slug);
    localStorage.setItem("compareColleges", JSON.stringify(updated));
    setColleges(colleges.filter(c => c.slug !== slug));
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  if (colleges.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-8">Compare Colleges</h1>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
            <EmptyState 
              title="No Colleges Selected" 
              message="Add up to 3 colleges to compare their fees, placements, and ratings side-by-side."
            />
            <div className="mt-6 flex justify-center">
              <Link href="/colleges" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Browse Colleges
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Helpers to safely get lowest fee and highest placement
  const getMinFee = (college: College) => {
    const courses = college.courses || [];
    if (courses.length === 0) return "N/A";
    const min = Math.min(...courses.map((c: Course) => c.feesPerYear));
    return `₹${(min / 100000).toFixed(1)}L`;
  };

  const getMaxPlacement = (college: College) => {
    const placements = college.placements || [];
    if (placements.length === 0) return "N/A";
    const max = Math.max(...placements.map((p: Placement) => p.highestPackageLpa));
    return `${max.toFixed(1)} LPA`;
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">Compare Colleges</h1>
          {colleges.length < 3 && (
            <Link href="/colleges" className="text-sm font-medium text-blue-600 hover:underline">
              + Add another college
            </Link>
          )}
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
          <table className="w-full text-left min-w-[800px]">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-6 w-48 bg-slate-50/50 sticky left-0 border-r border-slate-100 z-10 font-semibold text-slate-500 uppercase tracking-wider text-sm">
                  Features
                </th>
                {colleges.map(college => (
                  <th key={college.id} className="p-6 min-w-[300px] align-top">
                    <div className="flex justify-between items-start mb-4">
                      <Link href={`/colleges/${college.slug}`} className="text-xl font-bold text-slate-900 hover:text-blue-600 transition">
                        {college.name}
                      </Link>
                      <button onClick={() => handleRemove(college.slug)} className="p-1 text-slate-400 hover:text-red-500 bg-slate-50 rounded-md">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    {college.logoUrl && (
                      <div className="w-20 h-20 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-2 mb-4">
                        <img src={college.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
                      </div>
                    )}
                    <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-1 rounded-md">
                      {college.category}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              <tr>
                <td className="p-6 bg-slate-50/50 sticky left-0 border-r border-slate-100 font-medium z-10">Location</td>
                {colleges.map(college => (
                  <td key={college.id} className="p-6">{college.location}, {college.state}</td>
                ))}
              </tr>
              <tr>
                <td className="p-6 bg-slate-50/50 sticky left-0 border-r border-slate-100 font-medium z-10">Established</td>
                {colleges.map(college => (
                  <td key={college.id} className="p-6">{college.establishedYear}</td>
                ))}
              </tr>
              <tr>
                <td className="p-6 bg-slate-50/50 sticky left-0 border-r border-slate-100 font-medium z-10">User Rating</td>
                {colleges.map(college => (
                  <td key={college.id} className="p-6 font-bold text-slate-900">
                    <span className="text-yellow-500 mr-1">★</span>{college.rating.toFixed(1)} / 5.0
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-6 bg-slate-50/50 sticky left-0 border-r border-slate-100 font-medium z-10">Starting Fees</td>
                {colleges.map(college => (
                  <td key={college.id} className="p-6 font-bold text-slate-900">{getMinFee(college)} / year</td>
                ))}
              </tr>
              <tr>
                <td className="p-6 bg-slate-50/50 sticky left-0 border-r border-slate-100 font-medium z-10">Highest Package</td>
                {colleges.map(college => (
                  <td key={college.id} className="p-6 font-bold text-green-600">{getMaxPlacement(college)}</td>
                ))}
              </tr>
              <tr>
                <td className="p-6 bg-slate-50/50 sticky left-0 border-r border-slate-100 font-medium z-10">Top Recruiters</td>
                {colleges.map(college => {
                  const placements = college.placements || [];
                  const latest = placements.length > 0 ? placements[0] : null;
                  return (
                    <td key={college.id} className="p-6">
                      {latest ? <div className="line-clamp-3">{latest.topRecruiters}</div> : "N/A"}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-6 bg-slate-50/50 sticky left-0 border-r border-slate-100 font-medium z-10"></td>
                {colleges.map(college => (
                  <td key={college.id} className="p-6">
                    <Link href={`/colleges/${college.slug}`} className="block text-center w-full bg-slate-900 text-white hover:bg-slate-800 py-2.5 rounded-xl transition font-medium">
                      View Full Details
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        
        {colleges.length === 3 && (
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 justify-center">
            <AlertCircle className="w-4 h-4" /> You have reached the maximum comparison limit of 3 colleges.
          </div>
        )}
      </div>
    </div>
  );
}
