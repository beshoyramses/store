'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { signInUser } from '@/lib/actions/user.actions';
import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { redirect, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { Loader2, Mail, Lock } from 'lucide-react';
import Link from 'next/link';

const SignInButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full flex items-center justify-center gap-2"
    >
      {pending ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Signing In...
        </>
      ) : (
        'Sign In'
      )}
    </Button>
  );
};

const CredentialsSignInForm = () => {
  const [state, formAction] = useActionState(
    signInUser,
    { success: false, message: '' },
    []
  );

  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      
      redirect("/")
    }
  }, [state]);

  return (
    <form action={formAction} ref={formRef} className="space-y-6">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      <div className="space-y-4">
        <div className="space-y-1">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
            <Input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="pl-10"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div className="space-y-1">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="pl-10"
              placeholder="••••••••"
            />
          </div>
        </div>
      </div>

      <SignInButton />

      {state.message && !state.success && (
        <p className="text-sm text-destructive text-center">{state.message}</p>
      )}

      <p className="text-sm text-center text-muted-foreground">
        Don&apos;t have an account?{' '}
        <Link href="/sign-up" className="underline hover:text-primary">
          Sign Up
        </Link>
      </p>
    </form>
  );
};

export default CredentialsSignInForm;
