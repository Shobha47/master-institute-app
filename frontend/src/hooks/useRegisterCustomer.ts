import { useMutation } from '@tanstack/react-query';
import { customerRegister } from '@/lib/api';
import { useRouter } from 'next/navigation';

export const useCustomerRegister = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: customerRegister,
    onSuccess: (data, variables) => {
      console.log('Registration success:', data);
      router.push(`/login?email=${encodeURIComponent(variables.email)}`);
    },
    onError: (error: any) => {
      let message = "Something went wrong.";

      if (error?.response?.data?.error) {
        message = error.response.data.error;
      } else if (error?.message) {
        message = error.message;
      }

      console.error("❌ Registration error:", message);

      // Return error object you can display in the form
      error.message = message; // Attach message for UI
    },

  }); 
};
