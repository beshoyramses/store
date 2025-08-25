'use client';

import { useActionState } from 'react';
import { signUpUser } from '@/lib/actions/user.actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const initialState = {
  success: false,
  message: '',
};

const SignUpPage = () => {
  const [state, action, pending] = useActionState(signUpUser, initialState);
  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      router.push('/');
    }
  }, [state.success, router]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardContent className="p-6 space-y-6">
          <form action={action} className="flex flex-col gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold text-center">Create an Account</h1>
              <p className="text-sm text-muted-foreground text-center">
                Start your journey in seconds.
              </p>
            </div>

            {state?.message && (
              <p
                className={`text-sm text-center ${
                  state.success ? 'text-green-600' : 'text-red-500'
                }`}
              >
                {state.message}
              </p>
            )}

            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                required
                placeholder="John Doe"
                aria-invalid={!state.success && !!state.message}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                aria-invalid={!state.success && !!state.message}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                minLength={6}
                placeholder="••••••••"
                aria-invalid={!state.success && !!state.message}
              />
            </div>

            <Button type="submit" disabled={pending}>
              {pending && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
              {pending ? 'Signing up...' : 'Sign Up'}
            </Button>

            <p className="text-sm text-center text-muted-foreground">
              Already have an account?{' '}
              <a href="/sign-in" className="text-primary hover:underline">
                Sign in
              </a>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUpPage;
