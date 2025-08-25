import React from "react";
import ProfileForm from "./profile-form";
import { verifiySession } from "@/lib/session";
import { getUserById } from "@/lib/actions/user.actions";

const page = async () => {
  const session = await verifiySession();
  const userData = await getUserById(session.userId);
  return (
    <div className="max-w-md mx-auto space-y-4">
      <h2 className="h2-bold">Profile</h2>
      <ProfileForm data={userData} />
    </div>
  );
};

export default page;
