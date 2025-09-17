'use client';

import { db } from '@/lib/firebase';
import { ref, get } from 'firebase/database';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Clock, Grid, ThumbsDown } from 'lucide-react';
import type { Group } from '@/lib/types';
import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

interface Stats {
    totalGroups: number;
    approvedGroups: number;
    pendingGroups: number;
    rejectedGroups: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getGroupStats() {
        const groupsRef = ref(db, 'groups');
        const snapshot = await get(groupsRef);
        const groups: Group[] = [];
        if (snapshot.exists()) {
            snapshot.forEach(childSnapshot => {
                groups.push({ id: childSnapshot.key!, ...childSnapshot.val() });
            });
        }
        
        const totalGroups = groups.length;
        const approvedGroups = groups.filter((g) => g.status === 'approved').length;
        const pendingGroups = groups.filter((g) => g.status === 'pending').length;
        const rejectedGroups = groups.filter((g) => g.status === 'rejected').length;

        setStats({ totalGroups, approvedGroups, pendingGroups, rejectedGroups });
        setLoading(false);
    }
    getGroupStats();
  }, []);

  const statCards = stats ? [
    { title: 'Total Groups', value: stats.totalGroups, icon: Grid },
    { title: 'Approved', value: stats.approvedGroups, icon: CheckCircle, color: 'text-green-500' },
    { title: 'Pending Review', value: stats.pendingGroups, icon: Clock, color: 'text-yellow-500' },
    { title: 'Rejected', value: stats.rejectedGroups, icon: ThumbsDown, color: 'text-red-500' },
  ] : [];

  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Dashboard</h1>
      <p className="text-muted-foreground">
        An overview of your community hub.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {loading ? (
            <>
                <Card><CardHeader><Skeleton className="h-5 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/3" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-5 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/3" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-5 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/3" /></CardContent></Card>
                <Card><CardHeader><Skeleton className="h-5 w-2/3" /></CardHeader><CardContent><Skeleton className="h-8 w-1/3" /></CardContent></Card>
            </>
        ) : stats && statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color || ''}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

       <div className="mt-8">
         <h2 className="font-headline text-2xl font-bold">Recent Activity</h2>
         <Card className="mt-4">
            <CardContent className="pt-6">
                <p className="text-muted-foreground">Recent activity will be shown here in a future update.</p>
            </CardContent>
         </Card>
       </div>
    </div>
  );
}
