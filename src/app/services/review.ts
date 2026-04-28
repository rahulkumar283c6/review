import { Injectable, signal, computed } from '@angular/core';

export interface Review {
  name: string;
  category: 'Hotel' | 'Flight';
  rating: number;
  subRatings: { [key: string]: number };
  comment: string;
  date: string;
  image: string;
  recommend: boolean; 
}

@Injectable({ providedIn: 'root' })
export class ReviewService {
  private reviewsSignal = signal<Review[]>([]);
  
  reviews = this.reviewsSignal.asReadonly();
  
  overallAvg = computed(() => {
    const list = this.reviewsSignal();
    if (list.length === 0) return 0;
    return list.reduce((acc, r) => acc + r.rating, 0) / list.length;
  });

  totalReviews = computed(() => this.reviewsSignal().length);

  addReview(data: Review) {
    this.reviewsSignal.update(current => [data, ...current]);
  }
}