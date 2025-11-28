'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '@/hooks/use-auth';
import { mockModules } from '@/lib/mock-data';
import * as LucideIcons from 'lucide-react';
import { ArrowRight, PlusCircle } from 'lucide-react';
import { SubscriptionAlert } from '@/components/dashboard/subscription-alert';
import { AddModuleForm } from './add-module-form';
import type { Module } from '@/lib/types';

export default function Dashboard() {
  const { user } = useAuth();
  const [modules, setModules] = useState<Module[]>(mockModules);
  const [isAddModuleDialogOpen, setAddModuleDialogOpen] = useState(false);

  const getIcon = (name: keyof typeof LucideIcons, props: any) => {
    const Icon = LucideIcons[name] as LucideIcons.LucideIcon;
    return Icon ? <Icon {...props} /> : null;
  };

  const handleModuleAdded = (newModule: Module) => {
    setModules(currentModules => [...currentModules, newModule]);
  };

  const sortedModules = modules.sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {user?.fullName?.split(' ')[0]}!
          </h1>
          <p className="text-muted-foreground">
            Here are the tools available for you.
          </p>
        </div>
        <Dialog open={isAddModuleDialogOpen} onOpenChange={setAddModuleDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Module
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Module</DialogTitle>
            </DialogHeader>
            <AddModuleForm onModuleAdded={handleModuleAdded} onDialogClose={() => setAddModuleDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <SubscriptionAlert />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sortedModules.map((mod: Module) => (
          <Card key={mod.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-4">
                {getIcon(mod.icon as keyof typeof LucideIcons, {
                  className: 'h-8 w-8 text-muted-foreground',
                })}
                <div className="flex-1">
                  <CardTitle>{mod.name}</CardTitle>
                  <CardDescription>
                    {mod.description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">
                Click to open and run this module.
              </p>
            </CardContent>
            <div className="flex items-center p-6 pt-0">
              <Link
                href={`/dashboard/module/${mod.id}`}
                className="w-full"
              >
                <Button className="w-full">
                  Open Module
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
