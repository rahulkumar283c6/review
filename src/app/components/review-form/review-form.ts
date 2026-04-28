import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReviewService, Review } from '../../services/review';
import { Router } from '@angular/router';

@Component({
  selector: 'app-review-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './review-form.html',
  styleUrls: ['./review-form.css']
})
export class ReviewForm {
  userName = 'Rahul';
  selectedCategory = signal<'Hotel' | 'Flight'>('Hotel');
  subRatings = signal<{ [key: string]: number }>({});
  comment = '';

  // AUTOMATIC CALCULATION: User can't touch this, it calculates from sub-ratings
  calculatedRating = computed(() => {
    const vals = Object.values(this.subRatings());
    if (vals.length === 0) return 0;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  });

  criteria = computed(() => 
    this.selectedCategory() === 'Hotel' 
    ? ['Service', 'Cleanliness', 'Location', 'Dining'] 
    : ['Legroom', 'Staff Behavior', 'Meals', 'Punctuality']
  );

  constructor(private service: ReviewService, private router: Router) {}

  setCategory(type: 'Hotel' | 'Flight') {
    this.selectedCategory.set(type);
    this.subRatings.set({}); 
  }

  updateSubRating(key: string, v: number) {
    this.subRatings.update(prev => ({ ...prev, [key]: v }));
  }

  submit() {
    if (this.calculatedRating() === 0) {
      alert("Please provide at least one rating!");
      return;
    }

    const finalReview: Review = {
      name: this.userName,
      category: this.selectedCategory(),
      rating: this.calculatedRating(),
      subRatings: this.subRatings(),
      comment: this.comment,
      date: new Date().toISOString(),
      image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Math.random()}`,
      recommend: this.calculatedRating() >= 3.5
    };

    this.service.addReview(finalReview);
    this.router.navigate(['/reviews']);
  }
}