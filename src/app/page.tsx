import Link from 'next/link';
import { UserAuthForm } from '@/components/auth/user-auth-form';
import { MountainIcon } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <Link href="#" className="mb-4 flex items-center gap-2" prefetch={false}>
            <MountainIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold tracking-tighter text-foreground font-headline">
              SaaSForge
            </span>
          </Link>
          <h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
          <p className="mt-2 text-muted-foreground">
            Enter your email and password to access your account.
          </p>
        </div>

        <UserAuthForm mode="login" />
        
        <p className="px-8 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link
            href="/signup"
            className="underline underline-offset-4 hover:text-primary"
          >
            Sign up
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
