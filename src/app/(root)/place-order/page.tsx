import CheckOutSteps from "@/components/shared/check-out-steps";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getMyCart } from "@/lib/actions/cart.actions";
import { getUserById } from "@/lib/actions/user.actions";
import { verifiySession } from "@/lib/session";
import { formatCurrency } from "@/lib/utils";
import { ShippingAddress } from "@/types";
import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import PlaceOrderForm from "./place-order-form";

export const metadata: Metadata = {
  title: "Place Order",
  description: "Place your order here",
};

const page = async () => {
  const cart = await getMyCart();
  if (!cart) redirect("/cart");
  const session = await verifiySession();
  const userId = session.userId;
  if (!userId) redirect("/sign-in");
  const user = await getUserById(userId as string);
  if (!cart || cart.items.length === 0) redirect("/cart");
  if (!user.address) redirect("/shipping-address");
  if (!user.paymentMethod) redirect("/payment-method");
  const userAddress = user.address as ShippingAddress;
  return (
    <>
      <CheckOutSteps current={3} />

      <h1 className="py-4 text-2xl">Place Order</h1>

      <div className="grid md:grid-cols-3 md:gap-5">
        <div className="md:col-span-2 overflow-x-auto space-y-4">
          <Card>
            <CardContent className="p-4 gap-4">
              <h2 className="text-xl pb-4">Shipping Address</h2>
              <p>{userAddress.fullName}</p>
              <p>{userAddress.streetAddress}</p>
              <div className="mt-3">
                <Link href={"/shipping-address"}>
                  <Button variant="outline">Edit</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 gap-4">
              <h2 className="text-xl pb-4">Payment Method</h2>
              <p>{user.paymentMethod}</p>
              <div className="mt-3">
                <Link href={"/payment-method"}>
                  <Button variant="outline">Edit</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 gap-4">
              <h2 className="text-xl pb-4">Order Items</h2>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Price</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {cart.items.map((item) => (
                    <TableRow key={item.productId}>
                      <TableHead>
                        <div className="flex items-center space-x-2">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover"
                          />
                          <span>{item.name}</span>
                        </div>
                      </TableHead>
                      <TableHead>{item.qty}</TableHead>
                      <TableHead>${item.price}</TableHead>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardContent className="p-4 gap-4 space-y-4">
            <div className="flex justify-between">
              <div>Items:</div>
              <div>{formatCurrency(cart.itemsPrice)}</div>
            </div>
            <div className="flex justify-between">
              <div>Tax:</div>
              <div>{formatCurrency(cart.taxPrice)}</div>
            </div>
            <div className="flex justify-between">
              <div>Shipping:</div>
              <div>{formatCurrency(cart.shippingPrice)}</div>
            </div>
            <div className="flex justify-between">
              <div>Total</div>
              <div>{formatCurrency(cart.totalPrice)}</div>
            </div>

            <PlaceOrderForm />
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default page;
