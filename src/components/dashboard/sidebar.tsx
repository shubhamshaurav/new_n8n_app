'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as LucideIcons from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { mockModules } from '@/lib/mock-data';
import { ScrollArea } from '@/components/ui/scroll-area';

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const sidebarModules = mockModules.sort((a, b) => a.order - b.order);

  const isAdmin = user?.role === 'admin';

  const adminNavItems = [
    { href: '/admin/dashboard', icon: 'LayoutDashboard', label: 'Dashboard' },
    { href: '/admin/users', icon: 'Users', label: 'Users' },
    { href: '/admin/modules', icon: 'Box', label: 'Modules' },
    { href: '/admin/subscriptions', icon: 'CreditCard', label: 'Subscriptions' },
    { href: '/admin/settings', icon: 'Settings', label: 'Settings' },
  ];

  const getIcon = (name: keyof typeof LucideIcons) => {
    const Icon = LucideIcons[name] as LucideIcons.LucideIcon;
    return Icon ? <Icon className="h-5 w-5" /> : null;
  };

  const isActive = (href: string) => {
    if (href === '/admin/modules') {
      return pathname.startsWith('/admin/modules');
    }
    return pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
      <TooltipProvider>
        {/* Top section: Logo and Home */}
        <nav className="flex flex-col items-center gap-4 px-2 py-4">
          <Link
            href="/dashboard"
            className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
          >
            <LucideIcons.MountainIcon className="h-4 w-4 transition-all group-hover:scale-110" />
            <span className="sr-only">SaaSForge</span>
          </Link>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/dashboard"
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:h-8 md:w-8',
                  isActive('/dashboard') && !pathname.includes('/dashboard/module')
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {getIcon('Home')}
                <span className="sr-only">Dashboard</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Dashboard</TooltipContent>
          </Tooltip>
        </nav>

        {/* Middle section: Scrollable modules */}
        <ScrollArea className="flex-grow">
          <nav className="flex flex-col items-center gap-4 px-2 py-4">
            {sidebarModules.map((mod) => (
              <Tooltip key={mod.id}>
                <TooltipTrigger asChild>
                  <Link
                    href={`/dashboard/module/${mod.id}`}
                    className={cn(
                      'flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:h-8 md:w-8',
                      isActive(`/dashboard/module/${mod.id}`)
                        ? 'bg-accent text-accent-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {getIcon(mod.icon)}
                    <span className="sr-only">{mod.name}</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">{mod.name}</TooltipContent>
              </Tooltip>
            ))}
            
            {isAdmin && (
              <>
                <Separator className="my-2" />
                  {adminNavItems.map((item) => (
                    <Tooltip key={item.href}>
                      <TooltipTrigger asChild>
                        <Link
                          href={item.href}
                          className={cn(
                            'flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:h-8 md:w-8',
                            isActive(item.href)
                              ? 'bg-accent text-accent-foreground'
                              : 'text-muted-foreground hover:text-foreground'
                          )}
                        >
                          {getIcon(item.icon as keyof typeof LucideIcons)}
                          <span className="sr-only">{item.label}</span>
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="right">{item.label}</TooltipContent>
                    </Tooltip>
                  ))}
              </>
            )}
          </nav>
        </ScrollArea>
        
        {/* Bottom section: Account */}
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 py-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/account"
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:h-8 md:w-8',
                  isActive('/account')
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {getIcon('User')}
                <span className="sr-only">Account</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">Account</TooltipContent>
          </Tooltip>
        </nav>
      </TooltipProvider>
    </aside>
  );
}
