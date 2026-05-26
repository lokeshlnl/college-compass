import React from "react";
import CollegeCard from "./CollegeCard";
import EmptyState from "../common/EmptyState";
import { College } from "@/types/college";

interface CollegeGridProps {
  colleges: College[];
}

export default function CollegeGrid({ colleges }: CollegeGridProps) {
  if (!colleges || colleges.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {colleges.map((college) => (
        <CollegeCard key={college.id} college={college} />
      ))}
    </div>
  );
}
