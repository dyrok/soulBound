
"use client";

import { MintForm } from "@/components/MintForm";
import { Navbar } from "@/components/Navbar";

export default function University() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center p-4">
        <MintForm />
      </main>
    </div>
  );
}
