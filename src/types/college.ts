import { UserSession } from "./auth";
import { Review } from "./review";

export interface Course {
  id: string;
  collegeId: string;
  name: string;
  durationYears: number;
  feesPerYear: number;
  seats: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Placement {
  id: string;
  collegeId: string;
  year: number;
  highestPackageLpa: number;
  averagePackageLpa: number;
  placementPercentage: number;
  topRecruiters: string[]; // JSON/Array of strings
  createdAt: Date;
  updatedAt: Date;
}

export interface College {
  id: string;
  name: string;
  slug: string;
  description: string;
  establishedYear: number;
  location: string;
  state: string;
  category: string; // e.g. Engineering, Management, Medical
  logoUrl?: string | null;
  imageUrl?: string | null;
  rating: number;
  website: string;
  courses?: Course[];
  placements?: Placement[];
  reviews?: Review[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SavedCollege {
  id: string;
  userId: string;
  collegeId: string;
  college?: College;
  createdAt: Date;
}
