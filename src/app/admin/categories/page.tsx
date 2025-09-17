'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, Edit } from 'lucide-react';
import { GroupCategory } from '@/lib/types';
import { Icon } from '@/components/ui/icon';
import { ref, get } from 'firebase/database';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState<GroupCategory[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [newCategoryName, setNewCategoryName] = useState('');

    useEffect(() => {
        const fetchCategories = async () => {
            setIsLoading(true);
            const categoriesRef = ref(db, 'categories');
            const snapshot = await get(categoriesRef);
            if (snapshot.exists()) {
                const fetchedCategories: GroupCategory[] = [];
                snapshot.forEach(childSnapshot => {
                    fetchedCategories.push({ id: childSnapshot.key!, ...childSnapshot.val() });
                });
                setCategories(fetchedCategories);
            }
            setIsLoading(false);
        };
        fetchCategories();
    }, []);

    const handleAddCategory = () => {
        if (newCategoryName.trim()) {
            // In a real app, you'd use a server action and get a proper icon selection UI
            const newCategory: GroupCategory = {
                id: newCategoryName.toLowerCase().replace(/\s+/g, '-'),
                name: newCategoryName,
                icon: 'Plus', 
            };
            // This is a client-side update only for now.
            // In a real app, a server action would add this to the database.
            setCategories([...categories, newCategory]);
            setNewCategoryName('');
            // Close dialog would be handled by state controlling Dialog open prop
        }
    };


  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-3xl font-bold">Manage Categories</h1>
          <p className="text-muted-foreground">
            Add, edit, or remove group categories.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Category</DialogTitle>
              <DialogDescription>
                Enter the name for the new category. The icon will be a default plus sign for now.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddCategory}>Save Category</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-8">
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {isLoading ? (
                <>
                    <Skeleton className="h-14 w-full" />
                    <Skeleton className="h-14 w-full" />
                    <Skeleton className="h-14 w-full" />
                </>
              ) : categories.map((category) => (
                <div key={category.id} className="flex items-center justify-between rounded-md border p-4">
                  <div className="flex items-center gap-4">
                    <Icon name={category.icon} className="h-6 w-6 text-muted-foreground" />
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                    </Button>
                     <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
