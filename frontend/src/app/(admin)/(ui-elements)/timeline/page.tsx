"use client"
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { Metadata } from "next";
import React from "react";
import { useAppContext } from "@/context/AppContext";

export default function Timeline() {
    const { followUpData, setFollowUpData } = useAppContext();

    console.log("get Folow Up data in tmeline", followUpData?.followup); 

    const followups = followUpData?.followup ?? [];

  if (!followups.length) {
    return (
      <div className="text-center text-gray-500 py-10">No follow-ups available.</div>
    );
  }

  // Separate first, middle, last
  const firstItem = followups[0];
  const lastItem = followups[followups.length - 1];
  const middleItems = followups.slice(1, -1);

  console.log("get middle follow up", middleItems);

  return (
    <div>
      {/* <PageBreadcrumb pageTitle="Blank Page" /> */}
      <div className="h-max rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-[630px] text-center">
          <h3 className="mb-4 font-semibold text-gray-800 text-theme-xl dark:text-white/90 sm:text-2xl">
            Follow-Up Timeline
          </h3>
          <ul className="timeline timeline-vertical">
             <li>
                <div className="timeline-middle">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    className="h-5 w-5 fill-gray-700 dark:fill-white"
                    >
                    <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                    />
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
                            <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                clipRule="evenodd"
                            />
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
                    <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                    />
                </svg>
                </div>
                <div className="timeline-end rounded border dark:border-base-300 dark:bg-base-100 px-4 py-2 text-xs shadow-sm bg-white text-black dark:text-white">{lastItem.remark}</div>
            </li> 
            )}
            </ul>
        </div>
      </div>
    </div>
  );
}
