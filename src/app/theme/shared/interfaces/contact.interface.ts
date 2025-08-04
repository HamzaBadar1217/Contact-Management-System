export interface Contact {
  firstName: string;
  lastName: string;
  jobTitle: string;
  bio: string;
  avatar: string;
  status: 'active' | 'inactive' | 'busy'; 
  id: string;
}