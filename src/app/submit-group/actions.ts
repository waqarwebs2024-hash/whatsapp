'use server';

import { revalidatePath } from 'next/cache';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { GroupFormInput } from '@/lib/types';

// This is a mock function to simulate extracting a group name
// In a real app, you might use a library to fetch the page title from the URL
const getGroupNameFromLink = async (link: string): Promise<string> => {
    try {
        // Basic extraction from URL path
        const path = new URL(link).pathname;
        const name = path.substring(1).replace(/[^a-zA-Z0-9 ]/g, ' ').trim();
        return name || 'Unnamed Group';
    } catch (error) {
        console.error('Error fetching group name:', error);
        return 'Unnamed Group';
    }
};

export async function submitGroup(formData: GroupFormInput) {
  try {
    const groupName = await getGroupNameFromLink(formData.link);
    const newGroup = {
      name: groupName,
      description: formData.description,
      category: formData.category,
      link: formData.link,
      status: 'pending' as const,
      members: 0, // Will be updated later
      iconUrl: `https://picsum.photos/seed/${Math.random()}/200/200`,
      imageHint: 'abstract placeholder',
      submittedAt: serverTimestamp(),
    };

    await addDoc(collection(db, 'groups'), newGroup);

    revalidatePath('/');
    revalidatePath('/admin/groups');

    return { success: true, message: 'Group submitted for review!' };
  } catch (error) {
    console.error('Error submitting group:', error);
    return { success: false, message: 'An error occurred while submitting the group.' };
  }
}
