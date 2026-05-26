"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Filter, X } from "lucide-react";

export default function CollegeFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Local state for filters to allow batch applying
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "",
    location: searchParams.get("location") || "",
    sortBy: searchParams.get("sortBy") || "rating",
  });

  // Sync state if URL changes externally
  useEffect(() => {
    setFilters({
      category: searchParams.get("category") || "",
      location: searchParams.get("location") || "",
      sortBy: searchParams.get("sortBy") || "rating",
    });
  }, [searchParams]);

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (filters.category) params.set("category", filters.category);
    else params.delete("category");

    if (filters.location) params.set("location", filters.location);
    else params.delete("location");
    
    if (filters.sortBy) params.set("sortBy", filters.sortBy);
    else params.delete("sortBy");

    // Reset to page 1 on filter change
    params.set("page", "1");
    
    router.push(`/colleges?${params.toString()}`);
    setIsMobileOpen(false);
  };

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("category");
    params.delete("location");
    params.delete("sortBy");
    params.set("page", "1");
    
    setFilters({ category: "", location: "", sortBy: "rating" });
    router.push(`/colleges?${params.toString()}`);
    setIsMobileOpen(false);
  };

  const categories = ["Engineering", "Management", "Medical", "Arts", "Science", "Commerce"];
  const locations = ["Mumbai", "New Delhi", "Chennai", "Kolkata", "Pune", "Bengaluru", "Hyderabad"];

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3 uppercase tracking-wider">Sort By</h3>
        <select
          value={filters.sortBy}
          onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
          className="w-full bg-white border border-slate-200 text-slate-700 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 text-sm"
        >
          <option value="rating">Highest Rated</option>
          <option value="establishedYear">Oldest First</option>
          <option value="name">Name (A-Z)</option>
        </select>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3 uppercase tracking-wider">Category</h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center">
              <input
                type="radio"
                name="category"
                value={cat}
                checked={filters.category === cat}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-slate-700">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-3 uppercase tracking-wider">Top Locations</h3>
        <select
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="w-full bg-white border border-slate-200 text-slate-700 rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 text-sm"
        >
          <option value="">Any Location</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
      </div>

      <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
        <button
          onClick={applyFilters}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
        >
          Apply Filters
        </button>
        <button
          onClick={clearFilters}
          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
        >
          Clear All
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        className="md:hidden flex items-center justify-center w-full py-3 bg-white border border-slate-200 rounded-xl mb-4 font-medium text-slate-700"
        onClick={() => setIsMobileOpen(true)}
      >
        <Filter className="w-4 h-4 mr-2" /> Filters
      </button>

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 flex-shrink-0">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sticky top-24">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
            <Filter className="w-5 h-5 text-blue-600" />
            <h2 className="font-bold text-lg text-slate-900">Filters</h2>
          </div>
          <FilterContent />
        </div>
      </div>

      {/* Mobile Modal */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center md:hidden bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-t-2xl sm:rounded-2xl p-6 h-[80vh] sm:h-auto overflow-y-auto">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
              <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                <Filter className="w-5 h-5 text-blue-600" /> Filters
              </h2>
              <button onClick={() => setIsMobileOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <FilterContent />
          </div>
        </div>
      )}
    </>
  );
}
