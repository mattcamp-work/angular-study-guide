export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export const DEMO_USERS: readonly DemoUser[] = [
  {
    id: 'u-1',
    name: 'Avery Kim',
    email: 'avery.kim@example.com',
    role: 'Engineer',
  },
  {
    id: 'u-2',
    name: 'Jordan Lee',
    email: 'jordan.lee@example.com',
    role: 'Designer',
  },
];
