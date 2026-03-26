// Feature: User authentication service
// Sprint 3 verification test

export interface AuthUser {
  id: string;
  email: string;
  role: 'admin' | 'user';
}

export async function authenticateUser(email: string, password: string): Promise<AuthUser | null> {
  // TODO: implement real authentication
  if (!email || !password) return null;
  return { id: crypto.randomUUID(), email, role: 'user' };
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
