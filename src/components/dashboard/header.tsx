'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import * as LucideIcons from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { mockModules } from '@/lib/mock-data';

export function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const getIcon = (name: keyof typeof LucideIcons) => {
    const Icon = LucideIcons[name] as LucideIcons.LucideIcon;
    return Icon ? <Icon className="h-5 w-5" /> : null;
  };
  
  const generateBreadcrumbs = () => {
    const segments = pathname.split('/').filter(Boolean);
    
    // Find module name if on a module page
    let moduleName = '';
    if (segments.length > 0 && segments[0] === 'dashboard' && segments[1] === 'module' && segments[2]) {
        const module = mockModules.find(m => m.id === segments[2]);
        if (module) moduleName = module.name;
    }

    return (
      <Breadcrumb className="hidden md:flex">
        <BreadcrumbList>
          {segments.length > 0 && (
             <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/dashboard">Dashboard</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
          )}
         
          {segments.map((segment, index) => {
            if (segment === 'dashboard' && index === 0 && segments.length > 1) return null;
            let currentPath = `/${segments.slice(0, index + 1).join('/')}`;
            const isLast = index === segments.length - 1;
            let name = segment.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
            
            if (segment === 'module' && moduleName) {
              return null; // Don't show the 'module' segment itself
            }
            if (segments[index-1] === 'module' && moduleName) {
              name = moduleName; // Replace ID with module name
            }
            // Don't create a link for the ID part of the URL
            if (segments[index-1] === 'module' && !isLast) {
              return null;
            }


            return (
              <React.Fragment key={currentPath}>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage>{name}</BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink asChild>
                      <Link href={currentPath}>{name}</Link>
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    );
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <LucideIcons.PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="/dashboard"
              className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
            >
              <LucideIcons.MountainIcon className="h-5 w-5 transition-all group-hover:scale-110" />
              <span className="sr-only">SaaSForge</span>
            </Link>
            <Link href="/dashboard" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
              {getIcon('Home')}
              Dashboard
            </Link>
            {mockModules.map((mod) => (
              <Link key={mod.id} href={`/dashboard/module/${mod.id}`} className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                  {getIcon(mod.icon)}
                  {mod.name}
              </Link>
            ))}
            <Link href="/dashboard/saved-results" className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground">
                {getIcon('Bookmark')}
                Saved Results
            </Link>
            {user?.role === 'admin' && (
                 <Link href="/admin/dashboard" className="flex items-center gap-4 px-2.5 font-semibold text-foreground">
                    {getIcon('Shield')}
                    Admin Panel
                </Link>
            )}
          </nav>
        </SheetContent>
      </Sheet>
      
      {generateBreadcrumbs()}

      <div className="relative ml-auto flex-1 md:grow-0">
        {/* Search could go here */}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="overflow-hidden rounded-full"
          >
            <Avatar>
              <AvatarImage src={user?.avatar} alt={user?.fullName} />
              <AvatarFallback>{user?.fullName?.charAt(0)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/account">Profile & Subscription</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/admin/settings">Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={logout}>Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
