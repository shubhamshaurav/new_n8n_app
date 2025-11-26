'use client';

import { notFound } from 'next/navigation';
import { mockModules, mockUsers } from '@/lib/mock-data';
import { ModuleRenderer } from '@/components/dashboard/module-renderer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Loader2 } from 'lucide-react';
import { interpretModuleAccessRights } from '@/ai/flows/interpret-module-access-rights';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';

type AccessState = {
  loading: boolean;
  accessGranted: boolean;
  reason: string;
};

export default function ModulePage({ params }: { params: { moduleId: string } }) {
  const { user } = useAuth();
  const module = mockModules.find((m) => m.id === params.moduleId);
  const [accessState, setAccessState] = useState<AccessState>({
    loading: true,
    accessGranted: false,
    reason: '',
  });

  useEffect(() => {
    async function checkAccess() {
      if (!module || !user) {
        setAccessState({ loading: false, accessGranted: false, reason: 'Module or user not found.' });
        return;
      }

      const accessCheckResult = await interpretModuleAccessRights({
        userRole: user.role,
        subscriptionStatus: user.subscriptionStatus,
        moduleInputSchema: module.inputSchema,
        moduleOutputSchema: module.outputSchema,
      });

      setAccessState({
        loading: false,
        accessGranted: accessCheckResult.accessGranted,
        reason: accessCheckResult.reason,
      });
    }

    if(user && module) {
      checkAccess();
    }
  }, [user, module]);


  if (!module) {
    notFound();
  }

  if (accessState.loading) {
    return (
      <div className="flex items-center justify-center p-8 text-muted-foreground">
        <Loader2 className="mr-4 h-6 w-6 animate-spin" />
        <span>Checking permissions...</span>
      </div>
    );
  }

  if (!accessState.accessGranted) {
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
              {accessState.reason}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return <ModuleRenderer module={module} />;
}
