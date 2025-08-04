import { Pipe, PipeTransform } from '@angular/core';
import { ContactDetail } from '../interfaces/contact-detail.interface';

@Pipe({
  name: 'search',
  pure: true
})
export class SearchPipe implements PipeTransform {

  transform(contacts: ContactDetail[], searchText: string): ContactDetail[] {
    if (!contacts || !searchText.trim()) {
      return contacts;
    }

    const lowerSearch = searchText.trim().toLowerCase();

    return contacts.filter(contact => {
      const fullName = `${contact.firstName} ${contact.lastName}`.toLowerCase();
      const emails = contact.emailAddresses?.join(' ').toLowerCase() || '';
      const phones = contact.phoneNumbers?.join(' ').toLowerCase() || '';

      return (
        fullName.includes(lowerSearch) ||
        emails.includes(lowerSearch) ||
        phones.includes(lowerSearch)
      );
    });
  }

}
