"use client";
import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";
import Link from "next/link";
import React, { useState } from "react";
import { useCustomerRegister } from "@/hooks/useRegisterCustomer";

export default function RegisterForm() {
  const [password, setPassword] = useState("");
  const [serialNo, setSerialNo] = useState("");
  const [uniqueKey, setUniqueKey] = useState("");
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const {mutate, error, isSuccess, isPending } = useCustomerRegister();

   // Handle Email Validation
  const [emailError, setEmailError] = useState(false);
  const validateEmail = (value: string) => {
    const isValidEmail =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
    setEmailError(!isValidEmail);
    return isValidEmail;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!serialNo || !uniqueKey || !email) {
      alert("All fields are required.");
      return;
    }

    if (emailError) {
      alert("Please enter a valid email.");
      return;
    }

    mutate({ serialNo, uniqueKey, email });
  };

  console.log("Get Email and Password", email, password);

  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full">
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <p className="text-sm text-error-500 mt-2">
              {error instanceof Error ? error.message : String(error) ? error: ""}
            </p>

            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Sign In
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and Customer Credential to register!
            </p>
          </div>
          <div>
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">

                {/* Success Input */}
                <div>
                  <Label>Serial No.</Label>
                  <Input
                    type="text"
                    name="serialNo"
                   
                    onChange={(e) => setSerialNo(e.target.value)} value={serialNo}
                    placeholder="XBS20DHID38VBJ"
                  
                  />
                </div>
                <div>
                  <Label>Unique Key</Label>
                  <Input
                    type="text"
                    name="uniqueKey"
                 
                    onChange={(e) => setUniqueKey(e.target.value)} value={uniqueKey}
                    placeholder="sdcd8fsfgzf6"
                   
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={email}
                    success={!emailError}
                    onChange={handleEmailChange}
                    placeholder="info@gmail.com"
                    hint={!emailError ? "Valid email!" : ""}
                  />
                </div>
                <div>
                  <Button className="w-full" size="sm">
                    {isPending ? "Signing In..." : "Sign in"}
                  </Button>
                </div>
              </div>
            </form>

            <div className="mt-5">
              <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
                Don&apos;t have an account? {""}
                <Link
                  href="/signup"
                  className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                >
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
  