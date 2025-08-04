import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, forkJoin, map, Observable, of, switchMap } from 'rxjs';
import { ApiConstants } from '../constants/api-constants';
import { Contact } from '../interfaces/contact.interface';
import { EmailAddressesDetails } from '../interfaces/email-addresses-details.interface';
import { ContactDetail } from '../interfaces/contact-detail.interface';

@Injectable({
  providedIn: 'root',
})
export class ConfigService {
  private apiUrl: string = 'https://688b0bfd2a52cabb9f4fcce1.mockapi.io/api/v1';

  constructor(private http: HttpClient) {}

  fetchContactList(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.apiUrl + ApiConstants.CONTACTS);
  }

  fetchEmailAddress(id: number | string): Observable<EmailAddressesDetails[]> {
    const params = new HttpParams().set('contactId', id);

    return this.http.get<EmailAddressesDetails[]>(
      this.apiUrl + ApiConstants.EMAIL_ADDRESSES,
      { params }
    );
  }

  fetchContactDetailsList(): Observable<ContactDetail[]> {
    return this.fetchContactList().pipe(
      switchMap((contacts) => {
        const requests = contacts.map((contact) =>
          this.fetchEmailAddress(contact.id).pipe(
            map((emailData) => ({
              ...contact,
              emailAddresses: emailData.map((e) => e.emailAddress),
              phoneNumbers: emailData.map((e) => e.phoneNumber),
            })),
            catchError(() =>
              of({
                ...contact,
                emailAddresses: [],
                phoneNumbers: [],
              })
            )
          )
        );
        return forkJoin(requests);
      })
    );
  }
}
