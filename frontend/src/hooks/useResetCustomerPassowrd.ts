import { useMutation } from '@tanstack/react-query';
import { customerLogin, customerResetPassowrd } from '@/lib/api';
import { useRouter } from 'next/navigation';

export const useCustomerReserPassword = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: customerResetPassowrd,
    onSuccess: (data, variables) => {
      console.log('Registration success:', data);
      router.push('/successful-register');
    },
    onError: (error: any) => {
      console.error("❌ Registration error:", error);
      alert(error?.message || "Registration failed");
    },
  });
};
