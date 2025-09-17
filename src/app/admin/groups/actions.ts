'use server';

import { revalidatePath } from 'next/cache';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { GroupStatus } from '@/lib/types';

export async function updateGroupStatus(groupId: string, status: GroupStatus) {
  try {
    const groupRef = doc(db, 'groups', groupId);
    await updateDoc(groupRef, { status });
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
    const groupRef = doc(db, 'groups', groupId);
    await deleteDoc(groupRef);
    revalidatePath('/admin/groups');
    revalidatePath('/');
    return { success: true, message: 'Group deleted successfully.' };
  } catch (error) {
    console.error('Error deleting group:', error);
    return { success: false, message: 'Failed to delete group.' };
  }
}
