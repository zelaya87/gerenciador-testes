"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";

export const AuthButtons = () => {
  return (
    <div className="flex items-center gap-2">
      <Button type="button" variant="outline" onClick={() => signIn("google")}>
        <FcGoogle className="mr-2" />
        Entrar com Google
      </Button>
    </div>
  );
};
