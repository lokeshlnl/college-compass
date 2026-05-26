import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { collegeService } from "@/services/college.service";
import { savedService } from "@/services/saved.service";
import { verifyToken } from "@/lib/jwt";
import { Placement } from "@/types/college";
import { MapPin, Star, GraduationCap, Building2, CheckCircle, Globe } from "lucide-react";
import SaveCollegeButton from "@/components/colleges/SaveCollegeButton";
import CompareButton from "@/components/colleges/CompareButton";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const college = await collegeService.getCollegeBySlug(resolvedParams.slug);
  
  if (!college) {
    return { title: "College Not Found" };
  }
  
  return {
    title: `${college.name} - CollegeCompass`,
    description: `Learn about ${college.name}, including fees, courses, placements, and student reviews.`,
  };
}

export default async function CollegeDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const college = await collegeService.getCollegeBySlug(resolvedParams.slug);
  
  if (!college) {
    notFound();
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("authToken")?.value;
  let user: ReturnType<typeof verifyToken> = null;
  let isSaved = false;

  if (token) {
    user = verifyToken(token);
    if (user) {
      isSaved = await savedService.checkIsSaved(user.userId, college.id);
    }
  }

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-900 text-white pb-12 pt-16 relative">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {college.logoUrl && (
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-2xl shadow-xl p-3 flex-shrink-0 flex items-center justify-center">
                <img src={college.logoUrl} alt={`${college.name} logo`} className="max-w-full max-h-full object-contain" />
              </div>
            )}
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-1 rounded-md backdrop-blur-sm">
                  {college.category}
                </span>
                <span className="flex items-center gap-1 text-yellow-300 font-medium text-sm">
                  <Star className="w-4 h-4 fill-current" /> {college.rating.toFixed(1)} / 5.0
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-3">{college.name}</h1>
              <div className="flex flex-wrap gap-4 text-blue-100 text-sm">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> {college.location}, {college.state}
                </div>
                <div className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4" /> Est. {college.establishedYear}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full md:w-auto mt-4 md:mt-0">
              <SaveCollegeButton 
                collegeId={college.id} 
                initialIsSaved={isSaved} 
                isLoggedIn={!!user} 
              />
              <CompareButton slug={college.slug} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content (Left) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Overview */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-600" /> About College
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {college.description}
              </p>
            </section>

            {/* Courses & Fees */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" /> Courses & Fees
              </h2>
              
              {college.courses && college.courses.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3 rounded-tl-lg">Course Name</th>
                        <th className="px-4 py-3">Duration</th>
                        <th className="px-4 py-3 rounded-tr-lg text-right">Fees (per year)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {college.courses.map((course, idx: number) => (
                        <tr key={course.id} className={idx !== college.courses.length - 1 ? "border-b border-slate-100" : ""}>
                          <td className="px-4 py-4 font-medium text-slate-900">{course.name}</td>
                          <td className="px-4 py-4">{course.durationYears} Years</td>
                          <td className="px-4 py-4 text-right font-semibold text-slate-900">
                            ₹{course.feesPerYear.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-slate-500">No course data available.</p>
              )}
            </section>
            
            {/* Placements */}
            <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" /> Placement Records
              </h2>
              
              {college.placements && college.placements.length > 0 ? (
                <div className="space-y-6">
                  {(college.placements as Placement[]).map((placement: Placement) => (
                    <div key={placement.id} className="bg-green-50/50 rounded-xl p-5 border border-green-100">
                      <div className="font-bold text-slate-900 mb-4">{placement.year} Batch Statistics</div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Highest Package</div>
                          <div className="font-bold text-green-700 text-lg">{placement.highestPackageLpa} LPA</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Average Package</div>
                          <div className="font-bold text-blue-700 text-lg">{placement.averagePackageLpa} LPA</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Placement Rate</div>
                          <div className="font-bold text-slate-900 text-lg">{placement.placementPercentage}%</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Top Recruiters</div>
                          <div className="text-sm text-slate-700 line-clamp-2" title={Array.isArray(placement.topRecruiters) ? placement.topRecruiters.join(", ") : ""}>
                            {Array.isArray(placement.topRecruiters) ? placement.topRecruiters.join(", ") : "N/A"}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500">No placement data available.</p>
              )}
            </section>

          </div>

          {/* Sidebar (Right) */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-24">
              <h3 className="font-bold text-slate-900 mb-4">Quick Facts</h3>
              
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span className="text-slate-500">Established</span>
                  <span className="font-medium text-slate-900">{college.establishedYear}</span>
                </li>
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span className="text-slate-500">Category</span>
                  <span className="font-medium text-slate-900">{college.category}</span>
                </li>
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span className="text-slate-500">State</span>
                  <span className="font-medium text-slate-900">{college.state}</span>
                </li>
                <li className="flex justify-between border-b border-slate-50 pb-2">
                  <span className="text-slate-500">Total Reviews</span>
                  <span className="font-medium text-slate-900">{0}</span>
                </li>
              </ul>
              
              <div className="mt-8">
                <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl transition-colors">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
