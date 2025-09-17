'use client';

import { GroupGrid } from '@/components/group-grid';
import { db } from '@/lib/firebase';
import { Group, GroupCategory } from '@/lib/types';
import { ref, get, query, orderByChild, equalTo, set } from 'firebase/database';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

async function getGroups(): Promise<Group[]> {
  const groupsRef = ref(db, 'groups');
  // Querying by status requires an index in Firebase Realtime Database rules.
  // To avoid this for now, we will fetch all and filter client-side.
  // For production, add: "groups": { ".indexOn": "status" } to your rules.
  const snapshot = await get(groupsRef);
  const groups: Group[] = [];
  if (snapshot.exists()) {
    snapshot.forEach(childSnapshot => {
      const group = { id: childSnapshot.key!, ...childSnapshot.val() };
      if (group.status === 'approved') {
        groups.push(group);
      }
    });
  }
  // Sort by timestamp descending
  return groups.sort((a, b) => b.submittedAt - a.submittedAt);
}

async function getCategories(): Promise<GroupCategory[]> {
  const categoriesRef = ref(db, 'categories');
  const snapshot = await get(categoriesRef);
  if (!snapshot.exists()) {
    console.log('No categories found, seeding...');
    const { categories: seedCategories } = await import('@/lib/data');
    const updates: { [key: string]: Omit<GroupCategory, 'id'> } = {};
    seedCategories.forEach(category => {
      const { id, ...catData } = category;
      updates[id] = catData;
    });
    await set(ref(db, 'categories'), updates);
    return seedCategories;
  }
  const categories: GroupCategory[] = [];
  snapshot.forEach(childSnapshot => {
    categories.push({ id: childSnapshot.key!, ...childSnapshot.val() });
  });
  return categories;
}

export default function Home() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [categories, setCategories] = useState<GroupCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [groupsData, categoriesData] = await Promise.all([
          getGroups(),
          getCategories(),
        ]);
        setGroups(groupsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
        <div className="container py-8">
            <div className="mb-8 text-center">
                <Skeleton className="h-12 w-3/4 mx-auto" />
                <Skeleton className="h-6 w-1/2 mx-auto mt-4" />
            </div>
            <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-10 w-24 rounded-full" />
                ))}
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                   <CardSkeleton key={i} />
                ))}
            </div>
      </div>
    );
  }

  return <GroupGrid groups={groups} categories={categories} />;
}

const CardSkeleton = () => (
    <div className="flex flex-col space-y-3">
        <Skeleton className="h-[125px] w-full rounded-xl" />
        <div className="space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
        </div>
    </div>
)
