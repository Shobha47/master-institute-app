import GridShape from "@/components/common/GridShape";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Successful Register | Welcome",
  description:
    "Successful Register | Welcome",
};

export default function Error404() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen p-6 overflow-hidden z-1">
      <GridShape />
      <div className="mx-auto w-full max-w-[242px] text-center sm:max-w-[472px]">
        <h6 className="mb-8 font-bold text-gray-800 text-title-md dark:text-white/90 xl:text-title-lg">
          Successful Register
        </h6>

        <Image
          src="/images/shape/shape-06.png"
          alt="Successful-register"
          className="dark:hidden"
          width={472}
          height={152}
        />
        <Image
          src="/images/shape/shape-06.png"
          alt="Successful-register"
          className="hidden dark:block"
          width={472}
          height={152}
        />

        <p className="mt-10 mb-6 text-base text-gray-700 dark:text-gray-400 sm:text-lg">
          We seem to find the page you are looking for!
        </p>

      </div>
      {/* <!-- Footer --> */}
      <p className="absolute text-sm text-center text-gray-500 -translate-x-1/2 bottom-6 left-1/2 dark:text-gray-400">
        &copy; {new Date().getFullYear()} - TailAdmin
      </p>
    </div>
  );
}
