'use client';

import { notFound } from 'next/navigation';
import { mockModules, mockSavedResults } from '@/lib/mock-data';
import { ModuleRenderer } from '@/components/dashboard/module-renderer';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Loader2, AlertCircle, Trash2, RotateCw, History } from 'lucide-react';
import { useEffect, useState, useCallback } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Module } from '@/lib/types';

type AccessState = {
  loading: boolean;
  accessGranted: boolean;
  reason: string;
  error?: string | null;
};

export default function ModuleClientPage({ module }: { module: Module }) {
  const { user } = useAuth();
  const [accessState, setAccessState] = useState<AccessState>({
    loading: true,
    accessGranted: false,
    reason: '',
    error: null,
  });

  const userResults = mockSavedResults.filter((r) => r.moduleId === module.id && (r.userId === user?.id || true));

  const checkAccess = useCallback(() => {
    if (!user) {
      setAccessState({ loading: false, accessGranted: false, reason: 'User not found.', error: null });
      return;
    }
    
    // Simplified client-side access control
    const isSubscriptionActive = user.subscriptionStatus === 'active' || user.subscriptionStatus === 'trialing';
    
    if (isSubscriptionActive) {
        setAccessState({
            loading: false,
            accessGranted: true,
            reason: 'Access granted based on active subscription.',
            error: null,
        });
    } else {
        setAccessState({
            loading: false,
            accessGranted: false,
            reason: `Your subscription is ${user.subscriptionStatus}. An active subscription is required to access modules.`,
            error: null,
        });
    }
  }, [user]);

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
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <ModuleRenderer module={module} />
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
                <History className="h-6 w-6" />
                <CardTitle>Saved Results</CardTitle>
            </div>
            <CardDescription>Previously saved outputs from this module.</CardDescription>
          </CardHeader>
          <CardContent>
            {userResults.length > 0 ? (
              <Accordion type="single" collapsible className="w-full">
                {userResults.map((result) => (
                  <AccordionItem value={`item-${result.id}`} key={result.id}>
                    <AccordionTrigger>
                      <div className="flex flex-col text-left">
                        <span className="font-semibold">Result from {formatDistanceToNow(new Date(result.savedAt), { addSuffix: true })}</span>
                        <span className="text-sm text-muted-foreground">Click to view</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <pre className="overflow-x-auto rounded-md bg-secondary p-3 font-mono text-sm">{JSON.stringify(result.data, null, 2)}</pre>
                      <div className="mt-2 flex justify-end gap-2">
                         <Button variant="outline" size="sm" disabled>Restore</Button> 
                         <Button variant="destructive" size="sm" disabled>Delete</Button> 
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <p className="text-center text-muted-foreground">No saved results yet.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
