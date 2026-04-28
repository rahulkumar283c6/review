import { Routes } from '@angular/router';
import { ReviewList } from './components/review-list/review-list';
import { SupportTicketCreate } from './components/support-ticket-create/support-ticket-create';
import { SupportDashboard } from './components/support-dashboard/support-dashboard';
import { ReviewForm } from './components/review-form/review-form';

import { Call } from './components/call/call';


export const routes: Routes = [
   { path: 'review-form', component: ReviewForm },
  { path: 'reviews', component: ReviewList },
  { path: 'raise-ticket', component: SupportTicketCreate },
  { path: 'support-dashboard', component: SupportDashboard },
  { path:'call', component: Call},
  { path: '', redirectTo: '/review-form', pathMatch: 'full' } // Default page
];
