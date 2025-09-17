'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(password: string): Promise<string | null> {
  // In a real app, use environment variables for the password.
  if (password === 'Admin1122u') {
    cookies().set('admin-auth', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 day
      path: '/',
    });
    return null;
  } else {
    return 'Incorrect password. Please try again.';
  }
}

export async function logout() {
  cookies().delete('admin-auth');
  redirect('/admin/login');
}
