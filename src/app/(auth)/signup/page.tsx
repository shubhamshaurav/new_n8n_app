import Link from 'next/link';
import { UserAuthForm } from '@/components/auth/user-auth-form';
import { MountainIcon } from 'lucide-react';

export default function SignupPage() {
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
          <h1 className="text-3xl font-bold tracking-tight">Create an Account</h1>
          <p className="mt-2 text-muted-foreground">
            Enter your details below to create your account.
          </p>
        </div>

        <UserAuthForm mode="signup" />

        <p className="px-8 text-center text-sm text-muted-foreground">
          By clicking continue, you agree to our{' '}
          <Link
            href="#"
            className="underline underline-offset-4 hover:text-primary"
          >
            Terms of Service
          </Link>{' '}
          and{' '}
          <Link
            href="#"
            className="underline underline-offset-4 hover:text-primary"
          >
            Privacy Policy
          </Link>
          .
        </p>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link
            href="/login"
            className="underline underline-offset-4 hover:text-primary"
          >
            Login
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
