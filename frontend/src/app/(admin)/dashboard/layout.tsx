"use client";

import { useSidebar } from "@/context/SidebarContext";
import AppHeader from "@/layout/AppHeader";
import AppSidebar from "@/layout/AppSidebar";
import Backdrop from "@/layout/Backdrop";
import { useAppContext } from "@/context/AppContext";
import { useEffect, useState } from "react";
import React from "react";
import { socket } from "@/app/utils/socket";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import { useRouter } from "next/navigation";
import { useFetchUser } from "@/hooks/useQueryFetchUser";
import { setUser } from "@/store/slices/authSlice";
import { getCustomerUser, getMasterUser, getUser } from "@/lib/api";
import { setCustomers } from "@/store/slices/customerSlice";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isExpanded, isHovered, isMobileOpen } = useSidebar();
  const { userData, setUserData, selectedItem, setSelectedItem } = useAppContext();
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);
    const { token, setToken } = useAppContext()
    const [loading, setLoading] = useState(true); // ✅ Prevent UI flash
  
    console.log("get Toekn in dashboard", token);
  
     useEffect(() => {
      const fetchUser = async () => {
        const token = sessionStorage.getItem("token");
  
        console.log("Token in dashboard:", token);
  
        if (!token) {
          console.warn("No token found.");
          router.replace("/signin"); // or "/login"
          return; // ✅ return early to prevent `getUser(null)`
        }
  
        try {
          const data = await getMasterUser(token);
          dispatch(setUser(data.userdata));
          setLoading(false); // ✅ All good, show dashboard
          console.log("👤 Get User Data:", data);
        } catch (err) {
          console.error("❌ Error fetching user:", err);
        }
      };
  
      fetchUser();
    }, []);

    useEffect(() => {
      const fetchCustomer = async () => {
        const token = sessionStorage.getItem("token");
  
        console.log("Token in dashboard:", token);
  
        if (!token) {
          console.warn("No token found.");
          router.replace("/signin"); // or "/login"
          return; // ✅ return early to prevent `getUser(null)`
        }
  
        try {
          const data = await getCustomerUser({token});
          dispatch(setCustomers(data.customer));
          setLoading(false); // ✅ All good, show dashboard
          console.log("👤 Get User Data:", data);
        } catch (err) {
          console.error("❌ Error fetching user:", err);
        }
      };
  
      fetchCustomer();
    }, []);

  console.log("userdata in Dashboard layout using Redux", user);

  //  const {
  //   user: fetchedUser,
  //   isLoading,
  //   isError,
  // } = useFetchUser(); // <== Fetch user on mount

  // // Sync fetched user to Redux and AppContext
  // useEffect(() => {
  //   if (fetchedUser) {
  //     dispatch(setUser({ userdata: fetchedUser }));
  //     setUserData(fetchedUser);
  //   }
  // }, [fetchedUser, dispatch, setUserData]);

  // Redirect if fetch fails or no token
  // useEffect(() => {
  //   const token = sessionStorage.getItem("token");
  //   if (!token || isError) {
  //     router.replace("/signin");
  //   }
  // }, [isError, router]);

  useEffect(() => {
    if (!user || !user?.userdata?.id) return;

    // Connect and join user's room
    socket.connect();
    console.log("Socket IO is now Connected!", user?.userdata?.id);
    socket.emit('join', user?.userdata?.id); // or user.clientAdminId

    // Listen for notifications
    socket.on('new-followup-notification', (data) => {
      console.log('🔔 New follow-up notification:', data.message);
      // Update UI, show toast, badge, etc.
    });

    // Cleanup on unmount
    return () => {
      socket.off('new-followup-notification');
      socket.disconnect();
    };
  }, [user]);

  // Dynamic class for main content margin based on sidebar state
  const mainContentMargin = isMobileOpen
    ? "ml-0"
    : isExpanded || isHovered
    ? "lg:ml-[290px]"
    : "lg:ml-[90px]";

  return (
    <ProtectedRoute>
    <div className="min-h-screen xl:flex">
      {/* Sidebar and Backdrop */}
      
      <AppSidebar />
      <Backdrop />
      {/* Main Content Area */}
      <div
        className={`flex-1 transition-all  duration-300 ease-in-out ${mainContentMargin}`}
      >
        {/* Header */}
        <AppHeader />
        {/* Page Content */}
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">{children}</div>
      </div>
      
    </div>
    </ProtectedRoute>
  );
}
