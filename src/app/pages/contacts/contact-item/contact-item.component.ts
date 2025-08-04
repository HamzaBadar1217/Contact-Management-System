import { Component, input, OnChanges, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { ContactDetail } from '../../../theme/shared/interfaces/contact-detail.interface';

@Component({
  selector: 'app-contact-item',
  imports: [MatIconModule, MatButtonModule, CommonModule],
  templateUrl: './contact-item.component.html',
  styleUrl: './contact-item.component.scss'
})
export class ContactItemComponent implements OnChanges, OnInit {
  contact = input<ContactDetail>();
  selectedContact = input<ContactDetail>();
  activeContact: boolean = false;

  ngOnChanges() {
    if(this.contact() && this.selectedContact()) {
      this.activeContact = this.contact()?.id === this.selectedContact()?.id;
    }
  }

  constructor() { }

  ngOnInit(): void { }

}
