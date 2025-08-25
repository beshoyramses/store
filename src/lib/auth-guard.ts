import { redirect } from 'next/navigation'
import { verifiySession } from './session'
import { getUserById } from './actions/user.actions';

export async function requireAdmin() {
  const session = await verifiySession();
  if (!session.userId) redirect('/sign-in');

  // Fetch user details to check role
  const user = await getUserById(session?.userId || '');

  if (!session || !user || user.role !== 'admin') {
    redirect('/unauthorized');
  }

  return session
}