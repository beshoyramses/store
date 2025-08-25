"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { LogOut, UserCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { signOutUser } from "@/lib/actions/user.actions";

export const UserButton = ({ userId, role }: { userId?: string, role?: string }) => {
  const [mounted, setMounted] = useState(false);
  const [pending, startTransition] = useTransition();

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  if (!userId) {
    return (
      <Button asChild variant="outline">
        <Link href="/sign-in">Sign In</Link>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="gap-2">
          <UserCircle className="h-5 w-5" />
          Account
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/user/profile">Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/user/orders">Order History</Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />
        {role === "admin" && (
          <DropdownMenuItem>
            <Link href="/admin/overview" className="w-full">
              Admin
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild>
          <button
            onClick={() => startTransition(() => signOutUser())}
            disabled={pending}
            className="w-full text-left flex items-center gap-2 focus:outline-none"
          >
            <LogOut className="h-4 w-4" />
            {pending ? "Signing Out..." : "Sign Out"}
          </button>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
