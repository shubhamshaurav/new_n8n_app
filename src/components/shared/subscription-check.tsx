'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function SubscriptionCheck({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();

  // Immediately grant access if the user is an admin.
  if (user?.role === 'admin') {
    return <>{children}</>;
  }

  useEffect(() => {
    if (user) {
      const isSubscriptionActive = 
        (user.subscriptionStatus === 'active' || user.subscriptionStatus === 'trialing') && 
        user.subscriptionEndDate && new Date(user.subscriptionEndDate) > new Date();

      if (!isSubscriptionActive) {
        router.push('/account');
      }
    }
  }, [user, router]);

  const isBlocked = !user || 
      !user.subscriptionEndDate || 
      (new Date(user.subscriptionEndDate) < new Date() && 
      (user.subscriptionStatus !== 'active' && user.subscriptionStatus !== 'trialing'));

  if (isBlocked) {
    return (
        <div className="flex items-center justify-center h-screen">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Subscription Required</CardTitle>
                    <CardDescription>
                        Your subscription is inactive or has expired. Please update your plan to continue.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                        To access your dashboard, you need an active subscription. 
                        Please choose a plan to continue.
                    </p>
                </CardContent>
                <CardFooter>
                    <Link href="/account" passHref className="w-full">
                        <Button asChild className="w-full">
                           <span>Choose a Plan</span>
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
  }

  return <>{children}</>;
}
