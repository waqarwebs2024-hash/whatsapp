'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useState, useEffect } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Send } from 'lucide-react';
import { Icon } from '@/components/ui/icon';
import { submitGroup } from './actions';
import { GroupCategory } from '@/lib/types';
import { ref, get } from 'firebase/database';
import { db } from '@/lib/firebase';


const formSchema = z.object({
  link: z
    .string()
    .url({ message: 'Please enter a valid WhatsApp group URL.' })
    .refine((val) => val.startsWith('https://chat.whatsapp.com/'), {
      message: 'Link must start with https://chat.whatsapp.com/',
    }),
  description: z
    .string()
    .min(20, { message: 'Description must be at least 20 characters.' })
    .max(200, { message: 'Description cannot exceed 200 characters.' }),
  category: z.string({ required_error: 'Please select a category.' }),
});

export function SubmitGroupForm() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [categories, setCategories] = useState<GroupCategory[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
        const categoriesRef = ref(db, 'categories');
        const snapshot = await get(categoriesRef);
        if (snapshot.exists()) {
            const fetchedCategories: GroupCategory[] = [];
            snapshot.forEach(childSnapshot => {
                fetchedCategories.push({ id: childSnapshot.key!, ...childSnapshot.val() });
            });
            setCategories(fetchedCategories);
        }
    };
    fetchCategories();
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      link: '',
      description: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const result = await submitGroup(values);
    setIsLoading(false);
    
    if (result.success) {
        toast({
            title: 'Group Submitted!',
            description: 'Your group has been submitted for review. It will appear on the site once approved.',
        });
        setIsSubmitted(true);
        form.reset();
    } else {
        toast({
            title: 'Submission Failed',
            description: result.message,
            variant: 'destructive',
        });
    }
  }

  if (isSubmitted) {
    return (
        <Card className="mx-auto w-full max-w-2xl text-center">
            <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent">
                    <Check className="h-10 w-10 text-accent-foreground" />
                </div>
                <CardTitle className="font-headline text-3xl">Thank You!</CardTitle>
                <CardDescription>
                    Your group has been submitted for review. You can submit another group or return to the homepage.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center gap-4">
                <Button onClick={() => setIsSubmitted(false)}>Submit Another Group</Button>
                <Button variant="outline" asChild>
                    <a href="/">Go to Homepage</a>
                </Button>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="mx-auto w-full max-w-2xl">
        <CardHeader>
            <CardTitle className="font-headline text-3xl">Submit a New Group</CardTitle>
            <CardDescription>
                Fill out the form below to add your WhatsApp group to our hub. The group's name and icon will be fetched automatically. All submissions are reviewed by an admin before being published.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                control={form.control}
                name="link"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>WhatsApp Group Link</FormLabel>
                    <FormControl>
                        <Input placeholder="https://chat.whatsapp.com/..." {...field} />
                    </FormControl>
                    <FormDescription>
                        This must be a valid WhatsApp group invite link. The group name will be fetched automatically from this link.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a category for your group" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {categories.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                            <div className="flex items-center">
                                <Icon name={category.icon} className="mr-2 h-4 w-4" />
                                {category.name}
                            </div>
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder="Tell us about your group..."
                        className="resize-none"
                        {...field}
                        />
                    </FormControl>
                    <FormDescription>
                        A brief and engaging description of your group's purpose.
                    </FormDescription>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <Button type="submit" className="w-full sm:w-auto" disabled={isLoading || form.formState.isSubmitting}>
                    <Send className="mr-2 h-4 w-4" />
                    {isLoading ? 'Submitting...' : 'Submit for Review'}
                </Button>
            </form>
            </Form>
        </CardContent>
    </Card>
  );
}
