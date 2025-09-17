import { db } from '@/lib/firebase';
import { Group } from '@/lib/types';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { columns } from './columns';
import { DataTable } from './data-table';

async function getGroups() {
    const groupsCollection = collection(db, 'groups');
    const q = query(groupsCollection, orderBy('submittedAt', 'desc'));
    const groupsSnapshot = await getDocs(q);
    const groups = groupsSnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        submittedAt: (data.submittedAt as any).toDate(),
      } as Group;
    });
    return groups;
}


export default async function AdminGroupsPage() {
  const groups = await getGroups();
  return (
    <div>
      <h1 className="font-headline text-3xl font-bold">Manage Groups</h1>
      <p className="text-muted-foreground">
        Approve, reject, or delete group submissions.
      </p>

      <div className="mt-8">
        <DataTable columns={columns} data={groups} />
      </div>
    </div>
  );
}
