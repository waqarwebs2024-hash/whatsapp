import { groups, categories } from '@/lib/data';
import { GroupGrid } from '@/components/group-grid';

export default function Home() {
  // In a real app, you would fetch this data from your database.
  const allGroups = groups;
  const allCategories = categories;

  return (
    <GroupGrid groups={allGroups} categories={allCategories} />
  );
}
