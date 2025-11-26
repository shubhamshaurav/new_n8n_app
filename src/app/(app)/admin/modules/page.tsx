import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ModuleList } from '@/components/admin/modules/module-list';
import { PlusCircle } from 'lucide-react';
import { mockModules } from '@/lib/mock-data';

export default function ModuleManagementPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Module Management</CardTitle>
            <CardDescription>
              Create, edit, and manage dynamic modules for your users.
            </CardDescription>
          </div>
          <Button asChild>
            <Link href="/admin/modules/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Module
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ModuleList modules={mockModules} />
      </CardContent>
    </Card>
  );
}
