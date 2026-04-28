import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SupportService } from '../../services/support';

@Component({
  selector: 'app-support-ticket-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support-ticket-create.html',
  styleUrl: './support-ticket-create.css',
})
export class SupportTicketCreate {
  issueCategories = ['Booking Issue', 'Refund Request', 'Payment Failure', 'Hotel Quality', 'Other'];
  selectedCategory = '';
  description = '';
  isSubmitted = false;

  constructor(private supportService: SupportService) {}

submitTicket() {
  this.supportService.addTicket(this.selectedCategory, this.description);
  this.isSubmitted = true;
  
  setTimeout(() => {
    this.isSubmitted = false;
    this.selectedCategory = '';
    this.description = '';
  }, 3000);
}
}