'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockSavedResults, mockModules } from '@/lib/mock-data';
import { useAuth } from '@/hooks/use-auth';
import * as LucideIcons from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';

export default function SavedResultsPage() {
  const { user } = useAuth();
  // In a real app, you would filter results by the logged-in user's ID
  const userResults = mockSavedResults.filter((r) => r.userId === user?.id || true);

  const getModuleIcon = (moduleId: string) => {
    const module = mockModules.find(m => m.id === moduleId);
    if (!module) return <LucideIcons.Box className="h-6 w-6 text-muted-foreground" />;
    const Icon = LucideIcons[module.icon as keyof typeof LucideIcons] || LucideIcons.Box;
    return <Icon className="h-6 w-6 text-muted-foreground" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Saved Results</h1>
        <p className="text-muted-foreground">
          Review the outputs you have previously saved from modules.
        </p>
      </div>

      {userResults.length === 0 ? (
        <Card>
            <CardContent className="p-6 text-center text-muted-foreground">
                You haven&apos;t saved any results yet.
            </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {userResults.map((result) => (
            <Card key={result.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {getModuleIcon(result.moduleId)}
                    <div>
                      <CardTitle>{result.moduleName}</CardTitle>
                      <CardDescription>
                        Saved {formatDistanceToNow(new Date(result.savedAt), { addSuffix: true })}
                      </CardDescription>
                    </div>
                  </div>
                   <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                       <LucideIcons.Trash2 className="h-4 w-4" />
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
                        <LucideIcons.RotateCw className="mr-2 h-4 w-4" />
                        Run Again
                      </Link>
                  </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
