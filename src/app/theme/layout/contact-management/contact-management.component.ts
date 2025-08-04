import { Component, HostListener, OnInit, output } from '@angular/core';
import { ContactDetailsComponent } from '../../../pages/contacts/contact-details/contact-details.component';
import { ContactsListComponent } from '../../../pages/contacts/contacts-list/contacts-list.component';
import { ContactDetail } from '../../shared/interfaces/contact-detail.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-management',
  imports: [CommonModule, ContactsListComponent, ContactDetailsComponent],
  templateUrl: './contact-management.component.html',
  styleUrl: './contact-management.component.scss',
})
export class ContactManagementComponent implements OnInit {

  selectedContact!: ContactDetail;
  isScreenSmall: boolean = false;

  constructor() {}

  ngOnInit(): void { }

  emitSelectedContact(contact: ContactDetail): void {
    this.selectedContact = contact;
  }

  @HostListener('window:resize', [])
  onResize() {
    this.checkScreenSize();
  }

  private checkScreenSize(): void {
    this.isScreenSmall = window.innerWidth < 992;
  }
}
