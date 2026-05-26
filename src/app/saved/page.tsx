import React from "react";
import { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/jwt";
import { savedService } from "@/services/saved.service";
import { College } from "@/types/college";
import CollegeGrid from "@/components/colleges/CollegeGrid";
import EmptyState from "@/components/common/EmptyState";
import { Bookmark } from "lucide-react";

export const metadata: Metadata = {
  title: "Saved Colleges - CollegeCompass",
};

export default async function SavedCollegesPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("authToken")?.value;

  if (!token) {
    redirect("/login");
  }

  const user = verifyToken(token);
  if (!user) {
    redirect("/login");
  }
  console.log("Decoded JWT:", user);

  const savedColleges = await savedService.getSavedColleges(user.userId);

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <Bookmark className="w-6 h-6 fill-current" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">Your Saved Colleges</h1>
        </div>
        
        {savedColleges.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
            <EmptyState 
              title="No Saved Colleges" 
              message="You haven't saved any colleges yet. Browse colleges and click 'Save College' to add them here."
            />
          </div>
        ) : (
          <CollegeGrid colleges={savedColleges as College[]} />
        )}
      </div>
    </div>
  );
}
