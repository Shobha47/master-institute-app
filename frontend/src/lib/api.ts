// src/lib/api.ts
import axios from "axios";

interface GetEnquiryParams {
  token: string;
  page?: number;
  limit?: number;
  search?: string;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  leadStatus?: 'HOT' | 'WARM' | 'COLD' | null;
}

interface GetStudentCourseParams {
  token: string;
  page?: number;
  limit?: number;
  search?: string;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
}

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Example POST request
export const createUser = async (userData: { email: string; password: string }) => {
  if (!userData.email || !userData.password) {
    console.error("❌ Required fields missing!"); //console.error is to displayerror in turbo
    throw new Error("Email and password are required.");
  }

  try {
    const response = await apiClient.post("/auth/login", userData);
    return response.data;
  } catch (err: any) {
    // Optional: You can handle or rethrow the API error here
    console.error("❌ Login API failed:", err.response?.data || err.message);
    throw new Error(err.response?.data?.message || err.response?.data || err.message || "Login failed." );
  }
};

// Example POST request
export const createMasterUser = async (userData: { email: string; password: string }) => {
  if (!userData.email || !userData.password) {
    console.error("❌ Required fields missing!"); //console.error is to displayerror in turbo
    throw new Error("Email and password are required.");
  }

  try {
    const response = await apiClient.post("/auth/login", userData);
    return response.data;
  } catch (err: any) {
    // Optional: You can handle or rethrow the API error here
    console.error("❌ Login API failed:", err.response?.data || err.message);
    throw new Error(err.response?.data?.message || err.response?.data || err.message || "Login failed." );
  }
};

// registerCustomer.ts
export const customerRegister = async (userData: {
  email: string;
  serialNo: string;
  uniqueKey: string;
}) => {
  if (!userData.email || !userData.serialNo || !userData.uniqueKey) {
    throw new Error("Email, serial number, and unique key are required.");
  }

  try {
    const response = await apiClient.post("/customer/validate-register", userData);
    return response.data;
  } catch (err: any) {
    console.error("❌ Registration API failed:", err.response?.data || err.message);

    let errorMessage = "Registration failed.";

    if (err?.response?.data?.message) {
      errorMessage = err.response.data.message;
    } else if (err?.response?.data?.error) {
      errorMessage = err.response.data.error; // ✅ this handles your case
    } else if (typeof err?.response?.data === "string") {
      errorMessage = err.response.data;
    } else if (err?.message) {
      errorMessage = err.message;
    }

    throw new Error(errorMessage); // Ensures only string errors are thrown
  }
};


// loginCustomer.ts
export const customerLogin = async (userData: {
  email: string;
  password: string;
}) => {
  if (!userData.email || !userData.password) {
    throw new Error("Email and password are required.");
  }

  try {
    const response = await apiClient.post("/customer/customer-first-login", userData);
    return response.data;
  } catch (err: any) {
    console.error("❌ Login API failed:", err.response?.data || err.message);
    throw new Error(
      err.response?.data?.error || err.message || "Login failed."
    );
  }
};

// In lib/api.ts
export const customerResetPassowrd = async (userData: {
  email: string;
  currentPassword: string;
  newPassword: string;
}) => {
  const { email, currentPassword, newPassword } = userData;

  if (!email || !currentPassword || !newPassword) {
    throw new Error("All fields are required.");
  }

  try {
    const response = await apiClient.post("/customer/reset-password", userData);
    return response.data;
  } catch (err: any) {
    console.error("❌ Reset password API failed:", err.response?.data || err.message);
    throw new Error(
      err.response?.data?.error || err.message || "Password reset failed."
    );
  }
};

// 🔧 FIXED getUser API with token header
export const getUser = async (token: string) => {
  const response = await apiClient.get("/user", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getMasterUser = async (token: string) => {
  const response = await apiClient.get("/master/master-user", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const getCustomerUser = async ({
  token,
  page = 1,
  limit = 5,
  search = '',
  sortField,
  sortOrder,
  leadStatus,
}: GetEnquiryParams) => {
  const response = await apiClient.get('/master/customer', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page,
      limit,
      search,
      sortField,
      sortOrder,
      leadStatus
    },
  });

  return response.data;
};

// 🔧 FIXED getUser API with token header
// export const getEnquiry = async (token: string) => {
//   const response = await apiClient.get("/enquiry", {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });
//   return response.data;
// };

export const getEnquiry = async ({
  token,
  page = 1,
  limit = 5,
  search = '',
  sortField,
  sortOrder,
  leadStatus,
}: GetEnquiryParams) => {
  const response = await apiClient.get('/enquiry', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page,
      limit,
      search,
      sortField,
      sortOrder,
      leadStatus
    },
  });

  return response.data;
};

export const  getStudent = async ({
  token,
  page = 1,
  limit = 5,
  search = '',
  sortField,
  sortOrder,
}: GetEnquiryParams) => {
  const response = await apiClient.get('/student', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page,
      limit,
      search,
      sortField,
      sortOrder,
    },
  });

  return response.data;
};

// 🔧 FIXED getUser API with token header
export const  getStudentCourse = async ({
  token,
  page = 1,
  limit = 5,
  search = '',
  sortField,
  sortOrder,
}: GetStudentCourseParams) => {
  const response = await apiClient.get('/student-course', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page,
      limit,
      search,
      sortField,
      sortOrder,
    },
  });

  return response.data;
};

export const  getPayment = async ({
  token,
  page = 1,
  limit = 5,
  search = '',
  sortField,
  sortOrder,
}: GetStudentCourseParams) => {
  const response = await apiClient.get('/payment', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      page,
      limit,
      search,
      sortField,
      sortOrder,
    },
  });

  return response.data;
};

// 🔧 FIXED getUser API with token header
export const getFollowUp = async (token: string, id: any) => {
  const response = await apiClient.get(`/followup/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// 🔧 FIXED getUser API with token header
export const createEnquiryAPI = async (token: string, newEnquiryData: any) => {
  const response = await apiClient.post(`/enquiry`, newEnquiryData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const createCustomerAPI = async (token: string, newCustomerData: any) => {
  const response = await apiClient.post(`/master/create-customer`, newCustomerData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// 🔧 FIXED getUser API with token header
export const createInitialFolowUpAPI = async (token: string, newFollowUpData: any) => {
  const response = await apiClient.post(`/followup`, newFollowUpData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// 🔧 FIXED getUser API with token header
export const createNextFolowUpAPI = async (token: string, newFollowUpData: any, id: any) => {
  const response = await apiClient.put(`/followup/${id}`, newFollowUpData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// 🔧 FIXED getUser API with token header
export const createCompleteFolowUpAPI = async (token: string, newFollowUpData: any, id: any) => {
  const response = await apiClient.put(`/followup/complete/${id}`, newFollowUpData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// 🔧 FIXED getUser API with token header
export const createAdmission = async (token: string, formData: FormData) => {
  const response = await apiClient.post(`/admission`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      // ❌ Do not set Content-Type manually
    },
  });

  return response.data;
};

// 🔧 FIXED getUser API with token header
export const createCourse= async (token: string, formData: FormData) => {
  const response = await apiClient.post(`/add-course`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      // ❌ Do not set Content-Type manually
    },
  });

  return response.data;
};

// 🔧 FIXED getUser API with token header
export const deletedEnquiry = async (token: string, id: any) => {
  const response = await apiClient.delete(`/enquiry/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// 🔧 FIXED getUser API with token header
export const getNotification = async (token: string) => {
  const response = await apiClient.get("/notification", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};