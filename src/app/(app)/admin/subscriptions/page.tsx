'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { DataTable } from '@/app/(app)/admin/users/data-table'
import { mockSubscriptions } from '@/lib/mock-data'
import { type ColumnDef } from '@tanstack/react-table'
import type { Subscription } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { MoreHorizontal } from 'lucide-react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

const columns: ColumnDef<Subscription>[] = [
    {
        accessorKey: 'user',
        header: 'User',
        cell: ({ row }) => {
            const user = row.original.user;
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
        filterFn: (row, id, value) => {
            return (row.original.user.email as string).includes(value) || (row.original.user.fullName as string).includes(value);
        }
    },
    {
        accessorKey: 'plan',
        header: 'Plan',
        cell: ({row}) => <Badge variant="outline" className="capitalize">{row.original.plan}</Badge>
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({row}) => {
            const status = row.original.status;
            const variant: "default" | "secondary" | "destructive" | "outline" = 
            status === 'active' || status === 'trialing' ? 'default' :
            status === 'expired' || status === 'cancelled' ? 'secondary' : 'destructive'
            return <Badge variant={variant} className="capitalize">{status.replace('_', ' ')}</Badge>
        }
    },
    {
        accessorKey: 'lastPaymentDate',
        header: 'Last Payment'
    },
    {
        accessorKey: 'amount',
        header: 'Amount',
        cell: ({row}) => `$${row.original.amount}`
    },
    {
        id: 'actions',
        cell: () => (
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
            <DropdownMenuContent align="end">
              <DropdownMenuItem>View Billing History</DropdownMenuItem>
              <DropdownMenuItem>Manual Activation</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
    }
]

export default function SubscriptionManagementPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Subscription Management</CardTitle>
        <CardDescription>
          View and manage all user subscriptions and billing history.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <DataTable 
            columns={columns} 
            data={mockSubscriptions} 
            filterColumn="user"
            filterPlaceholder="Filter by user email or name..."
        />
      </CardContent>
    </Card>
  )
}
