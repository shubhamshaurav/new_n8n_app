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
import { Loader2 } from 'lucide-react';

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {
  mode: 'login' | 'signup';
}

const formSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
});

type UserFormValue = z.infer<typeof formSchema>;

export function UserAuthForm({ className, mode, ...props }: UserAuthFormProps) {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const { login } = useAuth();
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormValue>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: UserFormValue) => {
    setIsLoading(true);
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

  return (
    <div className={cn('grid gap-6', className)} {...props}>
      <form onSubmit={handleSubmit(onSubmit)}>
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
              disabled={isLoading}
              {...register('email')}
            />
            {errors?.email && (
              <p className="px-1 text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
          <Button disabled={isLoading}>
            {isLoading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {mode === 'login' ? 'Sign In with Email' : 'Sign Up with Email'}
          </Button>
        </div>
      </form>
    </div>
  );
}
