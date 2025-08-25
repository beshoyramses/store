import { Metadata } from "next";
import { getOrderById } from "@/lib/actions/order.actions";
import { notFound } from "next/navigation";
import OrderDetailsTable from "./order-details-table";
import { ShippingAddress } from "@/types";
import { getUserById } from "@/lib/actions/user.actions";
import { verifiySession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Order Details",
};

const Page = async (props: {
  params: {
    orderId: string;
  };
}) => {
  const { orderId } = await props.params;
  const order = await getOrderById(orderId);
  const session = await verifiySession();
  const user = await getUserById(session?.userId || "");
  const isAdmin = user?.role === "admin"; 
  
  if (!order) notFound();

  return (
    <OrderDetailsTable 
      order={{
        ...order,
        shippingAddress: order.shippingAddress as ShippingAddress,
      }}
      paypalClientId={process.env.PAYPAL_CLIENT_ID as string}
      isAdmin={isAdmin} 
    />
  );
};

export default Page;