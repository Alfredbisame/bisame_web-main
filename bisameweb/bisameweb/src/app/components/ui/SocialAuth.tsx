"use client";

import React from "react";
import Button from "./Button";
import { FcGoogle } from "react-icons/fc";
import { ImFacebook2 } from "react-icons/im";
import useSocialAuth from "@/app/UserAccounts/SignIn/hook/useSocialAuth";
import { useRouter } from "next/navigation";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const SocialAuth: React.FC = () => {
  const router: AppRouterInstance = useRouter();
  const { signIn } = useSocialAuth(router);

  return (
    <div className="flex items-center justify-center gap-5">
      <Button
        type="button"
        label="Google"
        icon={<FcGoogle size={20} color="blue" />}
        action={() => signIn()}
        styles={`flex items-center gap-1 md:gap-2 border px-6 py-2 rounded-lg text-xs md:text-sm text-blue-500 font-semibold`}
      />
      <Button
        type="button"
        label="Facebook"
        icon={<ImFacebook2 size={20} color="blue" />}
        styles={`flex items-center gap-1 md:gap-2 border px-6 py-2 rounded-lg text-xs md:text-sm text-blue-500 font-semibold hover:bg-gray-100`}
      />
    </div>
  );
};

export default SocialAuth;
