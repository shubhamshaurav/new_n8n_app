'use client';

import { OnboardingForm } from '@/components/auth/onboarding-form';
import { mockModules } from '@/lib/mock-data';
import { Module } from '@/types';

export default function OnboardingSettingsPage() {
  // Directly find the module to eliminate potential issues with state and effects.
  const onboardingModule: Module | undefined = mockModules.find(m => m.id === 'onboarding');

  if (!onboardingModule) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-red-500">Error: Onboarding module not found. Please check the mock data source.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
       <h1 className="text-2xl font-bold tracking-tight mb-6">Update Your Onboarding Information</h1>
      <OnboardingForm module={onboardingModule} />
    </div>
  );
}
