
"use client";

import { VerifyForm } from "@/components/VerifyForm";
import { Navbar } from "@/components/Navbar";

export default function Employer() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <VerifyForm />
      </main>
    </div>
  );
}
