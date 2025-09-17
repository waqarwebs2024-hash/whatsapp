'use server';

import { revalidatePath } from 'next/cache';
import { ref, update, remove, get, query, orderByChild, equalTo } from 'firebase/database';
import { db } from '@/lib/firebase';
import type { GroupStatus } from '@/lib/types';

export async function updateGroupStatus(groupId: string, status: GroupStatus) {
  try {
    const groupRef = ref(db, `groups/${groupId}`);
    await update(groupRef, { status });
    revalidatePath('/admin/groups');
    revalidatePath('/');
    return { success: true, message: `Group status updated to ${status}.` };
  } catch (error) {
    console.error('Error updating group status:', error);
    return { success: false, message: 'Failed to update group status.' };
  }
}

export async function deleteGroup(groupId: string) {
  try {
    const groupRef = ref(db, `groups/${groupId}`);
    await remove(groupRef);
    revalidatePath('/admin/groups');
    revalidatePath('/');
    return { success: true, message: 'Group deleted successfully.' };
  } catch (error) {
    console.error('Error deleting group:', error);
    return { success: false, message: 'Failed to delete group.' };
  }
}
