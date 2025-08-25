'use client';
import { createOrder } from "@/lib/actions/order.actions";
import { useState } from "react";
import { Check, Loader } from "lucide-react"
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const PlaceOrderForm = () => {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsPending(true); 
    try {
      const res = await createOrder();
      console.log(res)
      if (res.redirectTo) {
        router.push(res.redirectTo);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <Button 
        disabled={isPending} 
        className="w-full" 
        type="submit"
      >
        {isPending ? (
          <Loader className="w-4 h-4 animate-spin" />
        ) : (
          <>
            <Check className="mr-2" /> 
            Place Order
          </>
        )}
      </Button>
    </form>
  )
}

export default PlaceOrderForm;