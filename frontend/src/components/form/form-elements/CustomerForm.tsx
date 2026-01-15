"use client";
import React, { useState, useEffect } from 'react';
import Label from '../Label';
import Input from '../input/InputField';
import Select from '../Select';
import { ChevronDownIcon } from '../../../icons';
import ModalCard from '@/components/common/ModalCard';
import Button from '@/components/ui/button/Button';
import Alert from '@/components/ui/alert/Alert';
import { EnvelopeIcon } from '@/icons';
import PhoneInput from '../group-input/PhoneInput';
import DropzoneComponent from './DropZone';
import DropzonBoxComponent from './DropBox';
import { useCreateCustomer } from '@/hooks/useCreateCustomer';

interface DefaultInputsProps {
  onCloseModal: () => void;
}

interface CustomerData {
  serialNo: string;
  uniqueKey: string;
}

function generateSerialNumber() {
  const prefix = 'SN';
  const timestamp = Date.now().toString(36).toUpperCase(); // base36 timestamp
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `${prefix}-${timestamp}-${random}`;
}

function generateUniqueKey() {
  return Math.random().toString(36).substring(2, 10).toUpperCase() + Date.now().toString(36).toUpperCase();
}


export default function CustomerForm({ onCloseModal }: DefaultInputsProps) {
  const [customer, setCustomer] = useState<CustomerData>({
    serialNo: "",
    uniqueKey: "",
  });


    // New state for alert
  const [alert, setAlert] = useState<{ show: boolean; title: string; message: string; variant: string }>({
    show: false,
    title: '',
    message: '',
    variant: '',
  });

  const [errors, setErrors] = useState<Partial<CustomerData>>({});
  const  { createCustomer } = useCreateCustomer();
   const countries = [
    { code: "IN", label: "+91" },
    { code: "US", label: "+1" },
    { code: "GB", label: "+44" },
    { code: "CA", label: "+1" },
    { code: "AU", label: "+61" },
  ];

  const options = [
    { value: "aadhar card", label: "Aadhar Card" },
    { value: "pan card", label: "Pan Card" },
    { value: "other", label: "Other" },
  ];

  const paymentTypeOption = [
    { value: "ONE_TIME", label: "One Time" },
    { value: "INSTALLMENT", label: "Installment" },
  ];

  useEffect(() => {
  const serialNo = generateSerialNumber();
  const uniqueKey = generateUniqueKey();

    setCustomer({
      serialNo,
      uniqueKey,
    });
  }, []);


  const validate = () => {
    const newErrors: Partial<CustomerData> = {};

    if (!customer.serialNo.trim()) {
      newErrors.serialNo = "Serial No. is required.";
    }

     if (!customer.uniqueKey.trim()) {
      newErrors.uniqueKey = "Unique Key is required.";
    }


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChangeNew = (field: keyof CustomerData, value: string) => {
    setCustomer((prev) => ({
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
  const createNewCustomerPayload = {
    token,
    serialNo: customer.serialNo,
    uniqueKey: customer.uniqueKey,
  };

  try {
    await createCustomer(createNewCustomerPayload);
    // reset form and show success alert as before

    // Wait 3 seconds before showing alert
        setAlert({
          show: true,
          title: "Customer Created",
          message: "Your Customer Credential has been successfully submitted.",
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

  console.log("get All customer form data:", customer);

  return (
    <ModalCard title="Customer Unique Key Creation" oncloseModal={onCloseModal}>
      <div className="space-y-6">
        {alert.show && 
        (<Alert
            variant={alert.title === "Customer Created" ? "success" : "error"}
            title={alert.title}
            message={alert.message}
            showLink={false}
          />)}
        <div>
        <Label>Serial No.</Label>
        <Input
                      type="text"
                      success
                      placeholder="Info Demo"
                      value={customer.serialNo}
                      onChange={(e) => handleChangeNew("serialNo", e.target.value)}  
        />
        {errors.serialNo && <p className="text-red-500 text-sm">{errors.serialNo}</p>}
        </div>

        <div>
        <Label>Unique Key</Label>
        <Input
                      type="text"
                      success
                      placeholder="Info Demo"
                      value={customer.uniqueKey}
                      onChange={(e) => handleChangeNew("uniqueKey", e.target.value)}  
        />
        {errors.uniqueKey && <p className="text-red-500 text-sm">{errors.uniqueKey}</p>}
        </div>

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
