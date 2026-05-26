"use client";

import React, { useState, useEffect } from "react";
import { Scale } from "lucide-react";
import { useRouter } from "next/navigation";

interface CompareButtonProps {
  slug: string;
}

export default function CompareButton({ slug }: CompareButtonProps) {
  const [isAdded, setIsAdded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const compareList = JSON.parse(localStorage.getItem("compareColleges") || "[]");
    setIsAdded(compareList.includes(slug));
  }, [slug]);

  const handleToggleCompare = () => {
    let compareList = JSON.parse(localStorage.getItem("compareColleges") || "[]");
    
    if (isAdded) {
      compareList = compareList.filter((item: string) => item !== slug);
      localStorage.setItem("compareColleges", JSON.stringify(compareList));
      setIsAdded(false);
    } else {
      if (compareList.length >= 3) {
        alert("You can only compare up to 3 colleges at a time. Please remove one from the compare page first.");
        return;
      }
      compareList.push(slug);
      localStorage.setItem("compareColleges", JSON.stringify(compareList));
      setIsAdded(true);
      router.push("/compare"); // Navigate to compare page immediately when added
    }
  };

  return (
    <button 
      onClick={handleToggleCompare}
      className={`font-semibold py-3 px-6 rounded-xl transition-colors w-full text-center flex items-center justify-center gap-2 border ${
        isAdded 
          ? "bg-slate-700 border-slate-700 text-white hover:bg-slate-800" 
          : "bg-white/10 hover:bg-white/20 text-white border-white/20"
      }`}
    >
      <Scale className="w-5 h-5" />
      {isAdded ? "Added to Compare" : "Add to Compare"}
    </button>
  );
}
