import { createCustomerAPI, getCustomerUser } from "@/lib/api";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setLoading, setError, setCustomers } from "@/store/slices/customerSlice";

export const useCreateCustomer = () => {
  const dispatch = useDispatch();

  const token = useSelector((state: RootState) => state.auth.token); // ✅ From Redux
  console.log("get Token in useCreateEnquiry:", token);

  const createCustomer = async (newCustomerData: any) => {
    if (!token) throw new Error("No token in useCreateEnquiry");

    try {
      dispatch(setLoading(true));

      await createCustomerAPI(token, newCustomerData);

      // ✅ Refetch updated list
      //const updated = await getEnquiry({ token, page: 1, limit: 5 });
      const updated = await getCustomerUser({ token, page: 1, limit: 5, sortField: "createdAt" });
      console.log("get enquiry List after create new enquiry:", updated, updated.customer);

      // ✅ Only dispatch the array part
      dispatch(setCustomers(updated.customer));
    } catch (error: any) {
      dispatch(setError(error.message || "Failed to create enquiry"));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  return { createCustomer };
};