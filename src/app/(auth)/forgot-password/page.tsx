import Link from 'next/link';
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';
import { MountainIcon, ChevronLeft } from 'lucide-react';

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <Link href="/" className="mb-4 flex items-center gap-2" prefetch={false}>
            <MountainIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold tracking-tighter text-foreground font-headline">
              SaaSForge
            </span>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Forgot Your Password?</h1>
          <p className="mt-2 text-muted-foreground">
            No worries. Enter your email and we'll send you a reset link.
          </p>
        </div>

        <ForgotPasswordForm />

        <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to login
        </Link>
      </div>
    </div>
  );
}
