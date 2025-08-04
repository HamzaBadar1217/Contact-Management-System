import { Routes } from '@angular/router';
import { ContactManagementComponent } from './theme/layout/contact-management/contact-management.component';

export const routes: Routes = [
  {
    path: 'contacts',
    component: ContactManagementComponent,
    // children: [
    //   {
    //     path: '',
    //     redirectTo: '/list',
    //     pathMatch: 'full',
    //   },
    //   {
    //     path: 'list',
    //     loadComponent: () =>
    //       import('./pages/contacts/contacts-list/contacts-list.component').then(
    //         (c) => c.ContactsListComponent
    //       ),
    //   },
    // ],
  },
  {
    path: '',
    redirectTo: '/contacts',
    pathMatch: 'full',
  },
];
