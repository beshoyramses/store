"use server";

import {
  paymentMethodSchema,
  shippingAddressSchema,
  signInFormSchema,
  signUpFormSchema,
  updateProfileSchema,
  updateUserSchema,
} from "../validators";
import { prisma } from "@/db/prisma";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { formatError } from "../utils";
import {
  deleteSession,
  createSession,
  getUserId,
  verifiySession,
} from "../session";
import { compareSync, hashSync } from "bcrypt";
import { paymentMethod, ShippingAddress } from "@/types";
import { getGuestCart } from "./cart.actions";
import z from "zod";
import { Prisma } from "@prisma/client";
import { PAGE_SIZE } from "../constants";
import { revalidatePath } from "next/cache";
import { ca } from "zod/v4/locales";

export async function signUpUser(prevState: unknown, formData: FormData) {
  try {
    const user = signUpFormSchema.parse({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    });

    user.password = hashSync(user.password, 10);

    const userData = await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: user.password,
      },
    });

    const cart = await getGuestCart();

    if (cart) {
      await prisma.cart.create({
        data: {
          userId: userData.id,
          items: cart.items,
          itemsPrice: cart.itemsPrice,
          totalPrice: cart.totalPrice,
          shippingPrice: cart.shippingPrice,
          taxPrice: cart.taxPrice,
        },
      });
    }

    await createSession(userData.id);

    return { success: true, message: "User signed up successfully." };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }
    return { success: false, message: formatError(error) };
  }
}

export async function signInUser(prevState: unknown, formData: FormData) {
  try {
    const user = signInFormSchema.parse({
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!user.email || !user.password) {
      return { success: false, message: "Email and password are required." };
    }

    const userData = await prisma.user.findUnique({
      where: { email: user.email },
    });

    if (!userData) {
      return { success: false, message: "User not found." };
    }

    const cart = await getGuestCart();

    if (cart) {
      await prisma.cart.create({
        data: {
          userId: userData.id,
          items: cart.items,
          itemsPrice: cart.itemsPrice,
          totalPrice: cart.totalPrice,
          shippingPrice: cart.shippingPrice,
          taxPrice: cart.taxPrice,
        },
      });
    }

    // Compare password
    if (!compareSync(user.password, userData.password as string)) {
      return { success: false, message: "Invalid password." };
    }

    await createSession(userData.id);

    return { success: true, message: "User signed in successfully." };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Something went wrong during sign-in." };
  }
}

export async function signOutUser() {
  await deleteSession();
}

export async function getUserById(userId: string) {
  
  if (!userId) {
    throw new Error("User ID is required to fetch user details.");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) throw new Error("User Not Found!");

  return user;
}

export async function updateUserAddress(
  address: ShippingAddress,
  userId: string
) {
  try {
    // Validate address input
    const validatedAddress = shippingAddressSchema.parse(address);

    // Check if user exists
    const existingUser = await prisma.user.findFirst({
      where: { id: userId },
    });

    if (!existingUser) {
      return { success: false, message: "User not found." };
    }

    // Update the user's address
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        address: {
          fullName: validatedAddress.fullName,
          streetAddress: validatedAddress.streetAddress,
          city: validatedAddress.city,
          postalCode: validatedAddress.postalCode,
          country: validatedAddress.country,
          lat: validatedAddress.lat,
          lng: validatedAddress.lng,
        },
      },
    });

    return {
      success: true,
      message: "Address updated successfully.",
      user: updatedUser,
    };
  } catch (error) {
    console.error("Update address error:", error);
    return { success: false, message: "Failed to update address." };
  }
}

export async function updateUserPaymentMethod(data: paymentMethod) {
  try {
    const userId = await getUserId();
    if (!userId) {
      return { success: false, message: "User not authenticated." };
    }
    const user = await getUserById(userId as string);

    if (!user) {
      return { success: false, message: "User not found." };
    }

    const validatedPaymentMethod = paymentMethodSchema.parse(data);
    if (!validatedPaymentMethod) {
      return { success: false, message: "Invalid payment method data." };
    }

    await prisma.user.update({
      where: { id: userId },
      data: {
        paymentMethod: validatedPaymentMethod.type,
      },
    });

    return { success: true, message: "Payment method updated successfully." };
  } catch (error) {
    console.error("Update payment method error:", error);
    return { success: false, message: "Failed to update payment method." };
  }
}

export async function updateUserProfile(
  data: z.infer<typeof updateProfileSchema>
) {
  const session = await verifiySession();
  if (!session) {
    return { success: false, message: "User not authenticated." };
  }
  const userId = session.userId;
  if (!userId) {
    return { success: false, message: "User not found." };
  }
  try {
    const updatedUser = await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        name: data.name,
      },
    });

    return {
      success: true,
      message: "Profile updated successfully.",
      user: updatedUser,
    };
  } catch (error) {
    console.error("Update profile error:", error);
    return { success: false, message: formatError(error) };
  }
}

export async function getAllUsers({
  limit = PAGE_SIZE,
  page,
  query,
}: {
  limit?: number;
  page: number;
  query: string;
}) {
  const queryFilter: Prisma.UserWhereInput =
    query && query !== 'all'
      ? {
          name: {
            contains: query,
            mode: 'insensitive',
          } as Prisma.StringFilter,
        }
      : {};

  const data = await prisma.user.findMany({
    where: {
      ...queryFilter,
    },
    orderBy: { createdAt: 'desc' },
    take: limit,
    skip: (page - 1) * limit,
  });

  const dataCount = await prisma.user.count();

  return {
    data,
    totalPages: Math.ceil(dataCount / limit),
  };
}

export async function deleteUser(id: string) {
  try {
    await prisma.user.delete({ where: { id } });

    revalidatePath('/admin/users');

    return {
      success: true,
      message: 'User deleted successfully',
    };
  } catch (error) {
    return {
      success: false,
      message: formatError(error),
    };
  }
}

export async function updateUser(user: z.infer<typeof updateUserSchema>) {
  try {
    await prisma.user.update({
      where: { id: user.id },
      data: {
        name: user.name,
        role: user.role,
      },
    });

    revalidatePath('/admin/users');

    return {
      success: true,
      message: 'User updated successfully',
    };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}