'use client';

import { Row } from '@tanstack/react-table';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { MoreHorizontal } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { User } from '@/lib/types';
import Link from 'next/link';

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
  onUserUpdate: (updatedUser: User) => void;
  onUserDelete: (userId: string) => void;
}

export function DataTableRowActions<TData>({
  row,
  onUserUpdate,
  onUserDelete,
}: DataTableRowActionsProps<TData>) {
  const user = row.original as User;
  const { toast } = useToast();

  const handleResetPassword = () => {
    // Simulate API call
    toast({
      title: 'Password Reset Sent',
      description: `An email has been sent to ${user.email} with reset instructions.`,
    });
  };

  const handleToggleSuspend = () => {
    const newStatus = user.status === 'active' ? 'suspended' : 'active';
    onUserUpdate({ ...user, status: newStatus });
    toast({
      title: `User ${newStatus === 'active' ? 'Unsuspended' : 'Suspended'}`,
      description: `${user.fullName} has been ${newStatus === 'active' ? 'reactivated' : 'suspended'}.`,
    });
  };

  const handleDelete = () => {
    onUserDelete(user.id);
    toast({
        title: "User Deleted",
        description: `${user.fullName} has been permanently deleted.`,
        variant: 'destructive',
    })
  }

  return (
    <AlertDialog>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
          >
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          <DropdownMenuItem>Edit User</DropdownMenuItem>
          <DropdownMenuItem onClick={handleResetPassword}>Reset Password</DropdownMenuItem>
          <DropdownMenuItem>View Activity</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleToggleSuspend}>
            {user.status === 'active' ? 'Suspend User' : 'Unsuspend User'}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <AlertDialogTrigger asChild>
            <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">Delete User</DropdownMenuItem>
          </AlertDialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialogContent>
        <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the user account for {user.fullName}.
            </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete User</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
