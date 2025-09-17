'use client';

import { GroupGrid } from '@/components/group-grid';
import { db } from '@/lib/firebase';
import { Group, GroupCategory } from '@/lib/types';
import { collection, getDocs, query, where, orderBy, doc, setDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

async function getGroups() {
  const groupsCollection = collection(db, 'groups');
  const q = query(groupsCollection, where('status', '==', 'approved'), orderBy('submittedAt', 'desc'));
  const groupsSnapshot = await getDocs(q);
  const groups = groupsSnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      // Convert Firestore Timestamp to Date
      submittedAt: (data.submittedAt as any).toDate(),
    } as Group;
  });
  return groups;
}

async function getCategories() {
  const categoriesCollection = collection(db, 'categories');
  const categoriesSnapshot = await getDocs(categoriesCollection);
  // If no categories, seed them
  if (categoriesSnapshot.empty) {
    console.log('No categories found, seeding...');
    const { categories: seedCategories } = await import('@/lib/data');
    for (const category of seedCategories) {
        const { id, ...catData } = category;
        await setDoc(doc(db, 'categories', id), catData);
    }
    return seedCategories;
  }
  const categories = categoriesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GroupCategory));
  return categories;
}

function HomePageContent() {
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
        // Handle error state in UI if needed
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


export default function Home() {
  return <HomePageContent />;
}
