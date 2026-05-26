import React from "react";
import { Metadata } from "next";
import { collegeService } from "@/services/college.service";
import { CollegeFilters as ICollegeFilters } from "@/repositories/college.repository";
import { College } from "@/types/college";
import CollegeGrid from "@/components/colleges/CollegeGrid";
import CollegeFilters from "@/components/colleges/CollegeFilters";
import Pagination from "@/components/colleges/Pagination";
import SearchBar from "@/components/colleges/SearchBar";

export const metadata: Metadata = {
  title: "Explore Colleges - CollegeCompass",
  description: "Browse and filter through top colleges in India.",
};

export default async function CollegesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // In Next.js 15, searchParams is a Promise and must be awaited.
  const resolvedParams = await searchParams;

  const filters: ICollegeFilters = {
    search: typeof resolvedParams.search === "string" ? resolvedParams.search : undefined,
    location: typeof resolvedParams.location === "string" ? resolvedParams.location : undefined,
    category: typeof resolvedParams.category === "string" ? resolvedParams.category : undefined,
    sortBy: (typeof resolvedParams.sortBy === "string" ? resolvedParams.sortBy : "rating") as "rating" | "establishedYear" | "name" | "fees",
    sortOrder: "desc",
    page: typeof resolvedParams.page === "string" ? parseInt(resolvedParams.page, 10) : 1,
    limit: 9, // 9 items per page (3x3 grid)
  };

  const { colleges, totalPages, page } = await collegeService.getColleges(filters);

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Area */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 mb-4">Explore Colleges</h1>
          <div className="max-w-3xl">
            <SearchBar initialValue={filters.search} />
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Filters Sidebar */}
          <CollegeFilters />

          {/* Main Content */}
          <div className="flex-1 w-full">
            <div className="mb-4 flex items-center justify-between text-sm text-slate-500">
              <p>Showing page {page} of {totalPages || 1}</p>
            </div>
            
            <CollegeGrid colleges={colleges as College[]} />
            
            <Pagination currentPage={page} totalPages={totalPages} />
          </div>
        </div>

      </div>
    </div>
  );
}
