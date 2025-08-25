import { getMyCart } from "@/lib/actions/cart.actions";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getUserId } from "@/lib/session";
import ShippingAddressForm from "./shippping-address-form";
import { getUserById } from "@/lib/actions/user.actions";
import { ShippingAddress } from "@/types";
import CheckOutSteps from "@/components/shared/check-out-steps";

export const metadata: Metadata = {
    title: "Shipping Address"
}

const page = async () => {
  const cart = await getMyCart();   
  if (!cart || cart.items.length === 0) redirect("/cart");
  const userId = await getUserId();
  if (!userId) redirect("/sign-in");
  const user = await getUserById(userId);

  return <>
  <CheckOutSteps current={1}/>
   <ShippingAddressForm address={user.address as ShippingAddress} userId={userId}/>
  </>;
};

export default page;
