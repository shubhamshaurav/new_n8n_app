'use client';

import { useAuth } from '@/hooks/use-auth';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { SubscriptionCard } from '@/components/shared/subscription-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockPlans } from '@/lib/mock-data';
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
import { useToast } from '@/hooks/use-toast';
import { useState, useRef } from 'react';

export default function AccountPage() {
  const { user, login } = useAuth();
  const { toast } = useToast();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [companyName, setCompanyName] = useState(user?.companyName || '');
  const [companyWebsite, setCompanyWebsite] = useState(user?.companyWebsite || '');
  const plansRef = useRef<HTMLDivElement>(null);

  if (!user) {
    return null;
  }

  const handleProfileEditToggle = () => {
    if (isEditingProfile) {
      // Here you would typically make an API call to save the data
      console.log('Saving profile:', { companyName, companyWebsite });
      toast({
        title: 'Profile Updated',
        description: 'Your company information has been saved.',
      });
      // You might want to update the user in your auth context here
    }
    setIsEditingProfile(!isEditingProfile);
  };

  const handleCancelSubscription = () => {
    // In a real app, this would trigger a backend process
    console.log('Cancelling subscription...');
    // We'll just update the mock user for demonstration
    if (user?.email) {
      // A real login function would update the backend.
      // Here it just updates the session state.
      const updatedUser = { ...user, subscriptionStatus: 'cancelled', subscriptionPlan: null };
       // This is a mock of updating the user in the session
      login(user.email);
    }
    toast({
      title: 'Subscription Cancelled',
      description: 'Your subscription has been cancelled and will not renew.',
    });
  };

  const handleChoosePlan = (planName: string) => {
    toast({
      title: 'Plan Changed!',
      description: `You have successfully subscribed to the ${planName} plan.`,
    });
     if (user?.email) {
      login(user.email);
    }
  };

  const scrollToPlans = () => {
    plansRef.current?.scrollIntoView({ behavior: 'smooth' });
  };


  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active':
      case 'trialing':
        return 'default';
      case 'expired':
      case 'cancelled':
        return 'secondary';
      case 'payment_failed':
        return 'destructive';
      default:
        return 'outline';
    }
  };

  const getPlanId = (planName: string | null) => {
    switch (planName) {
      case 'monthly':
        return 'plan_monthly';
      case 'yearly':
        return 'plan_yearly';
      case 'trial':
        return 'plan_trial';
      default:
        return null;
    }
  };

  return (
    <div className="grid gap-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
              <CardDescription>Manage your personal information.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.fullName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-semibold">{user.fullName}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyName">Company</Label>
                <Input
                  id="companyName"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  disabled={!isEditingProfile}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyWebsite">Website</Label>
                <Input
                  id="companyWebsite"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                  disabled={!isEditingProfile}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" onClick={handleProfileEditToggle}>
                {isEditingProfile ? 'Save Changes' : 'Edit Profile'}
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Subscription</CardTitle>
              <CardDescription>
                Manage your billing and subscription plan.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {user.subscriptionPlan ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between rounded-lg border p-4">
                    <div>
                      <h3 className="font-bold capitalize">
                        {user.subscriptionPlan} Plan
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Your plan is currently{' '}
                        <span className="font-semibold text-foreground capitalize">
                          {user.subscriptionStatus}
                        </span>
                        .
                      </p>
                    </div>
                    <Badge
                      variant={getStatusVariant(user.subscriptionStatus)}
                      className="capitalize"
                    >
                      {user.subscriptionStatus}
                    </Badge>
                  </div>
                  {user.subscriptionEndDate && (
                    <div className="text-sm text-muted-foreground">
                      {user.subscriptionStatus !== 'cancelled' ? 'Next billing date:' : 'Access ends on:'}{' '}
                      {new Date(user.subscriptionEndDate).toLocaleDateString()}
                    </div>
                  )}
                </div>
              ) : (
                <p>You are not subscribed to any plan.</p>
              )}
            </CardContent>
            {user.subscriptionPlan && (
              <CardFooter className="gap-2">
                <Button onClick={scrollToPlans}>Change Plan</Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive">Cancel Subscription</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will cancel your subscription. You will retain access
                        until the end of your current billing period. This action
                        cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Go Back</AlertDialogCancel>
                      <AlertDialogAction onClick={handleCancelSubscription}>
                        Confirm Cancellation
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardFooter>
            )}
          </Card>
        </div>
      </div>

      <Separator />

      <div ref={plansRef}>
        <h2 className="text-2xl font-bold tracking-tight">Available Plans</h2>
        <p className="text-muted-foreground">
          Choose the plan that's right for you.
        </p>
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockPlans.map((plan) => (
            <SubscriptionCard
              key={plan.id}
              plan={plan.name}
              price={plan.price}
              pricePeriod={plan.pricePeriod}
              description={plan.description}
              features={plan.features}
              isCurrent={getPlanId(user.subscriptionPlan) === plan.id}
              popular={plan.popular}
              onChoosePlan={() => handleChoosePlan(plan.name)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
