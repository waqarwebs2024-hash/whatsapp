'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Users,
  MessageSquare,
  MoreVertical,
  Flag,
  Sparkles,
} from 'lucide-react';
import { Group, GroupCategory } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Icon } from './ui/icon';

interface GroupCardProps {
  group: Group;
  category?: GroupCategory;
}

export function GroupCard({ group, category }: GroupCardProps) {
  const { toast } = useToast();

  const handleReport = () => {
    toast({
      title: 'Group Reported',
      description: `Thank you for reporting "${group.name}". Our team will review it shortly.`,
    });
  };

  return (
    <div className="flex items-center justify-between rounded-md border p-4">
        <div className='flex items-center gap-4'>
            {category && <Icon name={category.icon} className="h-6 w-6 text-muted-foreground" />}
            <span className="font-medium">{group.name}</span>
        </div>
        <Button asChild style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }} className="hover:opacity-90">
          <Link href={group.link} target="_blank" rel="noopener noreferrer">
            Join Group
          </Link>
        </Button>
    </div>
  );
}
