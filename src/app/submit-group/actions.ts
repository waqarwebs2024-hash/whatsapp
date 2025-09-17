'use server';

import { revalidatePath } from 'next/cache';
import { ref, push, serverTimestamp, set } from 'firebase/database';
import { db } from '@/lib/firebase';
import type { GroupFormInput } from '@/lib/types';

const getGroupNameFromLink = async (link: string): Promise<string> => {
    try {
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
    
    const groupsRef = ref(db, 'groups');
    const newGroupRef = push(groupsRef);
    
    const newGroup = {
      name: groupName,
      description: formData.description,
      category: formData.category,
      link: formData.link,
      status: 'pending' as const,
      members: 0,
      iconUrl: `https://picsum.photos/seed/${Math.random()}/200/200`,
      imageHint: 'abstract placeholder',
      submittedAt: serverTimestamp(),
    };

    await set(newGroupRef, newGroup);

    revalidatePath('/');
    revalidatePath('/admin/groups');

    return { success: true, message: 'Group submitted for review!' };
  } catch (error) {
    console.error('Error submitting group:', error);
    return { success: false, message: 'An error occurred while submitting the group.' };
  }
}
