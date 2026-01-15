"use client";
import React, { useState, useEffect } from 'react';
import Label from '../Label';
import Input from '../input/InputField';
import Select from '../Select';
import { ChevronDownIcon } from '../../../icons';
import ModalCard from '@/components/common/ModalCard';
import Button from '@/components/ui/button/Button';
import { useCreateEnquiry } from "@/hooks/useCreateCustomer";
import Alert from '@/components/ui/alert/Alert';
import { EnvelopeIcon } from '@/icons';
import PhoneInput from '../group-input/PhoneInput';
import DropzoneComponent from './DropZone';
import DropzonBoxComponent from './DropBox';
import { useCreateAdmission } from '@/hooks/useCreateAdmission';
import { useCreateCourse } from '@/hooks/useCreateCourse';

interface DefaultInputsProps {
  onCloseModal: () => void;
  studentId: string;
}


interface NewEnquiryData {
  course: string;
  admissionDate: any;
  feeAmount: string;
  paymentType: string;

}

export default function CourseForm({ onCloseModal, studentId }: DefaultInputsProps) {
    console.log("get enquiry data in admission form:", studentId);

  const [filledenquirydata, setFilledEnquiryData] = useState<NewEnquiryData>({
    course: "",
    admissionDate: "",
    feeAmount: "",
    paymentType: "",
  })

  const [selectedProfilePicture, setSelectedProfilePicture] = useState<File | null>(null);

    // New state for alert
  const [alert, setAlert] = useState<{ show: boolean; title: string; message: string; variant: string }>({
    show: false,
    title: '',
    message: '',
    variant: '',
  });

  const [errors, setErrors] = useState<Partial<NewEnquiryData>>({});
  const { mutate: createCourse } = useCreateCourse();
   const countries = [
    { code: "IN", label: "+91" },
    { code: "US", label: "+1" },
    { code: "GB", label: "+44" },
    { code: "CA", label: "+1" },
    { code: "AU", label: "+61" },
  ];
  console.log("useEffect triggered — enquiryData:", studentId);


  const options = [
    { value: "aadhar card", label: "Aadhar Card" },
    { value: "pan card", label: "Pan Card" },
    { value: "other", label: "Other" },
  ];

  const paymentTypeOption = [
    { value: "ONE_TIME", label: "One Time" },
    { value: "INSTALLMENT", label: "Installment" },
  ];

  const validate = () => {
    const newErrors: Partial<NewEnquiryData> = {};

    // if (!newEnquiry.source.trim()) {
    //   newErrors.source = "Source is required.";
    // }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof NewEnquiryData, value: string) => {
    setFilledEnquiryData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error on change
    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };


  const handleSubmit = async () => {
  if (!validate()) {
    console.warn("Validation failed:", errors);
    return;
  }

  const token = sessionStorage.getItem("token");
  if (!token) {
    throw new Error("Token not available");
  }

  // Combine all data
  const admissionPayload = {
    token,
    id: studentId,
    course: filledenquirydata.course,
    admissionDate: filledenquirydata.admissionDate,
    feeAmount: filledenquirydata.feeAmount,
    paymentType: filledenquirydata.paymentType,

  };

  try {
    await createCourse(admissionPayload);
    // reset form and show success alert as before

    // Wait 3 seconds before showing alert
        setAlert({
          show: true,
          title: "Enquiry Created",
          message: "Your enquiry has been successfully submitted.",
          variant: "success",
        });
      
      // Close modal after showing alert for 2 seconds (for example)
        setTimeout(() => {
          onCloseModal();
        }, 3000); 


  } catch (error) {
    // handle error
  }
};

  console.log("get All Admission form editable data:", filledenquirydata)

  return (
    <ModalCard title="Course Form" oncloseModal={onCloseModal}>
      <div className="space-y-6">
        {alert.show && 
        (<Alert
            variant={alert.title === "Student Created" ? "success" : "error"}
            title={alert.title}
            message={alert.message}
            showLink={false}
          />)}


        <div>
        <Label>Course</Label>
        <Input
                      type="text"
                      placeholder="Ex. Full Stack Developer"
                      value={filledenquirydata.course}   
                      onChange={(e) => handleChange("course", e.target.value)}    
        />
        {errors.course && <p className="text-red-500 text-sm">{errors.course}</p>}
        </div>



        <div>
        <Label>Fee Amount</Label>
        <Input
                      type="text"
                      placeholder="Ex. Mumbai, Maharashtra"
                      value={filledenquirydata.feeAmount} 
                      onChange={(e) => handleChange("feeAmount", e.target.value)}      
        />
        {errors.course && <p className="text-red-500 text-sm">{errors.course}</p>}
        </div>

        <div>
          <Label>Select Payment Type</Label>
          <div className="relative">
            <Select
              options={paymentTypeOption}
              placeholder="Select an option"
              onChange={(value) => handleChange("paymentType", value)}
              className="dark:bg-dark-900"
            />
            <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
              <ChevronDownIcon />
            </span>
          </div>
        </div>

        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Admission Date</label>
          <input
            type="datetime-local"
            className="w-full border border-gray-300 dark:border-gray-700 rounded px-3 py-2 text-sm bg-white dark:bg-gray-900 text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
            value={filledenquirydata.admissionDate}
            onChange={(e) => handleChange("admissionDate", e.target.value)} 
          />

        <div className="flex items-center gap-3 px-2 mt-6 lg:justify-end">
          <Button size="sm" variant="outline" onClick={onCloseModal}>
            Close
          </Button>
          <Button size="sm" onClick={handleSubmit}>
            Save
          </Button>
        </div>
      </div>
    </ModalCard>
  );
}
