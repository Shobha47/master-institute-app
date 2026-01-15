
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import { useState } from "react";

import Badge from "../ui/badge/Badge";
import Image from "next/image";
import { useAppContext } from "@/context/AppContext";
import { useDispatch } from "react-redux";
import { useCreateCustomer } from "@/hooks/useCreateCustomer";
import { useFetchEnquiry } from "@/hooks/useGetEnquiries";
import { useFollowUp } from "@/hooks/useQueryFetchFollow";
import AdmissionForm from "../form/form-elements/CustomerForm";
import CustomerForm from "../form/form-elements/CustomerForm";

type FollowUpModalType = 'createNew' | 'update' | 'complete' | null;

type CustomerDataTableProps = {
  customers: any[];
  loading: boolean;
  onSort: (field: string) => void;
  sortField: string;
  sortOrder: "asc" | "desc";
  onLeadStatus: (field: string) => void;
};

export default function CustomerDataTable({
  customers,
  loading,
  onSort,
  onLeadStatus,
  sortField,
  sortOrder,
}: CustomerDataTableProps) {
    const [showForm, setShowForm] = useState(false);
    const [showAdmissionForm, setShowAdmissionForm] = useState(false);
    const dispatch = useDispatch();
    const [followUpData, setFollowUpData] = useState<any>(null);
    const [showCreateFollowUp, setShowCreateFollowUp] = useState(false);
    const [enquiryDetail, setEnquiryDetail] = useState(false);
    const { createCustomer } = useCreateCustomer();
    const [selectedEnquiryData, setSelectedEnquiryData] = useState<any>(null); // You can strongly type this
    const [newEnquiry, setNewEnquiry] = React.useState({
      name: "",
      email: "",
      course: "",
      source: "",
      contact: "",
    });
    const [showModal, setShowModal] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [modalType, setModalType] = useState<FollowUpModalType>(null);
    const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null);
    const [selectedFollowUpId, setSelectedFollowUpId] = useState<string | null>(null);
    const { mutate: fetchEnquiries, data,} = useFetchEnquiry();
    const { followupDetails, isLoading, isError, refetch } = useFollowUp(selectedId);
    //const { enquiries, loading } = useSelector((state: RootState) => state.enquiry);

    // const [sortField, setSortField] = useState<string>("createdAt");
    // const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

    console.log("get All Query To search:", customers);
    console.log("Get New Follow-Up data to Update Timeline:", followupDetails);

    // Dispatch server-side fetch
    const handleSort = (field: string) => {
      const token = sessionStorage.getItem("token");
      if (!token) return;

      const order: "asc" | "desc" = (sortField === field && sortOrder === "asc") ? "desc" : "asc";

      fetchEnquiries({
        token,
        sortField: field,
        sortOrder: order,
      });
    };


    const openDeleteModal = (id: string) => {
      setSelectedId(id);
      setShowModal(true);
    };

    const closeDeleteModal = () => {
      setSelectedId(null);
      setShowModal(false);
    };
    
      const handleCreateClick = () => {
        setShowForm(!showForm);
      };

    const handleCreateFollowUpForEnquiry = (enquiryId: string) => {
      setSelectedEnquiryId(enquiryId);
      setModalType('createNew');
    };

    const handleCreateFollowUpForFollowUp = (followUpId: string) => {
      setSelectedFollowUpId(followUpId);
      setModalType('update');
      refetch();
    };

    const handleCompleteFollowUpHandler = (followUpId: string) => {
      setSelectedFollowUpId(followUpId);
      setModalType('complete');
    };
    
      const handleCloseModal = () => {
        setShowForm(false);
        setEnquiryDetail(false);
      };

      const handleCloseAdmissionModal = () => {
        setShowAdmissionForm(false);
        setSelectedEnquiryData(null);
      };

    const {enquiryData} = useAppContext();

    console.log("Get All Enquiry Details in Enquiry table", enquiryData, enquiryData?.enquiry);

    // if (!enquiries) {
    //   return <div>Loading enquiries...</div>; // or a spinner
    // }

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setNewEnquiry({ ...newEnquiry, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      try {
        await createCustomer(newEnquiry); // this will update context data automatically
        alert("Enquiry created successfully!");

        // Optionally, reset the form
        setNewEnquiry({ name: "", email: "", course: "", source: "", contact: "" });
      } catch (error) {
        alert("Failed to create enquiry.");
      }
    };


    // const handleFollowUp = (id: any) => {
    //   const token = sessionStorage.getItem("token");
    //   if (!token) {
    //       console.error("No token found in sessionStorage");
    //       return;
    //   }

    //   console.log("Get EnquiryId to Fetch Follow Up", id);
    //   setSelectedId(id);
    //   setSelectedEnquiryId(id);
    //   followUp(
    //       { token, id },
    //       {
    //       onSuccess: (data) => {
    //           //setFollowUpData(data);
    //           console.log("Fetched follow-up data in hanldeFollowUp:", data);

    //           // ✅ Save to Redux instead of useState
    //           // ✅ Instead, save follow-ups keyed by enquiryId
    //           dispatch(addFollowUpsForEnquiry({
    //             enquiryId: id,
    //             followUps: data.followup,
    //           }));

    //           setFollowUpData(data);   // ✅ Save follow-up data
    //           setShowForm(true);       // ✅ Show the modal
    //       },
    //       }
    //   );
    // };


    // const handleDeleted = (id: any) => {
    //   const token = sessionStorage.getItem("token");
    //   if (!token) {
    //       console.error("No token found in sessionStorage");
    //       return;
    //   }

    //   console.log("Get EnquiryId to Deleted Enquiry", id);

    //   deleteEnquiry(
    //       { token, id },
    //       {
    //       onSuccess: (data) => {
    //           console.log("Deleted Enquiry:", data);
    //           setFollowUpData(data);   // ✅ Save follow-up data
    //       },
    //       }
    //   );

    //   setShowForm(false);
    // }


    const handleEnquiryDetail = (id: any) => {
      console.log("Get EnquiryId to Deleted Enquiry", id);
      setSelectedId(id);
      setEnquiryDetail(true);
    }

    console.log("get ModalType", modalType);
    console.log("get selectedEnquiryId", selectedEnquiryId);
    console.log("get selectedFollowUpId", selectedFollowUpId);
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        
        <div className="min-w-[1102px] max-h-[500px] overflow-y-auto">
          <Table>
            {/* Table Header */}
            <TableHeader className="sticky top-0 z-30 bg-white dark:bg-gray-dark border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Serial No.
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Unique Key
                </TableCell>

                <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                  <button
                    type="button"
                    className="flex items-center gap-1"
                    onClick={() => onLeadStatus("status")}
                  >
                    Status
                    
                      <span>{sortField === "status" && sortOrder === "asc" ? "▲" : "▼"}</span>
                    
                  </button>
                </TableCell>
                <TableCell isHeader className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400">
                  <button
                    type="button"
                    className="flex items-center gap-1"
                    onClick={() => onSort("createdAt")}
                  >
                    Created At
                    
                      <span>{sortField === "createdAt" && sortOrder === "asc" ? "▲" : "▼"}</span>
                    
                  </button>
                </TableCell>
              
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {customers && customers.length > 0 ? (
                customers.map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell className="px-5 py-4 sm:px-6 text-start">
                      <div className="flex items-center gap-3">
                        {/* <div className="w-10 h-10 overflow-hidden rounded-full">
                          <Image
                            width={40}
                            height={40}
                            src="/images/user/user-21.jpg"
                            alt="/images/user/user-21.jpg"
                          />
                        </div> */}
                        <div>
                          <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                            {item.serialNo}
                          </span>
                          {/* <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                            {item.createdAt}
                          </span> */}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      {item.uniqueKey}
                    </TableCell>
            
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      <Badge
                        size="sm"
                        color={
                          item.status === "used"
                            ? "success"
                            : item.status === "unused"
                            ? "info"
                            : item.status === "WARM"
                            ? "warning"
                            : "error"
                        }
                      >
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                      {new Date(item.createdAt).toISOString().split("T")[0]}
                    </TableCell>
               
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  {/* <TableCell
                    className="text-center py-6 text-gray-500 dark:text-gray-400"
                  >
                    {" "}
                  </TableCell> */}
                  <TableCell
                    className="text-center py-6 text-gray-500 dark:text-gray-400"
                  >
                    No Customer found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

    </div>  
  );
}