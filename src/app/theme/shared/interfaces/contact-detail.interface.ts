export interface ContactDetail {
  firstName: string;
  lastName: string;
  jobTitle: string;
  bio: string;
  avatar: string;
  status: 'active' | 'inactive' | 'busy';
  id: string;
  emailAddresses: string[];
  phoneNumbers: string[];
}
