'use server';

import { revalidatePath } from 'next/cache';
import { ref, push, serverTimestamp, set, query, orderByChild, equalTo, get } from 'firebase/database';
import { db } from '@/lib/firebase';
import type { GroupFormInput } from '@/lib/types';


export async function submitGroup(formData: GroupFormInput) {
  try {
    // Check if group with the same link already exists
    const groupsRef = ref(db, 'groups');
    const q = query(groupsRef, orderByChild('link'), equalTo(formData.link));
    const snapshot = await get(q);
    if (snapshot.exists()) {
      return { success: false, message: 'This group link has already been submitted.' };
    }
    
    const newGroupRef = push(groupsRef);
    
    const newGroup = {
      name: formData.name,
      category: formData.category,
      link: formData.link,
      status: 'pending' as const,
      members: 0,
      iconUrl: `https://picsum.photos/seed/${newGroupRef.key}/200/200`,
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
