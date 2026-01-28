export interface Review {
  _id: string;
  user: {
    _id: string;
    name: string;
    avatar?: string;
  };
  venue: string;
  booking: string;
  rating: number;
  comment?: string;
  images?: string[];
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateReviewData {
  venue: string;
  booking: string;
  rating: number;
  comment?: string;
  images?: string[];
}
