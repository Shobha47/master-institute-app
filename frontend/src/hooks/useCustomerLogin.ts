// hooks/useCustomerLogin.ts
import { useMutation } from "@tanstack/react-query";
import { customerLogin } from "@/lib/api";  // adjust import if needed
import { useRouter } from "next/navigation";

export const useCustomerLogin = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: customerLogin,
    onSuccess: (data, variables) => {
      console.log("✅ Login success:", data);
      // Optionally store token or tenant info if returned
      router.push(`/reset-password?email=${encodeURIComponent(variables.email)}`);
    },
    onError: (error: any) => {
      console.error("❌ Login error:", error);
      alert(error?.message || "Login failed");
    },
  });
};
