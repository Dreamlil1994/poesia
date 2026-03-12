import { Timestamp } from 'firebase/firestore';

export type UserRole = 'admin' | 'client';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: Timestamp;
}

export interface Poem {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  status: 'published' | 'pending';
  createdAt: Timestamp;
}
