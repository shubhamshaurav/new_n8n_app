'use client';

import { notFound } from 'next/navigation';
import { mockModules } from '@/lib/mock-data';
import { ModuleRenderer } from '@/components/dashboard/module-renderer';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Loader2, AlertCircle } from 'lucide-react';
import { interpretModuleAccessRights } from '@/ai/flows/interpret-module-access-rights';
import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';

type AccessState = {
  loading: boolean;
  accessGranted: boolean;
  reason: string;
  error?: string | null;
};

export default function ModulePage({ params }: { params: { moduleId: string } }) {
  const { moduleId } = params;
  const { user } = useAuth();
  const module = mockModules.find((m) => m.id === moduleId);
  const [accessState, setAccessState] = useState<AccessState>({
    loading: true,
    accessGranted: false,
    reason: '',
    error: null,
  });

  const checkAccess = useCallback(async () => {
    if (!module || !user) {
      setAccessState({ loading: false, accessGranted: false, reason: 'Module or user not found.', error: null });
      return;
    }
    
    setAccessState(s => ({ ...s, loading: true, error: null }));

    try {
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
        error: null,
      });
    } catch (error: any) {
        let errorMessage = 'An unexpected error occurred.';
        if (error.message.includes('503 Service Unavailable') || error.message.includes('overloaded')) {
            errorMessage = 'The authorization service is temporarily overloaded. Please try again in a moment.';
        } else if (error.message.includes('429 Too Many Requests')) {
            errorMessage = 'Too many requests. Please wait a bit before trying again.';
        }
      setAccessState({
        loading: false,
        accessGranted: false,
        reason: 'Failed to communicate with authorization service.',
        error: errorMessage,
      });
    }
  }, [user, module]);


  useEffect(() => {
    if(user && module) {
      checkAccess();
    }
  }, [user, module, checkAccess]);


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

  if (accessState.error) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Permission Check Failed</CardTitle>
          <CardDescription>Could not verify your access for this module.</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              {accessState.error}
            </AlertDescription>
          </Alert>
        </CardContent>
        <CardFooter>
            <Button onClick={checkAccess}>Retry</Button>
        </CardFooter>
      </Card>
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
