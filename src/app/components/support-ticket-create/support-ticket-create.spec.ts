import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportTicketCreate } from './support-ticket-create';

describe('SupportTicketCreate', () => {
  let component: SupportTicketCreate;
  let fixture: ComponentFixture<SupportTicketCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportTicketCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupportTicketCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
