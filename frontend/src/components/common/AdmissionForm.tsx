'use client'
import React, { useEffect, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import { Student } from '../../types/student';
import ModalCard from './ModalCard';
import Alert from '../ui/alert/Alert';
import { useState } from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface Props {
  student: Student;
  onCloseModal: () => void;
}

const AdmissionForm: React.FC<Props> = ({ student, onCloseModal }) => {
  const formRef = useRef<HTMLDivElement>(null);

  console.log("get Student in Student Admission Download Form:", student);

  useEffect(() => {
    if (student?.id) {
      console.log("Student ID available:", student.id);
    } else {
      console.warn("Student ID is undefined when query ran");
    }
  }, [student]);

  const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5001/api",
    headers: {
      "Content-Type": "application/json",
    },
  });

  // New: Download as PDF

  // function convertNumberToWords(num: number): string {
  //   // Use any number-to-words npm library or a basic formatter
  //   // Example: use `number-to-words` package
  //   return require('number-to-words').toWords(num);
  // }


  const handlePrint = useReactToPrint({
    contentRef: formRef,
    documentTitle: `${student.fullName}-admission-form`,
  });

  const token = typeof window !== "undefined" ? sessionStorage.getItem("token") : null;
  const studentId = student?.id;

  const {
    data: courseDetails,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['student-courses', studentId],
    queryFn: async () => {
      if (!studentId || !token) throw new Error("Missing student ID or token");
      console.log("Get through here!!!!!s")
      const response = await apiClient.get(`/students/${studentId}/courses`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("get Response in react query for student course:", response)
      return response.data;
    },
    enabled: !!studentId && !!token, // only run when both exist
  });

  console.log("Get Student Course Details bt Student id:", courseDetails);
  console.log("🎯 studentId:", studentId);
  console.log("🔑 token loaded?", !!token);

  return (
    <ModalCard title="Admission Form" oncloseModal={onCloseModal}>
      <div className="p-4">
        <div className="flex justify-end print:hidden">
          <button
            onClick={handlePrint}
            disabled={!formRef.current}
            className="mb-4 rounded bg-gray-600 text-white px-4 py-2 hover:bg-gray-700 transition"
          >
            🖨️ Print Form
          </button>
        </div>

        
          <div
            ref={formRef}
            className="print-a4 bg-white text-black border border-gray-500 p-8 rounded text-sm leading-6 font-serif"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            {/* Header */}
            <div className="text-center border-b pb-4 mb-6">
              <div className="flex justify-between items-center">
                <img src="/images/logo/institute-logo.png" alt="Logo" className="w-24 h-24 object-contain" />
                <div className="flex-1 text-center">
                  <h1 className="text-2xl font-bold uppercase tracking-wide">Tech Institute of Learning</h1>
                  <p className="text-sm mt-1">123 Learning St, Near SKP School, Nehru Nagar</p>
                  <p className="text-sm">Kurla (E), Mumbai, Maharashtra – 400070</p>
                  <p className="text-sm">Phone: +91 98765 43210 | Email: info@techinstitute.com</p>
                </div>
                {student && (
                  <img
                    src="/images/user/owner.jpg"
                    alt="Student"
                    className="w-24 h-24 object-cover border border-gray-500"
                  />
                )}
              </div>
              <h2 className="text-lg font-semibold mt-6 underline">Admission Form</h2>
            </div>

            {/* Student Information */}
            <h3 className="font-semibold text-base mb-2 underline">Student Information</h3>
            <table className="w-full mb-6 table-fixed border border-collapse border-gray-400">
              <tbody>
                <tr className="border">
                  <td className="border p-2 w-1/2"><strong>Reg. Number:</strong> {student.serialNumber}</td>
                  <td className="border p-2"><strong>Student ID:</strong> {student.studentCode}</td>
                </tr>
                <tr className="border">
                  <td className="border p-2"><strong>Full Name:</strong> {student.fullName}</td>
                  <td className="border p-2"><strong>Father's Name:</strong> {student.fatherName}</td>
                </tr>
                <tr className="border">
                  <td className="border p-2"><strong>Mother's Name:</strong> {student.motherName}</td>
                  <td className="border p-2"><strong>Gender:</strong> {student.gender}</td>
                </tr>
                <tr className="border">
                  <td className="border p-2"><strong>Date of Birth:</strong> {(student.dob)}</td>
                  <td className="border p-2"><strong>Religion:</strong> {student.religion}</td>
                </tr>
                <tr className="border">
                  <td className="border p-2"><strong>Contact:</strong> {student.contactNumber}</td>
                  <td className="border p-2"><strong>Parent Contact:</strong> {student.parentsContact}</td>
                </tr>
                <tr className="border">
                  <td className="border p-2"><strong>Email:</strong> {student.email}</td>
                  <td className="border p-2"><strong>ID Proof:</strong> {student.idProofType} - {student.idProofNumber}</td>
                </tr>
                <tr className="border">
                  <td className="border p-2"><strong>Residential Address:</strong> {student.residentialAddress}</td>
                  <td className="border p-2"><strong>Permanent Address:</strong> {student.permenantAddress}</td>
                </tr>
              </tbody>
            </table>

            {/* Course Details */}
            <h3 className="font-semibold text-base mb-2 underline">Course Information</h3>
            {courseDetails?.detailedCourses?.map((item: any, index: number) => {
              const course = item.studentCourse?.course;
              const fee = item.feeStructure;

              return (
                <table
                  className="w-full mb-3 table-fixed border border-collapse border-gray-400"
                  key={index}
                >
                  <tbody>
                    <tr className="border">
                      <td className="border p-2 w-1/2"><strong>Course Name:</strong> {course?.name}</td>
                      <td className="border p-2"><strong>Duration:</strong> {course?.durationWeeks ?? '--'} Weeks</td>
                    </tr>
                    <tr className="border">
                      <td className="border p-2"><strong>Course Amount:</strong> ₹{fee?.totalAmount ?? 'N/A'}</td>
                      <td className="border p-2"><strong>Payment Type:</strong> {fee?.paymentType ?? 'N/A'}</td>
                    </tr>
                  </tbody>
                </table>
              );
            })}

            {/* Declaration */}
            <div className="mt-6">
              <h3 className="text-base font-semibold underline mb-2">Declaration</h3>
              <p className="italic">
                I hereby declare that all the information provided above is true to the best of my knowledge.
                I agree to abide by the rules and regulations of the institute.
              </p>
            </div>  

            {/* Footer Section */}
            <div className="grid grid-cols-3 gap-4 items-end mt-4">
              <div>
                <p className="text-sm"><strong>Admission Date:</strong><br />{new Date(student.admissionDate).toLocaleDateString()}</p>
              </div>
              <div className="text-center">
                <img src="/images/logo/institute-stamp.png" alt="Institute Stamp" className="w-20 h-20 mx-auto" />
                <p className="text-xs mt-1">Institute Stamp</p>
              </div>
              <div className="text-right text-sm">
                <p className="border-t border-black w-40 mx-auto mt-8"></p>
                <p className='px-8'>Student Signature</p>
              </div>
            </div>
          </div>
        </div>
    </ModalCard>
  );
};

export default AdmissionForm;
