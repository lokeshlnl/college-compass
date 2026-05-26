"use client";

import React, { useState } from "react";
import { Bookmark } from "lucide-react";
import { useRouter } from "next/navigation";

interface SaveCollegeButtonProps {
  collegeId: string;
  initialIsSaved: boolean;
  isLoggedIn: boolean;
}

export default function SaveCollegeButton({ collegeId, initialIsSaved, isLoggedIn }: SaveCollegeButtonProps) {
  const [isSaved, setIsSaved] = useState(initialIsSaved);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleToggleSave = async () => {
    if (!isLoggedIn) {
      router.push("/login?callbackUrl=" + encodeURIComponent(window.location.pathname));
      return;
    }

    setIsLoading(true);
    try {
      console.log("Saving college:", collegeId);
      
      const res = await fetch("/api/saved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collegeId }),
      });

      console.log("Response status:", res.status);
      console.log("Response headers:", Object.fromEntries(res.headers));

      const responseText = await res.text();
      
      console.log("Response text:", responseText);
      
      if (!responseText) {
        throw new Error("Empty response from server");
      }

      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error("Failed to parse response:", responseText);
        throw new Error("Invalid response format from server");
      }
      
      if (res.ok && data.success) {
        setIsSaved(data.data.saved);
        router.refresh(); // Refresh server components to reflect changes
      } else if (!res.ok) {
        throw new Error(data.message || `Server error: ${res.status}`);
      } else {
        throw new Error(data.message || "Failed to save college");
      }
    } catch (error) {
      console.error("Failed to save college", error);
      alert(error instanceof Error ? error.message : "Failed to save college");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button 
      onClick={handleToggleSave}
      disabled={isLoading}
      className={`font-bold py-3 px-6 rounded-xl shadow-lg transition-colors w-full text-center flex items-center justify-center gap-2 ${
        isSaved 
          ? "bg-slate-800 text-white hover:bg-slate-900" 
          : "bg-white text-blue-700 hover:bg-blue-50"
      }`}
    >
      <Bookmark className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`} />
      {isLoading ? "Saving..." : isSaved ? "Saved" : "Save College"}
    </button>
  );
}
