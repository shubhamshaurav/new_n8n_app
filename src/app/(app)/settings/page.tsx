'use client';

import { UpdateProfileForm } from './update-profile-form';
import { UpdateCompanyForm } from './update-company-form';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and company settings.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <UpdateProfileForm />
        <UpdateCompanyForm />
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Your Onboarding</CardTitle>
          <CardDescription>
            Update your responses to the onboarding questions you answered when you first signed up.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <Link href="/settings/onboarding">
            <Button>Update Onboarding Information</Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
