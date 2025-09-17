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
    <Card className="flex h-full flex-col overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl">
      <CardHeader className="flex-row items-start gap-4">
        <Image
          src={group.iconUrl}
          alt={`${group.name} icon`}
          width={56}
          height={56}
          className="rounded-lg border"
          data-ai-hint={group.imageHint}
        />
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <CardTitle className="font-headline text-lg">{group.name}</CardTitle>
            <AlertDialog>
               <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                    <MoreVertical className="h-4 w-4" />
                    <span className="sr-only">More options</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem>
                      <Flag className="mr-2 h-4 w-4" />
                      Report Group
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                </DropdownMenuContent>
              </DropdownMenu>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Report "{group.name}"?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action will flag the group for review by our moderation team. Are you sure you want to proceed?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleReport}>Report</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
          {category && (
            <div className="mt-1 flex items-center gap-2">
              <Icon name={category.icon} className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{category.name}</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardDescription>{group.description}</CardDescription>
        {group.previewMessage && (
          <div className="mt-4 rounded-md border bg-muted/50 p-3">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>AI-Generated Preview</span>
            </div>
            <p className="text-sm italic text-muted-foreground">
              "{group.previewMessage}"
            </p>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>{group.members} members</span>
        </div>
        <Button asChild style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }} className="hover:opacity-90">
          <Link href={group.link} target="_blank" rel="noopener noreferrer">
            Join Group
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
