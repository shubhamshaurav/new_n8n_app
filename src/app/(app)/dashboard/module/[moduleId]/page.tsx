'use client';

import { notFound } from 'next/navigation';
import { mockModules, mockSavedResults } from '@/lib/mock-data';
import { ModuleRenderer } from '@/components/dashboard/module-renderer';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Loader2, AlertCircle, Trash2, RotateCw, History } from 'lucide-react';
import { interpretModuleAccessRights } from '@/ai/flows/interpret-module-access-rights';
import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type AccessState = {
  loading: boolean;
  accessGranted: boolean;
  reason: string;
  error?: string | null;
};

export default function ModulePage({ params }: { params: { moduleId: string } }) {
  const { user } = useAuth();
  const { moduleId } = params;
  const module = mockModules.find((m) => m.id === moduleId);
  const [accessState, setAccessState] = useState<AccessState>({
    loading: true,
    accessGranted: false,
    reason: '',
    error: null,
  });

  // In a real app, you would filter results by the logged-in user's ID
  // Here we also filter by module ID
  const userResults = mockSavedResults.filter((r) => r.moduleId === moduleId && (r.userId === user?.id || true));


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

  return (
    <div className="space-y-6">
      <ModuleRenderer module={module} />

      {userResults.length > 0 && (
        <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
                <AccordionTrigger>
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <History className="h-5 w-5" />
                        <span>{`View ${userResults.length} Saved Result(s)`}</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                     <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 pt-4">
                        {userResults.map((result) => (
                            <Card key={result.id} className="flex flex-col">
                            <CardHeader>
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                    <CardTitle className="text-lg">Result</CardTitle>
                                    <CardDescription>
                                        Saved {formatDistanceToNow(new Date(result.savedAt), { addSuffix: true })}
                                    </CardDescription>
                                    </div>
                                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="flex-grow space-y-2">
                                {Object.entries(result.data).map(([key, value]) => (
                                    <div key={key} className="text-sm">
                                        <span className="font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1')}: </span>
                                        <span className="text-muted-foreground">{String(value)}</span>
                                    </div>
                                ))}
                            </CardContent>
                            <CardFooter>
                                <Button variant="secondary" className="w-full" asChild>
                                    <Link href={`/dashboard/module/${result.moduleId}`}>
                                        <RotateCw className="mr-2 h-4 w-4" />
                                        Run Again
                                    </Link>
                                </Button>
                            </CardFooter>
                            </Card>
                        ))}
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
      )}
    </div>
  );
}
