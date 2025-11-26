'use client'

import { ColumnDef } from '@tanstack/react-table'
import { User } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableRowActions } from './data-table-row-actions'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ArrowUpDown } from 'lucide-react'

export const columns: ColumnDef<User>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'fullName',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          User
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const user = row.original
      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar} alt={user.fullName} />
            <AvatarFallback>{user.fullName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium">{user.fullName}</span>
            <span className="text-xs text-muted-foreground">{user.email}</span>
          </div>
        </div>
      )
    },
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'companyName',
    header: 'Company',
  },
  {
    accessorKey: 'role',
    header: 'Role',
    cell: ({ row }) => {
      const role = row.getValue('role') as string;
      return <Badge variant={role === 'admin' ? 'default' : 'secondary'} className="capitalize">{role}</Badge>
    }
  },
  {
    accessorKey: 'subscriptionStatus',
    header: 'Subscription',
    cell: ({ row }) => {
        const status = row.original.subscriptionStatus;
        const variant: "default" | "secondary" | "destructive" | "outline" = 
            status === 'active' || status === 'trialing' ? 'default' :
            status === 'expired' || status === 'cancelled' ? 'secondary' : 'destructive'
        return <Badge variant={variant} className="capitalize">{status.replace('_', ' ')}</Badge>
    }
  },
    {
    accessorKey: 'subscriptionEndDate',
    header: 'Subscription End',
    cell: ({ row }) => {
        const date = row.getValue('subscriptionEndDate');
        return date ? <span>{new Date(date as string).toLocaleDateString()}</span> : <span>N/A</span>;
    }
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
        const status = row.original.status;
        return <Badge variant={status === 'active' ? 'outline' : 'destructive'} className="capitalize">{status}</Badge>
    }
  },
  {
    accessorKey: 'lastLogin',
    header: 'Last Login',
    cell: ({ row }) => {
        return <span>{new Date(row.getValue('lastLogin')).toLocaleDateString()}</span>
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => <DataTableRowActions row={row} />,
  },
]
