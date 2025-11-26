'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Terminal } from 'lucide-react';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {
  mode: 'login' | 'signup';
}

const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(1, { message: 'Password is required.'}),
});

const signupSchema = z.object({
    email: z.string().email({ message: 'Please enter a valid email.' }),
    password: z.string().min(8, { message: 'Password must be at least 8 characters.'}),
    confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match.",
    path: ["confirmPassword"],
});

type LoginFormValue = z.infer<typeof loginSchema>;
type SignupFormValue = z.infer<typeof signupSchema>;


const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>Google</title>
      <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.05 1.05-2.36 1.67-4.66 1.67-3.86 0-6.99-3.14-6.99-7s3.13-7 6.99-7c2.08 0 3.47.78 4.53 1.73l2.6-2.6C16.99 3.14 14.95 2 12.48 2 7.1 2 3.1 6.1 3.1 11.5s4 9.5 9.38 9.5c2.93 0 5.15-1 6.84-2.73 1.75-1.79 2.18-4.25 2.18-6.88 0-.6-.05-1.18-.15-1.73H12.48z" />
    </svg>
  );

export function UserAuthForm({ className, mode, ...props }: UserAuthFormProps) {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isGoogleLoading, setIsGoogleLoading] = React.useState<boolean>(false);
  const { login } = useAuth();
  const { toast } = useToast();
  
  const form = useForm<LoginFormValue | SignupFormValue>({
    resolver: zodResolver(mode === 'login' ? loginSchema : signupSchema),
  });

  const { errors } = form.formState;

  const onSubmit = (data: LoginFormValue | SignupFormValue) => {
    setIsLoading(true);
    console.log(data);
    setTimeout(() => {
      // Simulate API call
      if (mode === 'login') {
        const user = login(data.email);
        if (!user) {
          toast({
            title: 'Login Failed',
            description: 'No user found with that email. Try a mock email.',
            variant: 'destructive',
          });
        } else {
            toast({
                title: 'Login Successful',
                description: `Welcome back, ${user.fullName}!`,
            });
        }
      } else {
        // In a real app, you'd call a signup function.
        // For this mock, we'll just log in the user to proceed to onboarding.
        const user = login(data.email);
         if (!user) {
            toast({
                title: 'Signup Failed',
                description: 'This email is not in our mock database. Please use a mock email to proceed.',
                variant: 'destructive',
            });
        } else {
            toast({
                title: 'Account Created',
                description: 'Redirecting you to complete your profile.',
            });
        }
      }
      setIsLoading(false);
    }, 1500);
  };
  
  const handleGoogleSignIn = () => {
    setIsGoogleLoading(true);
    setTimeout(() => {
        // Simulate Google sign-in by logging in a default user
        const user = login('alice.j@example.com');
        if (user) {
            toast({
                title: 'Signed in with Google',
                description: `Welcome, ${user.fullName}!`
            });
        }
        setIsGoogleLoading(false);
    }, 1500);
  }

  return (
    <div className={cn('grid gap-6', className)} {...props}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="name@example.com"
              type="email"
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect="off"
              disabled={isLoading || isGoogleLoading}
              {...form.register('email')}
            />
            {errors?.email && (
              <p className="px-1 text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {mode === 'login' && (
                    <Link href="/forgot-password"
                        className="text-sm font-medium text-primary hover:underline underline-offset-4">
                        Forgot password?
                    </Link>
                )}
            </div>
            <Input
              id="password"
              placeholder="••••••••"
              type="password"
              disabled={isLoading || isGoogleLoading}
              {...form.register('password')}
            />
            {errors?.password && (
              <p className="px-1 text-xs text-destructive">
                {errors.password.message}
              </p>
            )}
          </div>

          {mode === 'signup' && (
             <div className="grid gap-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                id="confirmPassword"
                placeholder="••••••••"
                type="password"
                disabled={isLoading || isGoogleLoading}
                {...form.register('confirmPassword')}
                />
                {(errors as any)?.confirmPassword && (
                <p className="px-1 text-xs text-destructive">
                    {(errors as any).confirmPassword.message}
                </p>
                )}
            </div>
          )}

          <Button disabled={isLoading || isGoogleLoading}>
            {isLoading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </Button>
        </div>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>
      <Button variant="outline" type="button" disabled={isLoading || isGoogleLoading} onClick={handleGoogleSignIn}>
        {isGoogleLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <GoogleIcon className="mr-2 h-4 w-4" />
        )}{' '}
        Google
      </Button>
      {mode === 'login' && (
        <Alert variant="default" className="mt-4">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Demo Accounts</AlertTitle>
          <AlertDescription>
            <p>Use any of these emails to log in:</p>
            <ul className="list-disc pl-5 mt-2 text-xs">
                <li>alice.j@example.com (User)</li>
                <li>admin@saasforge.com (Admin)</li>
                <li>new@user.com (New user, triggers onboarding)</li>
            </ul>
            <p className="mt-2">Use any password.</p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
