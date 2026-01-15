"use client";
import React, { useState, useEffect } from 'react';
import ModalCard from '@/components/common/ModalCard';
import { RootState } from '@/store';
import { useSelector } from 'react-redux';
import { useFollowUp } from '@/hooks/useQueryFetchFollow';
interface TimelineDatatableProps {
  onClose: () => void;
  followUpData: any;
  enquiryId: string;
  onCreateFollowUpForEnquiry: (enquiryId: string) => void; 
  onCreateFollowUpForFollowUp: (followUpId: string) => void;
  onCompleteFollowUp: (followUpId: string) => void;
}

export default function TimelineDatatable({ onClose, followUpData, onCreateFollowUpForEnquiry, enquiryId, onCreateFollowUpForFollowUp, onCompleteFollowUp }: TimelineDatatableProps) {
  const [showPassword, setShowPassword] = useState(false);
  const options = [
    { value: "linkedin", label: "LinkedIn" },
    { value: "indeed", label: "Indeed" },
    { value: "instagram", label: "Instagram" },
    { value: "other", label: "Other" },
  ];
  const [triggered, setTriggered] = useState(false);
  const { enquiries, loading } = useSelector((state: RootState) => state.enquiry);
  const followUpsByEnquiry = useSelector((state: RootState) => state.followUp.followUpsByEnquiry);
  //const followups = followUpsByEnquiry[enquiryId] || [];
  const { followupDetails, isLoading, refetch } = useFollowUp(enquiryId);

    console.log("get Enquiry data in tmeline", enquiries); 
    const fineEnquiryById = enquiries.find((data: { id: any | null; }) => data.id === enquiryId);

    console.log("get Enquiry data in tmeline bt Id", fineEnquiryById); 
    const handleSelectChange = (value: string) => {
      console.log("Selected value:", value);
    };
  
    console.log("get Folow Up data in tmeline", followUpData); 
    console.log("get Folow Up data in tmeline by using UseQuery:", followupDetails); 
  
    //   const followups = followUpData?.followup ?? [];

    // const followups = (followUpData?.followup ?? [])
    // .sort(
    //     (a: any, b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    // );

     console.log("get Folow Up data in tmeline", followUpData?.followup); 
  
    // const followups = followUpData?.followup ?? [];

    // const followups = (followUpData?.followup ?? []).sort(
    //     (a: any, b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt  ).getTime()
    // );

    // const followups = [...(followUpsByEnquiry[enquiryId] || [])].sort(
    //   (a: any, b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    // );

    const followups = [...(followUpData?.followup || [])].sort(
      (a: any, b: any) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );


    // useEffect(() => {
    //   setTriggered(false)
    // }, [enquiryId]); // allows the state to reset for modal to reopen.

    // useEffect(() => {
    //   if (followups.length === 0 && enquiryId !== null && !triggered) {
    //     onCreateFollowUpForEnquiry(enquiryId);
    //     setTriggered(true);  // prevent repeated calls
    //   }
    // }, [followups, enquiryId, onCreateFollowUpForEnquiry, triggered]);


    if (!followups.length) return null;
  
    // Separate first, middle, last
    const firstItem = followups[0];
    const lastItem = followups[followups.length - 1];
    const middleItems = followups.slice(1, -1);
  
    console.log("get middle follow up", middleItems);
    console.log("get last follow up", lastItem?.id);

  return (
    <ModalCard title="Follow-Up " oncloseModal={onClose}>
      <div>
      {/* <PageBreadcrumb pageTitle="Blank Page" /> */}
      <div className="h-max rounded-2xl border border-gray-200 bg-white px-5 py-7 mb-4 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-[630px] text-center">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-center">
        <div>
          <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
            Enquiry Details
          </h4>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                First Name
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {fineEnquiryById?.name}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Admission
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {fineEnquiryById?.isConverted === false ? "Nil" : "Done"}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Email address
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {fineEnquiryById?.email}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Phone
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                +91{" "}{fineEnquiryById?.contact}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Course
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {fineEnquiryById?.course}
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                Source
              </p>
              <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                {fineEnquiryById?.source}
              </p>
            </div>
          </div>
        </div>
      </div>
        </div>
      </div>

      {/* <path
  fillRule="evenodd"
  d="M10 18a8 8 0 100-16 8 8 0 000 16zm2.53-10.47a.75.75 0 00-1.06-1.06L10 8.94 8.53 7.47a.75.75 0 00-1.06 1.06L8.94 10l-1.47 1.47a.75.75 0 101.06 1.06L10 11.06l1.47 1.47a.75.75 0 101.06-1.06L11.06 10l1.47-1.47z"
  clipRule="evenodd"
/> */}

      <div className="h-max rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-[630px] text-center">
          <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
            Follow-Up Timeline
          </h4>
          <ul className="timeline timeline-vertical sm:ml-[-160px] lg:ml-[-200px]">
             <li>
                <div className="timeline-middle">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    className="h-5 w-5 fill-gray-700 dark:fill-white"
                    >
                    {firstItem.followUpStatus === "PENDING" && (
                      // ⏳ Pending Icon (Inverted i)
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-9.75a.75.75 0 01.75.75v4.25a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0-2.25a1 1 0 100 2 1 1 0 000-2z"
                        clipRule="evenodd"
                      />
                    )}

                    {firstItem.followUpStatus === "COMPLETED" && (
                      // ✅ Complete Icon (Checkmark)
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    )}

                    {firstItem.followUpStatus === "MISSED" && (
                      // ❌ Missed Icon (X inside circle)
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm2.53-10.47a.75.75 0 00-1.06-1.06L10 8.94 8.53 7.47a.75.75 0 00-1.06 1.06L8.94 10l-1.47 1.47a.75.75 0 101.06 1.06L10 11.06l1.47 1.47a.75.75 0 101.06-1.06L11.06 10l1.47-1.47z"
                        clipRule="evenodd"
                      />
                    )}
                </svg>
                </div>
                {/* <div className="timeline-end timeline-box">First Macintosh computer</div> */}
                <div className="timeline-end rounded border dark:border-base-300 dark:bg-base-100 px-4 py-2 text-xs shadow-sm bg-white text-black dark:text-white">{firstItem.remark}</div>
                <hr />
            </li>

            {middleItems.map((item: any, index: number) => {
                return (
                    <li key={item.id || index}>
                    <hr />
                    <div className="timeline-middle">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            className="h-5 w-5 fill-gray-700 dark:fill-white"
                            >
                            {item.followUpStatus === "PENDING" && (
                              // ⏳ Pending Icon (Inverted i)
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-9.75a.75.75 0 01.75.75v4.25a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0-2.25a1 1 0 100 2 1 1 0 000-2z"
                                clipRule="evenodd"
                              />
                            )}

                            {item.followUpStatus === "COMPLETED" && (
                              // ✅ Complete Icon (Checkmark)
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                clipRule="evenodd"
                              />
                            )}

                            {item.followUpStatus === "MISSED" && (
                              // ❌ Missed Icon (X inside circle)
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm2.53-10.47a.75.75 0 00-1.06-1.06L10 8.94 8.53 7.47a.75.75 0 00-1.06 1.06L8.94 10l-1.47 1.47a.75.75 0 101.06 1.06L10 11.06l1.47 1.47a.75.75 0 101.06-1.06L11.06 10l1.47-1.47z"
                                clipRule="evenodd"
                              />
                            )}
                        </svg>
                    </div>
                    <div className="timeline-end rounded border dark:border-base-300 dark:bg-base-100 px-4 py-2 text-xs shadow-sm bg-white text-black dark:text-white">{item.remark}</div>
                    <hr />
                    </li>
                );
                })}
  
            
             {followups.length > 1 && ( <li>
                <hr />
                <div className="timeline-middle">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    className="h-5 w-5 fill-gray-700 dark:fill-white"
                    >
                    {lastItem.followUpStatus === "PENDING" && (
                      // ⏳ Pending Icon (Inverted i)
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-9.75a.75.75 0 01.75.75v4.25a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0-2.25a1 1 0 100 2 1 1 0 000-2z"
                        clipRule="evenodd"
                      />
                    )}

                    {lastItem.followUpStatus === "COMPLETED" && (
                      // ✅ Complete Icon (Checkmark)
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    )}

                    {lastItem.followUpStatus === "MISSED" && (
                      // ❌ Missed Icon (X inside circle)
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm2.53-10.47a.75.75 0 00-1.06-1.06L10 8.94 8.53 7.47a.75.75 0 00-1.06 1.06L8.94 10l-1.47 1.47a.75.75 0 101.06 1.06L10 11.06l1.47 1.47a.75.75 0 101.06-1.06L11.06 10l1.47-1.47z"
                        clipRule="evenodd"
                      />
                    )} 
                </svg>
                </div>
                <div className="timeline-end rounded border dark:border-base-300 dark:bg-base-100 px-4 py-2 text-xs shadow-sm bg-white text-black dark:text-white">{lastItem.remark}</div>
            </li> 
            )}
            {/* 🎯 Render buttons only if follow-up is NOT completed */}
                {lastItem.followUpStatus !== "COMPLETED" && (
                <div className="mt-6 flex justify-end gap-4">
                    <button
                    className="rounded bg-white px-4 py-2 text-black border border-gray-300 text-sm hover:bg-gray-100 transition"
                    onClick={() => onCreateFollowUpForFollowUp(lastItem.id)}  // just call the prop here
                    >
                    Create Follow-Up
                    </button>
                    <button
                    className="rounded bg-gray-800 px-4 py-2 text-white text-sm hover:bg-gray-900 transition"
                    onClick={() => onCompleteFollowUp(lastItem.id)}
                    >
                    Complete Follow-Up
                    </button>
                </div>
                )}
            </ul>
        </div>
      </div>
    </div>
    </ModalCard>
  );
}
