import { cookies } from 'next/headers';

export async function isAdminAuthenticated() {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get('admin_session');
    return session && session.value === 'true';
  } catch (error) {
    return false;
  }
}
