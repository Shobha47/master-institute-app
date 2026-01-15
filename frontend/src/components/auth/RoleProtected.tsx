"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

type RoleProtectedProps = {
  allowedRoles: string[];
  children: React.ReactNode;
};

export default function RoleProtected({ allowedRoles, children }: RoleProtectedProps) {
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);
  console.log("GET USER ROLE IN ROLEGUARD COMPONENT:", user?.role);

  console.log("GET ROLE IN ROLEGUARD COMPONENT:", allowedRoles);
  useEffect(() => {
    if (user && !allowedRoles.includes(user?.role)) {
      router.replace("/dashboard");
    }
  }, [user, allowedRoles, router]);

  if (!user || !allowedRoles.includes(user?.role)) {
    return null; // or an Access Denied component
  }

  return <>{children}</>;
}
