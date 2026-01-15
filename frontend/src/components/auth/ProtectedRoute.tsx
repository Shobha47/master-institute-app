// components/auth/ProtectedRoute.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getMasterUser, getUser } from "@/lib/api";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const verifyUser = async () => {
      const token = sessionStorage.getItem("token");

      if (!token) {
        router.replace("/signin");
        return;
      }

      try {
        await getMasterUser(token);
        setLoading(false);
      } catch (err) {
        console.error("❌ Token invalid or user fetch failed", err);
        router.replace("/signin");
      }
    };

    verifyUser();
  }, []);

  if (loading) return null; // Optionally show a spinner here

  return <>{children}</>;
}
