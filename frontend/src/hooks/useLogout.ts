// src/hooks/useLogout.ts
"use client";

import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext"; // Optional, only if you're using global user data

export const useLogout = () => {
  const router = useRouter();
  const { setUserData } = useAppContext(); // Optional: clear global user data

  const logout = () => {
    // Remove token
    sessionStorage.removeItem("token");

    // Clear global user context (optional)
    setUserData(null);

    // Redirect to login or homepage
    router.replace("/signin");
  };

  return logout;
};
