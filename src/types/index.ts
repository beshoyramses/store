import {z} from "zod"
import { insertProductSchema, paymentResultSchema,insertCartSchema, cartItemSchema, shippingAddressSchema, paymentMethodSchema, insertOrderSchema, insertOrderItemSchema, insertReviewSchema } from "@/lib/validators";

export type Product = z.infer<typeof insertProductSchema> & {
   id: string;
   rating: string;
   createdAt: Date;
}

export type CartItem = z.infer<typeof cartItemSchema>;
export type Cart = z.infer<typeof insertCartSchema>;
export type ShippingAddress = z.infer<typeof shippingAddressSchema>;
export type paymentMethod = z.infer<typeof paymentMethodSchema>;
export type Order = z.infer<typeof insertOrderSchema>;
export type OrderItem = z.infer<typeof insertOrderItemSchema> & {
   id: string;
   createdAt: Date;
   isPaid: boolean;
   paidAt?: Date | null;
   isDelivered: boolean;
   deliveredAt?: Date | null;
   orderItems: OrderItem[];
   user: {
      name: string;
      email: string;
   }
};

export type PaymentResult = z.infer<typeof paymentResultSchema> 
export type Review = z.infer<typeof insertReviewSchema> & {
   id: string;
   createdAt: Date;
   user?: {name: string 
      
   }
}