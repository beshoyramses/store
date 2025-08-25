import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { APP_NAME } from '@/lib/constants';
import CredentialsSignInForm from './credentials-form';
import { verifiySession } from '@/lib/session';

export const metadata: Metadata = {
  title: 'Sign In',
};

const SignInPage = async ({
  searchParams,
}: {
  searchParams: { callbackUrl?: string };
}) => {
  const session = await verifiySession().catch(() => null);

  if (session?.userId) {
    redirect(searchParams.callbackUrl || '/');
  }

  return (
    <div className="w-full max-w-md mx-auto mt-20">
      <Card>
        <CardHeader className="space-y-4">
          <Link href="/" className="flex justify-center">
            <Image
              src="/images/logo.svg"
              width={100}
              height={100}
              alt={`${APP_NAME} logo`}
              priority
            />
          </Link>
          <CardTitle className="text-center text-2xl font-bold">
            Sign In
          </CardTitle>
          <CardDescription className="text-center text-muted-foreground">
            Sign in to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CredentialsSignInForm />
        </CardContent>
      </Card>
    </div>
  );
};

export default SignInPage;
