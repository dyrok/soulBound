"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useEffect, useState } from "react";

export function Navbar() {
  const [isWeb3ModalReady, setIsWeb3ModalReady] = useState(false);

  useEffect(() => {
    // Check if the custom element is defined
    if (typeof window !== 'undefined' && customElements.get('w3m-button')) {
      setIsWeb3ModalReady(true);
    } else {
      // Fallback if Web3Modal is not ready (e.g., projectId not set)
      const timeout = setTimeout(() => {
        if (typeof window !== 'undefined' && customElements.get('w3m-button')) {
          setIsWeb3ModalReady(true);
        }
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, []);

  return (
    <header className="px-4 lg:px-6 h-14 flex items-center fixed top-0 left-0 right-0 z-20 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-sm">
      <Link className="flex items-center justify-center" href="/">
        <GraduationCap className="h-6 w-6 mr-2" />
        <span className="text-lg font-semibold">Soulbound Degree</span>
      </Link>
      <nav className="ml-auto hidden lg:flex gap-4 sm:gap-6 items-center">
        <Link className="text-sm font-medium hover:underline underline-offset-4" href="/university">
          University
        </Link>
        <Link className="text-sm font-medium hover:underline underline-offset-4" href="/student">
          Student
        </Link>
        <Link className="text-sm font-medium hover:underline underline-offset-4" href="/employer">
          Employer
        </Link>
        {isWeb3ModalReady ? <w3m-button /> : <Button variant="outline">Connect Wallet</Button>}
      </nav>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden ml-auto">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <Link className="flex items-center justify-center mb-6" href="/">
            <GraduationCap className="h-6 w-6 mr-2" />
            <span className="text-lg font-semibold">Soulbound Degree</span>
          </Link>
          <div className="grid gap-2 py-6">
            <Link className="flex w-full items-center py-2 text-lg font-semibold" href="/university">
              University
            </Link>
            <Link className="flex w-full items-center py-2 text-lg font-semibold" href="/student">
              Student
            </Link>
            <Link className="flex w-full items-center py-2 text-lg font-semibold" href="/employer">
              Employer
            </Link>
            {isWeb3ModalReady ? <w3m-button /> : <Button variant="outline">Connect Wallet</Button>}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}