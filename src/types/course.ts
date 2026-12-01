export interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
}

export interface Course {
  id: number;
  title: string;
  instructor: string;
  duration: string;
  description: string;
  reviews: Review[];
}
