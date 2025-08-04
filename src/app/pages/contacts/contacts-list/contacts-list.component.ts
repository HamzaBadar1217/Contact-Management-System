import { Component, OnInit, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ContactItemComponent } from '../contact-item/contact-item.component';
import { ConfigService } from '../../../theme/shared/services/config.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactDetail } from '../../../theme/shared/interfaces/contact-detail.interface';
import { SearchPipe } from '../../../theme/shared/pipe/search.pipe';

@Component({
  selector: 'app-contacts-list',
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    ContactItemComponent,
    FormsModule,
    SearchPipe,
  ],
  templateUrl: './contacts-list.component.html',
  styleUrl: './contacts-list.component.scss',
})
export class ContactsListComponent implements OnInit {
  // contactsList = input<Contact[]>([]);

  contactsList: ContactDetail[] = [];
  searchText: string = '';

  selectedContact = output<ContactDetail>();
  contactSelected!: ContactDetail;

  constructor(
    private config: ConfigService,
  ) {}

  ngOnInit(): void {
    this.fetchContactList();
  }

  fetchContactList(): void {
    this.config.fetchContactDetailsList().subscribe({
      next: (data) => {
        this.contactsList = data;
      },
      error: (err) => {
        console.error('Failed to fetch contact details:', err);
      },
    });
  }

  emitContact(contact: ContactDetail): void {
    this.selectedContact.emit(contact);
    this.contactSelected = contact;
  }

  previousList() {}

  nextList() {}

  toggleMenu(): void {}
}
