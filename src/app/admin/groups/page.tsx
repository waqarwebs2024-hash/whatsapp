import { db } from '@/lib/firebase';
import { Group } from '@/lib/types';
import { ref, get, query, orderByChild } from 'firebase/database';
import { columns } from './columns';
import { DataTable } from './data-table';

async function getGroups(): Promise<Group[]> {
    const groupsRef = ref(db, 'groups');
    const q = query(groupsRef, orderByChild('submittedAt'));
    const snapshot = await get(q);
    if (snapshot.exists()) {
        const groups: Group[] = [];
        snapshot.forEach(childSnapshot => {
            groups.push({ id: childSnapshot.key, ...childSnapshot.val() });
        });
        // Realtime Database doesn't support descending order queries out of the box on the server.
        // We fetch and then reverse. For large datasets, client-side sorting or a different data structure would be better.
        return groups.reverse();
    }
    return [];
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
