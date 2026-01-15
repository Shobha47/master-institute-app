"use client";
import Search from "@/components/form/input/Search";
import Pagination from "@/components/tables/Pagination";
import { getPayment, getStudent, getStudentCourse } from "@/lib/api";
import { useSelector } from "react-redux";
import { RootState } from "@/store"; // Adjust path if needed
import { useDispatch } from "react-redux";
import React, { ChangeEvent, FormEvent, useState, useEffect } from "react";
import StudentCard from "@/components/common/StudentCard";
import { setStudents } from "@/store/slices/studentSlice";
import AdmissionForm from "@/components/form/form-elements/CustomerForm";
import StudentCourseDataTable from "@/components/tables/StudentCourseDataTable";
import { setStudentCourse, setStudentDetail } from "@/store/slices/studentCourseSlice";
import { setPayment } from "@/store/slices/paymentSlice";
import PaymentDataTable from "@/components/tables/PaymentDataTable";

export default function PaymentTable() {
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  //const [enquiries, setEnquiries] = useState<any[]>([]);
  const { studentCourse } = useSelector((state: RootState) => state.studentCourse);
  const  studentDetails  = useSelector((state: RootState) => state.studentCourse.studentDetails);
  const { payment } = useSelector((state: RootState) => state.payment);
  useSelector((state: RootState) => state.student);
  const [loading, setLoading] = useState<boolean>(false);
  const [sortField, setSortField] = useState("paymentDate");
  const [paymentType, setPaymentType] = useState<"ONE_TIME" | "INSTALLMENT" | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  // 1. Separate state to track immediate input changes
  const [searchInput, setSearchInput] = useState("");
  const dispatch = useDispatch();
  const paymentTypeOptions = [null, "ONE_TIME", "INSTALLMENT"] as const;

  console.log("Get all payment:", payment);

  console.log("get All Students Deails;", studentDetails);

  // 3. Debounce effect to update searchQuery only after user stops typing for 500ms
  // Update searchInput immediately on typing
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  // Debounce effect: update searchQuery 1 second after user stops typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchQuery(searchInput);
      setCurrentPage(1); // reset page when search changes
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchInput]);

  // Fetch data on mount or when filters change
  useEffect(() => {
    const fetchData = async () => {
      const token = sessionStorage.getItem("token");
      if (!token) {
        console.error("Token missing from sessionStorage");
        return;
      }

      setLoading(true);
      try {
        const response = await getPayment({
          token,
          page: currentPage,
          limit: 5,
          search: searchQuery,
          sortField,
          sortOrder,
        });

        dispatch(setPayment(response.studentPayment || []));
        setTotalPages(response.totalPages || 1);
      } catch (error) {
        console.error("Error fetching enquiries:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [currentPage, searchQuery, sortField, sortOrder]);

  console.log("Query data:", currentPage, searchQuery, totalPages)

  // const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
  //   setSearchQuery(e.target.value);
  // };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCurrentPage(1); // Reset to first page when searching
  };

  const handlePagination = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const handleCreateClick = () => {
    setShowForm(!showForm);
  };

  const handleCloseModal = () => {
    setShowForm(false);
  };

  const handleSort = (field: string) => {
    const order = field === sortField && sortOrder === "asc" ? "desc" : "asc";
    setSortField(field);
    setSortOrder(order);
    setPaymentType(paymentType)
  };

  const handlePaymentType = (field: string) => {
    const currentIndex = paymentTypeOptions.indexOf(paymentType);
    const nextType = paymentTypeOptions[(currentIndex + 1) % paymentTypeOptions.length];
    setPaymentType(nextType);
    setCurrentPage(1); // Reset pagination on status change
  };

  return (
    <div>
      <div className="space-y-6">
        <StudentCard title="Student Course Lists" onCreateClick={handleCreateClick}>
          <Search
            value={searchInput}
            onChange={handleSearchChange}
            onSubmit={handleSearchSubmit}
          />

          <PaymentDataTable
            payment={payment}
            loading={loading}
            onPaymentType={handlePaymentType}
            onSort={handleSort}
            sortField={sortField}
            sortOrder={sortOrder}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePagination}
          />
        </StudentCard>
      </div>

      {showForm && <AdmissionForm onCloseModal={handleCloseModal} enquiryData={null} enquiryId={""} />}
    </div>
  );
}
