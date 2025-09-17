import type { Group, GroupCategory } from '@/lib/types';

export const categories: GroupCategory[] = [
  { id: 'tech', name: 'Tech & Code', icon: 'Code' },
  { id: 'gaming', name: 'Gaming', icon: 'Gamepad2' },
  { id: 'education', name: 'Education', icon: 'GraduationCap' },
  { id: 'hobbies', name: 'Hobbies', icon: 'Heart' },
  { id: 'travel', name: 'Travel', icon: 'Mountain' },
  { id: 'food', name: 'Food', icon: 'UtensilsCrossed' },
  { id: 'art', name: 'Art & Design', icon: 'Palette' },
  { id: 'books', name: 'Books & Literature', icon: 'Library' },
];

// This is now just seed data. The app will use Firebase.
export const groups: Group[] = [
  // Tech
  {
    id: '1',
    name: 'React Developers',
    description: 'A community for React.js enthusiasts to share knowledge, ask questions, and collaborate on projects.',
    category: 'tech',
    link: 'https://chat.whatsapp.com/reactdevs',
    members: 245,
    iconUrl: 'https://picsum.photos/seed/react/200/200',
    imageHint: 'code abstract',
    status: 'approved',
    submittedAt: new Date('2023-10-01T10:00:00Z'),
  },
];
