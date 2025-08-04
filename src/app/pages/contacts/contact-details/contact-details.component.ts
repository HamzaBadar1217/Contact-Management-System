import {
  Component,
  Inject,
  input,
  OnInit,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ContactDetail } from '../../../theme/shared/interfaces/contact-detail.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-details',
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './contact-details.component.html',
  styleUrl: './contact-details.component.scss',
})
export class ContactDetailsComponent implements OnInit {
  selectedContact = input<ContactDetail>();

  constructor() {}

  ngOnInit(): void {}
}
