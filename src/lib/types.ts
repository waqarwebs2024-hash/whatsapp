import type { Timestamp } from 'firebase/firestore';

export interface GroupCategory {
  id: string;
  name: string;
  icon: string;
}

export type GroupStatus = 'pending' | 'approved' | 'rejected';

export interface Group {
  id: string;
  name: string;
  description: string;
  category: string; // category id
  link: string;
  members: number;
  iconUrl: string;
  imageHint: string;
  status: GroupStatus;
  submittedAt: Date | Timestamp;
}

export interface GroupFormInput {
    link: string;
    description: string;
    category: string;
}
