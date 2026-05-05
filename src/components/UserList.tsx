import React from 'react';
import { User } from '../types/user';
import { UserCard } from './UserCard';
import { SkeletonCard } from './SkeletonCard';

interface UserListProps {
  users: User[];
  isLoading: boolean;
  skeletonCount?: number;
}

export const UserList: React.FC<UserListProps> = ({ 
  users, 
  isLoading, 
  skeletonCount = 6 
}) => {
  if (isLoading) {
    return (
      <div className="user-grid">
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="state-message">
        <h3>No users found</h3>
        <p>Try adjusting your search or reloading the page.</p>
      </div>
    );
  }

  return (
    <div className="user-grid">
      {users.map((user) => (
        <UserCard key={user.login.uuid} user={user} />
      ))}
    </div>
  );
};
