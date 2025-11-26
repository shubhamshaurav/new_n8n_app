'use client';

import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { mockModules } from '@/lib/mock-data';
import * as LucideIcons from 'lucide-react';
import { ArrowRight, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { interpretModuleAccessRights } from '@/ai/flows/interpret-module-access-rights';
import type { Module } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { SubscriptionAlert } from '@/components/dashboard/subscription-alert';

type ModuleWithAccess = Module & {
  accessGranted: boolean;
  reason?: string;
};

export default function Dashboard() {
  const { user } = useAuth();
  const [modules, setModules] = useState<ModuleWithAccess[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAllModuleAccess() {
      if (!user) return;
      setLoading(true);
      const modulesWithAccess: ModuleWithAccess[] = [];
      // Using a for...of loop to run promises sequentially to avoid rate-limiting
      for (const module of mockModules) {
        const result = await interpretModuleAccessRights({
          userRole: user.role,
          subscriptionStatus: user.subscriptionStatus,
          moduleInputSchema: module.inputSchema,
          moduleOutputSchema: module.outputSchema,
        });
        modulesWithAccess.push({
          ...module,
          accessGranted: result.accessGranted,
          reason: result.reason,
        });
      }

      setModules(modulesWithAccess.sort((a, b) => a.order - b.order));
      setLoading(false);
    }

    checkAllModuleAccess();
  }, [user]);

  const getIcon = (name: keyof typeof LucideIcons, props: any) => {
    const Icon = LucideIcons[name] as LucideIcons.LucideIcon;
    return Icon ? <Icon {...props} /> : null;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user?.fullName?.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground">
          Here are the tools available for you.
        </p>
      </div>

      <SubscriptionAlert />

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Skeleton className="h-8 w-8" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-3/5" />
                    <Skeleton className="h-4 w-4/5" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map(mod => (
            <Card key={mod.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                  {getIcon(mod.icon, {
                    className: 'h-8 w-8 text-muted-foreground',
                  })}
                  <div className="flex-1">
                    <CardTitle>{mod.name}</CardTitle>
                    <CardDescription>
                      Dynamic module for various actions.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                {!mod.accessGranted && (
                  <Alert variant="destructive" className="h-full">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Access Denied</AlertTitle>
                    <AlertDescription>{mod.reason}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
              <div className="flex items-center p-6 pt-0">
                <Link
                  href={`/dashboard/module/${mod.id}`}
                  className="w-full"
                  aria-disabled={!mod.accessGranted}
                  onClick={(e) => !mod.accessGranted && e.preventDefault()}
                >
                  <Button className="w-full" disabled={!mod.accessGranted}>
                    Open Module
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
