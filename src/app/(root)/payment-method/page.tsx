import { getUserById } from "@/lib/actions/user.actions";
import { verifiySession } from "@/lib/session"
import { redirect } from "next/navigation";
import PayMementMethodForm from "./payment-methof-form";
import CheckOutSteps from "@/components/shared/check-out-steps";

export const metadata = {
  title: "Payment Method"
}

const page = async () => {
  const session = await verifiySession();

  if (!session) {
    redirect("/sign-in");
  }
  const user = await getUserById(session.userId as string);
  if (!user) {
    redirect("/sign-in");
  }

  return (
    <div>
      <CheckOutSteps current={2}/>

      <PayMementMethodForm preferredPaymentMethod={user.paymentMethod}/>
    </div>
  )
}

export default page
