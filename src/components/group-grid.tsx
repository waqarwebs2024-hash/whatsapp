'use client';

import { useState, useMemo, useEffect } from 'react';
import { Group, GroupCategory } from '@/lib/types';
import { GroupCard } from '@/components/group-card';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from './ui/icon';

interface GroupGridProps {
  groups: Group[];
  categories: GroupCategory[];
}

export function GroupGrid({ groups, categories }: GroupGridProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredGroups = useMemo(() => {
    return groups
      .filter((group) => group.status === 'approved')
      .filter((group) => {
        const term = searchTerm.toLowerCase();
        return (
          group.name.toLowerCase().includes(term) ||
          group.description.toLowerCase().includes(term)
        );
      })
      .filter((group) => {
        return selectedCategory === null || group.category === selectedCategory;
      });
  }, [groups, searchTerm, selectedCategory]);

  if (!mounted) {
    return null; // or a loading skeleton
  }

  return (
    <div className="container py-8">
      <div className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
          Find Your Community
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Browse and join WhatsApp groups from various categories.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search for groups..."
            className="w-full pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        <Button
          variant={selectedCategory === null ? 'default' : 'outline'}
          className="rounded-full"
          onClick={() => setSelectedCategory(null)}
        >
          All
        </Button>
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? 'default' : 'outline'}
            className="rounded-full"
            onClick={() => setSelectedCategory(category.id)}
          >
            <Icon name={category.icon} className="mr-2 h-4 w-4" />
            {category.name}
          </Button>
        ))}
      </div>

      <AnimatePresence>
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredGroups.length > 0 ? (
            filteredGroups.map((group) => {
              const category = categories.find((c) => c.id === group.category);
              return (
                <motion.div layout key={group.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <GroupCard group={group} category={category} />
                </motion.div>
              );
            })
          ) : (
            <div className="col-span-full mt-16 flex flex-col items-center justify-center text-center">
              <X className="mb-4 h-16 w-16 text-muted-foreground" />
              <h3 className="font-headline text-2xl font-semibold">
                No Groups Found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search or category filters.
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
