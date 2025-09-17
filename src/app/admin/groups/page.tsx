import { groups } from '@/lib/data';
import { columns } from './columns';
import { DataTable } from './data-table';

export default function AdminGroupsPage() {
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
