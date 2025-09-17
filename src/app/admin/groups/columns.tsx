'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Group } from '@/lib/types';
import { MoreHorizontal, ArrowUpDown, CheckCircle, Clock, ThumbsDown, Link as LinkIcon, Trash2 } from 'lucide-react';
import { useTransition } from 'react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { deleteGroup, updateGroupStatus } from './actions';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

const statusIcons = {
    approved: <CheckCircle className="mr-2 h-4 w-4 text-green-500" />,
    pending: <Clock className="mr-2 h-4 w-4 text-yellow-500" />,
    rejected: <ThumbsDown className="mr-2 h-4 w-4 text-red-500" />,
}

async function handleAction(action: () => Promise<any>, toast: any, pendingMessage: string, successMessage: string) {
    const { dismiss } = toast({ description: pendingMessage });
    const result = await action();
    dismiss();
    toast({
        title: result.success ? 'Success' : 'Error',
        description: result.message,
        variant: result.success ? 'default' : 'destructive',
    });
}

export const columns: ColumnDef<Group>[] = [
  {
    accessorKey: 'name',
    header: 'Group',
    cell: ({ row }) => {
        const group = row.original;
        return (
            <div className="flex items-center gap-3">
                <Image 
                    src={group.iconUrl}
                    alt={group.name}
                    width={40}
                    height={40}
                    className="rounded-md"
                    data-ai-hint={group.imageHint}
                />
                <div className="flex flex-col">
                    <span className="font-medium">{group.name}</span>
                    <span className="text-xs text-muted-foreground truncate max-w-xs">{group.description}</span>
                </div>
            </div>
        )
    }
  },
  {
    accessorKey: 'status',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Status
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
        const status = row.getValue('status') as Group['status'];
        return (
            <Badge variant={status === 'approved' ? 'default' : status === 'pending' ? 'secondary' : 'destructive'} 
            className={cn(
                'capitalize',
                status === 'approved' && 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
                status === 'pending' && 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
                status === 'rejected' && 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
            )}>
                 <div className="flex items-center">
                    {statusIcons[status]}
                    <span>{status}</span>
                </div>
            </Badge>
        )
    }
  },
  {
    accessorKey: 'submittedAt',
    header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Submitted
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    cell: ({ row }) => {
        const timestamp = row.getValue('submittedAt') as number;
        const date = new Date(timestamp);
        return <div className="font-medium">{date.toLocaleDateString()}</div>
    }
  },
  {
    accessorKey: 'members',
    header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Members
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        return <div className="text-center font-medium">{row.getValue('members')}</div>
      }
  },
  {
    id: 'actions',
    cell: function Cell({ row }) {
      const group = row.original;
      const { toast } = useToast();
      const [isPending, startTransition] = useTransition();

      const handleApprove = () => {
        startTransition(() => {
          handleAction(() => updateGroupStatus(group.id, 'approved'), toast, 'Approving group...', 'Group approved.');
        });
      };
      
      const handleReject = () => {
        startTransition(() => {
            handleAction(() => updateGroupStatus(group.id, 'rejected'), toast, 'Rejecting group...', 'Group rejected.');
        });
      };

      const handleDelete = () => {
        startTransition(() => {
            handleAction(() => deleteGroup(group.id), toast, 'Deleting group...', 'Group deleted.');
        });
      };

      return (
        <AlertDialog>
            <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0" disabled={isPending}>
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => navigator.clipboard.writeText(group.id)}>
                Copy group ID
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href={group.link} target="_blank"><LinkIcon className="mr-2 h-4 w-4"/>Verify Link</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {group.status !== 'approved' && (
                    <DropdownMenuItem 
                        className="text-green-600 focus:bg-green-100 focus:text-green-700"
                        onClick={handleApprove}
                        disabled={isPending}
                    >
                        <CheckCircle className="mr-2 h-4 w-4"/>Approve
                    </DropdownMenuItem>
                )}
                {group.status !== 'rejected' && (
                    <DropdownMenuItem 
                        className="text-orange-600 focus:bg-orange-100 focus:text-orange-700"
                        onClick={handleReject}
                        disabled={isPending}
                    >
                        <ThumbsDown className="mr-2 h-4 w-4"/>Reject
                    </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <AlertDialogTrigger asChild>
                    <DropdownMenuItem className="text-red-600 focus:bg-red-100 focus:text-red-700">
                        <Trash2 className="mr-2 h-4 w-4"/>Delete
                    </DropdownMenuItem>
                </AlertDialogTrigger>
            </DropdownMenuContent>
            </DropdownMenu>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the group from the database.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete} disabled={isPending}>
                        {isPending ? 'Deleting...' : 'Delete'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
      );
    },
  },
];
