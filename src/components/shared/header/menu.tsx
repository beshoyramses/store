import React from "react";
import ModeToggle from "./mode-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { EllipsisVertical, ShoppingCart } from "lucide-react";
import {
  SheetContent,
  Sheet,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { verifiySession } from "@/lib/session";
import { UserButton } from "./user-button";
import { getUserById } from "@/lib/actions/user.actions";

const Menu = async () => {
  const session = await verifiySession();
  const user = await getUserById(session?.userId || '');
  
  return (
    <div className="flex justify-end gap-3">
      {/* Desktop Menu */}
      <nav className="hidden md:flex w-full max-w-xs gap-1 items-center">
        <ModeToggle />
        <Button asChild variant="ghost">
          <Link href="/cart">
            <ShoppingCart className="mr-1 w-4 h-4" />
            Cart
          </Link>
        </Button>
        {session?.userId ? (
          <UserButton userId={session.userId} role={user.role}/>
        ) : (
          <Button asChild>
            <Link href="/sign-in">Sign In</Link>
          </Button>
        )}
      </nav>

      {/* Mobile Menu */}
      <nav className="md:hidden">
        <Sheet>
          <SheetTrigger className="align-middle">
            <EllipsisVertical />
          </SheetTrigger>
          <SheetContent className="flex flex-col items-start gap-4 p-6">
            <SheetTitle>Menu</SheetTitle>
            <ModeToggle />
            <Button asChild variant="ghost">
              <Link href="/cart">
                <ShoppingCart className="mr-1 w-4 h-4" />
                Cart
              </Link>
            </Button>
            <SheetDescription />
            {session?.userId ? (
              <UserButton userId={session.userId} />
            ) : (
              <Button asChild>
                <Link href="/sign-in">Sign In</Link>
              </Button>
            )}
          </SheetContent>
        </Sheet>
      </nav>
    </div>
  );
};

export default Menu;
