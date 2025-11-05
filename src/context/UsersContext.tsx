import { createDataContext, createDataProvider, BaseEntity } from '../utils/dataUtils';

export type UserRole = 'admin' | 'moderator' | 'user';
export type UserStatus = 'active' | 'inactive';

export interface User extends BaseEntity {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  role: UserRole;
  status: UserStatus;
  address: {
    city: string;
    state: string;
  };
  company: {
    title: string;
  };
  image: string;
}

const useUsersContext = createDataContext<User>(
  'users',
  'https://dummyjson.com/users?limit=30',
  (data) => data.users.map((u: any) => ({
    id: u.id,
    firstName: u.firstName,
    lastName: u.lastName,
    email: u.email,
    phone: u.phone,
    age: u.age,
    role: 'user' as UserRole,
    status: 'active' as UserStatus,
    address: {
      city: u.address?.city || 'N/A',
      state: u.address?.state || 'N/A',
    },
    company: {
      title: u.company?.title || 'N/A',
    },
    image: u.image,
  }))
);

const { Provider: UsersProvider, useData: useUsers } = createDataProvider(
  useUsersContext,
  'useUsers'
);

const useUsersWithStatus = () => {
  const context = useUsers();

  const toggleStatus = (id: number) => {
    const user = context.data.find((u: User) => u.id === id);
    if (user) {
      context.updateItem(id, {
        status: user.status === 'active' ? 'inactive' : 'active'
      });
    }
  };

  return {
    users: context.data,
    loading: context.loading,
    addUser: context.addItem,
    updateUser: context.updateItem,
    deleteUser: context.deleteItem,
    undoDelete: context.undoDelete,
    canUndo: context.canUndo,
    toggleStatus,
  };
};

export { UsersProvider, useUsersWithStatus as useUsers };
