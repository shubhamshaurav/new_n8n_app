import { notFound } from 'next/navigation';
import { mockModules, mockUsers } from '@/lib/mock-data';
import { ModuleRenderer } from '@/components/dashboard/module-renderer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { interpretModuleAccessRights } from '@/ai/flows/interpret-module-access-rights';

// This is a placeholder for getting the current user.
// In a real app, you'd get this from your auth session.
const getCurrentUser = () => {
  return mockUsers.find(u => u.email === 'alice.j@example.com');
}

export default async function ModulePage({ params }: { params: { moduleId: string } }) {
  const module = mockModules.find((m) => m.id === params.moduleId);
  const user = getCurrentUser();

  if (!module || !user) {
    notFound();
  }

  const accessCheckResult = await interpretModuleAccessRights({
    userRole: user.role,
    subscriptionStatus: user.subscriptionStatus,
    moduleInputSchema: module.inputSchema,
    moduleOutputSchema: module.outputSchema,
  });

  if (!accessCheckResult.accessGranted) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Access Denied</CardTitle>
          <CardDescription>You do not have permission to access this module.</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Reason</AlertTitle>
            <AlertDescription>
              {accessCheckResult.reason}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return <ModuleRenderer module={module} />;
}
