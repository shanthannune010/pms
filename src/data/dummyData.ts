export type UserRole = 'super_admin' | 'general_manager' | 'reservation_manager' | 'owner' | 'staff';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  status: 'active' | 'inactive';
  avatar: string;
  avatarColor: string;
  createdDate: string;
  lastLogin: string;
  passwordChangedDate: string;
  assignedProperties: string[];
}

export interface Property {
  id: string;
  name: string;
  location: string;
}

export interface Credentials {
  email: string;
  password: string;
  role: UserRole;
}

export const properties: Property[] = [
  { id: 'prop1', name: 'Sunset Villa Resort', location: 'Bali, Indonesia' },
  { id: 'prop2', name: 'Mountain Peak Lodge', location: 'Aspen, Colorado' },
  { id: 'prop3', name: 'Ocean View Hotel', location: 'Miami, Florida' },
  { id: 'prop4', name: 'Downtown Business Suites', location: 'New York, NY' },
  { id: 'prop5', name: 'Garden Paradise Inn', location: 'Kyoto, Japan' },
  { id: 'prop6', name: 'Desert Oasis Resort', location: 'Dubai, UAE' },
  { id: 'prop7', name: 'Lake House Retreat', location: 'Lake Tahoe, California' },
];

export const validCredentials: Credentials[] = [
  { email: 'superadmin@pms.com', password: 'admin123', role: 'super_admin' },
  { email: 'manager@pms.com', password: 'manager123', role: 'general_manager' },
  { email: 'reservations@pms.com', password: 'reservations123', role: 'reservation_manager' },
  { email: 'owner@pms.com', password: 'owner123', role: 'owner' },
  { email: 'staff@pms.com', password: 'staff123', role: 'staff' },
];

const generateUsers = (): User[] => {
  const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Christopher', 'Karen', 'Daniel', 'Nancy', 'Matthew', 'Lisa'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris'];
  const roles: UserRole[] = ['super_admin', 'general_manager', 'reservation_manager', 'owner', 'staff'];
  const colors = ['#8B5CF6', '#3B82F6', '#14B8A6', '#22C55E', '#64748B', '#EC4899', '#F59E0B', '#EF4444'];

  return Array.from({ length: 25 }, (_, i) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const role = i === 0 ? 'super_admin' : roles[Math.floor(Math.random() * roles.length)];
    const status = Math.random() > 0.2 ? 'active' : 'inactive';
    
    const propertiesCount = ['general_manager', 'reservation_manager', 'staff'].includes(role) 
      ? Math.floor(Math.random() * 3) + 1 
      : 0;
    
    const assignedProperties = Array.from({ length: propertiesCount }, () => 
      properties[Math.floor(Math.random() * properties.length)].id
    );

    return {
      id: `user-${i + 1}`,
      fullName: `${firstName} ${lastName}`,
      email: i === 0 ? 'superadmin@pms.com' : `${firstName.toLowerCase()}.${lastName.toLowerCase()}@pms.com`,
      phone: `+1 ${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 900 + 100)}-${Math.floor(Math.random() * 9000 + 1000)}`,
      role,
      status,
      avatar: `${firstName[0]}${lastName[0]}`,
      avatarColor: colors[Math.floor(Math.random() * colors.length)],
      createdDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastLogin: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      passwordChangedDate: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      assignedProperties,
    };
  });
};

export let users: User[] = generateUsers();

export const addUser = (user: User) => {
  users = [...users, user];
};

export const updateUser = (id: string, updates: Partial<User>) => {
  users = users.map(user => user.id === id ? { ...user, ...updates } : user);
};

export const deleteUser = (id: string) => {
  users = users.filter(user => user.id !== id);
};

export const getRoleLabel = (role: UserRole): string => {
  const labels: Record<UserRole, string> = {
    super_admin: 'Super Admin',
    general_manager: 'General Manager',
    reservation_manager: 'Reservation Manager',
    owner: 'Owner',
    staff: 'Staff',
  };
  return labels[role];
};

export const getRoleColor = (role: UserRole): string => {
  const colors: Record<UserRole, string> = {
    super_admin: 'bg-role-super-admin',
    general_manager: 'bg-role-general-manager',
    reservation_manager: 'bg-role-reservation-manager',
    owner: 'bg-role-owner',
    staff: 'bg-role-staff',
  };
  return colors[role];
};
