'use client';

import type { Module } from '@/lib/types';
import * as LucideIcons from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
  } from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

interface ModuleListProps {
  modules: Module[];
}

export function ModuleList({ modules: initialModules }: ModuleListProps) {
  const [modules, setModules] = useState<Module[]>(initialModules);
  const { toast } = useToast();

  const getIcon = (name: keyof typeof LucideIcons, props: any) => {
    const Icon = LucideIcons[name] as LucideIcons.LucideIcon;
    return Icon ? <Icon {...props} /> : null;
  };
  
  const handleDelete = (moduleId: string) => {
    // In a real app, this would be an API call
    setModules(modules.filter(m => m.id !== moduleId));
    toast({
        title: "Module Deleted",
        description: "The module has been successfully deleted.",
    })
  }

  const sortedModules = modules.sort((a,b) => a.order - b.order);

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px]">Icon</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedModules.map((module) => (
            <TableRow key={module.id}>
              <TableCell>
                {getIcon(module.icon, { className: 'h-5 w-5 text-muted-foreground' })}
              </TableCell>
              <TableCell className="font-medium">{module.name}</TableCell>
              <TableCell>
                <Badge variant="outline" className="capitalize">{module.type}</Badge>
              </TableCell>
              <TableCell>
                {new Date(module.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell>
                <AlertDialog>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
                        >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild><Link href={`/admin/modules/edit/${module.id}`}>Edit</Link></DropdownMenuItem>
                            <DropdownMenuItem asChild><Link href={`/dashboard/module/${module.id}`} target="_blank">Preview</Link></DropdownMenuItem>
                            <DropdownMenuItem asChild><Link href={`/admin/modules/install/${module.id}`}>Install</Link></DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <AlertDialogTrigger asChild>
                                <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">Delete</DropdownMenuItem>
                            </AlertDialogTrigger>
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete the module.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(module.id)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
