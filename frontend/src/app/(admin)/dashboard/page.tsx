'use client'
import type { Metadata } from "next";
import { EcommerceMetrics } from "@/components/ecommerce/EcommerceMetrics";
import React, { useEffect } from "react";
import MonthlyTarget from "@/components/ecommerce/MonthlyTarget";
import MonthlySalesChart from "@/components/ecommerce/MonthlySalesChart";
import StatisticsChart from "@/components/ecommerce/StatisticsChart";
import RecentOrders from "@/components/ecommerce/RecentOrders";
import DemographicCard from "@/components/ecommerce/DemographicCard";
import { getMasterUser, getUser } from "@/lib/api";
import { useState } from "react"; 
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
import EnquiryTarget from "@/components/ecommerce/EnquiryPieChart";
import { UseSelector } from "react-redux";
import { RootState } from "@/store";
import RoleProtected from "@/components/auth/RoleProtected";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import EnquiryTable from "../(ui-elements)/customer-table/page";
import CustomerTable from "../(ui-elements)/customer-table/page";

// export const metadata: Metadata = {
//   title:
//     "Next.js E-commerce Dashboard | TailAdmin - Next.js Dashboard Template",
//   description: "This is Next.js Home for TailAdmin Dashboard Template",
// };

export default function Ecommerce() {
  const router = useRouter();
  const [loading, setLoading] = useState(true); // ✅ Prevent UI flash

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
        setLoading(false); // ✅ All good, show dashboard
        console.log("👤 Get User Data:", data);
      } catch (err) {
        console.error("❌ Error fetching user:", err);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return null; // or a loading spinner
  }

  return (
    <RoleProtected allowedRoles={["MASTER_ADMIN"]}>
   
        
        <div className="space-y-6">
          <CustomerTable />
        
     
    </div>
    </RoleProtected>
  );
}
