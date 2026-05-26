export interface Review {
  id: string;
  userId: string;
  collegeId: string;
  rating: number;
  comment: string;
  user?: {
    name: string;
    email?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}
