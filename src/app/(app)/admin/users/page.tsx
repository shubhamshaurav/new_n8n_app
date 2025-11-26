import { DataTable } from './data-table'
import { columns } from './columns'
import { mockUsers } from '@/lib/mock-data'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function UserManagementPage() {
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
          data={mockUsers} 
          filterColumn="email"
          filterPlaceholder="Filter users by email..."
        />
      </CardContent>
    </Card>
  )
}
