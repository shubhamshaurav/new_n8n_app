'use client';

import { useState, useMemo } from 'react';
import { DataTable } from './data-table'
import { columns as initialColumns } from './columns'
import { mockUsers as initialMockUsers } from '@/lib/mock-data'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import type { User } from '@/lib/types';
import { DataTableRowActions } from './data-table-row-actions';
import { ColumnDef } from '@tanstack/react-table';

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>(initialMockUsers);

  const handleUserUpdate = (updatedUser: User) => {
    setUsers(currentUsers => currentUsers.map(u => u.id === updatedUser.id ? updatedUser : u));
  }

  const handleUserDelete = (userId: string) => {
    setUsers(currentUsers => currentUsers.filter(u => u.id !== userId));
  }

  const handleUserAdded = (newUser: User) => {
    setUsers(currentUsers => [newUser, ...currentUsers]);
  }

  const columns: ColumnDef<User>[] = useMemo(() => {
    const actionColumn: ColumnDef<User> = {
      id: 'actions',
      cell: ({ row }) => (
        <DataTableRowActions 
            row={row} 
            onUserUpdate={handleUserUpdate}
            onUserDelete={handleUserDelete}
        />
      ),
    };
    
    return initialColumns.map(col => col.id === 'actions' ? actionColumn : col);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
        <CardDescription>
          View, search, and manage all users in the system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <DataTable 
          columns={columns} 
          data={users} 
          filterColumn="email"
          filterPlaceholder="Filter users by email..."
          onUserAdded={handleUserAdded}
        />
      </CardContent>
    </Card>
  )
}
