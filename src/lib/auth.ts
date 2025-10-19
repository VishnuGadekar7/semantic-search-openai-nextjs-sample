// For demo purposes, we'll use a simple in-memory store
// In production, use a proper database

const users: Record<string, any> = {
  'admin@demo.com': {
    id: '1',
    email: 'admin@demo.com',
    name: 'Demo Admin',
    role: 'admin',
    password: 'admin123' // In production, use hashed passwords!
  },
  'team@demo.com': {
    id: '2',
    email: 'team@demo.com',
    name: 'Demo Team Member',
    role: 'team',
    teamId: 'team1',
    password: 'team123'
  }
};

export async function authenticateUser(email: string, password: string) {
  const user = users[email];
  if (user && user.password === password) {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
}

export function getUserById(id: string) {
  return Object.values(users).find(user => user.id === id);
}

export function isAdmin(user: any) {
  return user?.role === 'admin';
}

// Mock team data
export const teams: Record<string, any> = {
  'team1': {
    id: 'team1',
    name: 'IT Support Team',
    adminId: '1',
    members: ['2'],
    createdAt: new Date('2025-01-01')
  }
};