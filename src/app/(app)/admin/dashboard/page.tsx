import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, CreditCard, Activity, ArrowUpRight, PlusCircle, Box, UserPlus } from 'lucide-react'
import Link from 'next/link'
import { mockActivity } from '@/lib/mock-data'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { formatDistanceToNow } from 'date-fns'

const stats = [
  { title: 'Total Users', value: '1,254', change: '+12.5%', icon: Users },
  { title: 'Active Subscribers', value: '389', change: '+8.2%', icon: CreditCard },
  { title: 'Trial Users', value: '78', change: '-2.1%', icon: Activity },
  { title: 'Suspended Users', value: '12', change: '+1.0%', icon: Users },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            A quick overview of your application&apos;s status.
          </p>
        </div>
        <div className="flex gap-2">
            <Button asChild>
                <Link href="/admin/modules/new"><PlusCircle className="mr-2 h-4 w-4"/> New Module</Link>
            </Button>
            <Button variant="outline" asChild>
                <Link href="/admin/users"><UserPlus className="mr-2 h-4 w-4"/>Add User</Link>
            </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <ArrowUpRight className={`h-4 w-4 mr-1 ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500 transform rotate-90'}`} />
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>A log of recent user and system events.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockActivity.map((event) => (
                  <div key={event.id} className="flex items-center gap-4">
                    <Avatar className="h-9 w-9">
                        <AvatarImage src={event.user.avatar} />
                        <AvatarFallback>{event.user.fullName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                        <p className="text-sm">
                            <span className="font-semibold">{event.user.fullName}</span> {event.action}{' '}
                            {event.target && <span className="font-semibold">{event.target}</span>}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(event.createdAt), { addSuffix: true })}
                        </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Module Usage</CardTitle>
                <CardDescription>Most frequently used modules.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Box className="h-4 w-4 text-muted-foreground" />
                            <span>User Lookup</span>
                        </div>
                        <span className="font-semibold">3,402 runs</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <Box className="h-4 w-4 text-muted-foreground" />
                            <span>API Trigger</span>
                        </div>
                        <span className="font-semibold">1,895 runs</span>
                    </div>
                </div>
            </CardContent>
        </Card>
      </div>

    </div>
  )
}
