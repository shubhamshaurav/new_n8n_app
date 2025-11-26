'use client';

import { useAuth } from '@/hooks/use-auth';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { differenceInDays, isBefore, isToday, parseISO } from 'date-fns';
import { AlertCircle, CreditCard, PartyPopper } from 'lucide-react';
import Link from 'next/link';

export function SubscriptionAlert() {
  const { user } = useAuth();

  if (!user || !user.subscriptionPlan || !user.subscriptionEndDate) {
    return null;
  }

  const endDate = parseISO(user.subscriptionEndDate);
  const now = new Date();
  const daysRemaining = differenceInDays(endDate, now);

  const getAlertContent = () => {
    // If subscription is already expired
    if (isBefore(endDate, now) && !isToday(endDate)) {
        if (user.subscriptionStatus === 'expired') {
            return {
                variant: 'destructive',
                icon: AlertCircle,
                title: 'Subscription Expired',
                description: 'Your plan has expired. Please renew to regain access to all features.',
                showButton: true,
            };
        }
        return null;
    }
    
    // Payment Failed
    if (user.subscriptionStatus === 'payment_failed') {
        return {
            variant: 'destructive',
            icon: CreditCard,
            title: 'Payment Failed',
            description: 'We couldn\'t process your last payment. Please update your billing information.',
            showButton: true,
        };
    }

    // Expires today
    if (isToday(endDate)) {
      return {
        variant: 'destructive',
        icon: AlertCircle,
        title: 'Subscription Expires Today!',
        description: 'Your plan is expiring today. Renew now to avoid any service interruption.',
        showButton: true,
      };
    }
    
    // Expires in 5 days or less
    if (daysRemaining >= 0 && daysRemaining <= 5) {
      return {
        variant: 'default',
        icon: AlertCircle,
        title: `Subscription Expiring Soon`,
        description: `Your plan will expire in ${daysRemaining + 1} day(s). Please renew to maintain access.`,
        showButton: true,
      };
    }

    // Active and not expiring soon
     if (user.subscriptionStatus === 'active') {
        return {
            variant: 'default',
            icon: PartyPopper,
            title: 'You\'re all set!',
            description: `Your subscription is active. Thanks for being a customer!`,
            showButton: false,
        };
    }


    return null;
  };

  const alertContent = getAlertContent();

  if (!alertContent) {
    return null;
  }

  const { variant, icon: Icon, title, description, showButton } = alertContent;

  return (
    <Alert variant={variant as "default" | "destructive" | null | undefined} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex items-start gap-4">
        <Icon className="h-5 w-5" />
        <div>
            <AlertTitle>{title}</AlertTitle>
            <AlertDescription>
                {description}
            </AlertDescription>
        </div>
      </div>
      {showButton && (
        <Button asChild className="w-full sm:w-auto">
          <Link href="/account">Manage Subscription</Link>
        </Button>
      )}
    </Alert>
  );
}
