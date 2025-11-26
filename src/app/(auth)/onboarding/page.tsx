import { OnboardingForm } from '@/components/auth/onboarding-form';
import { MountainIcon } from 'lucide-react';

export default function OnboardingPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center">
          <MountainIcon className="mx-auto h-10 w-10 text-primary" />
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
            Complete Your Profile
          </h1>
          <p className="mt-2 text-muted-foreground">
            A few more details to get you started.
          </p>
        </div>
        <OnboardingForm />
      </div>
    </div>
  );
}
