import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Ticket {
  id: string;
  category: string;
  description: string;
  status: 'Open' | 'In-Progress' | 'Resolved';
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class SupportService {
  private initialTickets: Ticket[] = [
    { id: 'TK-8821', category: 'Refund Request', description: 'Double payment for hotel booking.', status: 'In-Progress', date: new Date().toISOString() }
  ];

  private ticketsSubject = new BehaviorSubject<Ticket[]>(this.initialTickets);
  tickets$ = this.ticketsSubject.asObservable();

  addTicket(category: string, description: string) {
    const newTicket: Ticket = {
      id: `TK-${Math.floor(1000 + Math.random() * 9000)}`,
      category,
      description,
      status: 'Open',
      date: new Date().toISOString()
    };
    const current = this.ticketsSubject.getValue();
    this.ticketsSubject.next([newTicket, ...current]);
  }
}