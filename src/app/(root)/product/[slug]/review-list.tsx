"use client";
import { Review } from "@/types";
import Link from "next/link";
import { useState } from "react";

const ReviewList = ({
  userId,
  productId,
  productSlug,
}: {
  userId: string;
  prductId: string;
  productSlug: string;
}) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  return (
    <div className="space-y-4">
      {reviews.length == 0 && <div>No Reviews Yet</div>}

      {userId ? (
        <>
        </>
      ) : (<div>
        Please <Link href={`/sign-in?callbackUrl=/product/${productSlug}`} className="text-blue-700 px-2">Sign In</Link>
      </div>)}
    </div>
  );
};

export default ReviewList;
