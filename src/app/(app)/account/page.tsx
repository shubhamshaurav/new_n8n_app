'use client';

import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { SubscriptionCard } from '@/components/shared/subscription-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function AccountPage() {
  const { user } = useAuth();
  
  if (!user) {
    return null;
  }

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
                <Input id="companyName" defaultValue={user.companyName} disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyWebsite">Website</Label>
                <Input id="companyWebsite" defaultValue={user.companyWebsite} disabled />
              </div>
            </CardContent>
            <CardFooter>
                <Button variant="outline">Edit Profile</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Subscription</CardTitle>
              <CardDescription>Manage your billing and subscription plan.</CardDescription>
            </CardHeader>
            <CardContent>
              {user.subscriptionPlan ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between rounded-lg border p-4">
                    <div>
                      <h3 className="font-bold capitalize">{user.subscriptionPlan} Plan</h3>
                      <p className="text-sm text-muted-foreground">
                        Your plan is currently{' '}
                        <span className="font-semibold text-foreground capitalize">{user.subscriptionStatus}</span>.
                      </p>
                    </div>
                    <Badge variant={getStatusVariant(user.subscriptionStatus)} className="capitalize">
                      {user.subscriptionStatus}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Next billing date: November 26, 2023
                  </div>
                </div>
              ) : (
                <p>You are not subscribed to any plan.</p>
              )}
            </CardContent>
            <CardFooter className="gap-2">
                <Button>Change Plan</Button>
                <Button variant="destructive">Cancel Subscription</Button>
            </CardFooter>
          </Card>
        </div>
      </div>

      <Separator />

      <div>
        <h2 className="text-2xl font-bold tracking-tight">Available Plans</h2>
        <p className="text-muted-foreground">Choose the plan that's right for you.</p>
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <SubscriptionCard 
                plan="7-day trial"
                price="Free"
                description="Explore all features for 7 days."
                features={['All modules access', 'Unlimited n8n calls', 'Community support']}
                isCurrent={user.subscriptionPlan === 'trial'}
            />
             <SubscriptionCard 
                plan="Monthly"
                price="$29"
                pricePeriod="/month"
                description="Perfect for individuals and small teams."
                features={['All modules access', 'Unlimited n8n calls', 'Email support']}
                isCurrent={user.subscriptionPlan === 'monthly'}
            />
             <SubscriptionCard 
                plan="Yearly"
                price="$299"
                pricePeriod="/year"
                description="Save money with an annual subscription."
                features={['All modules access', 'Unlimited n8n calls', 'Priority support', '2 months free']}
                isCurrent={user.subscriptionPlan === 'yearly'}
                popular
            />
        </div>
      </div>
    </div>
  );
}
