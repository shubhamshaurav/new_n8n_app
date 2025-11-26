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
  if (typeof window !== 'undefined') {
    const sessionUserEmail = sessionStorage.getItem('user_email');
     if (sessionUserEmail) {
      return mockUsers.find(u => u.email === sessionUserEmail);
    }
  }
  // Fallback for server-side rendering if needed, though this page will be client-rendered.
  return mockUsers.find(u => u.email === 'alice.j@example.com');
}

export default async function ModulePage({ params }: { params: { moduleId: string } }) {
  const module = mockModules.find((m) => m.id === params.moduleId);
  const user = getCurrentUser();

  if (!module || !user) {
    notFound();
  }

  // This check is now redundant if the dashboard already filters,
  // but it's good for defense-in-depth if a user navigates directly.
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
