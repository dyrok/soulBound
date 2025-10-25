import { Button } from "@/components/ui/button";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      {/* DottedSurface sits behind everything */}
      <DottedSurface />

      {/* Main UI sits above, pure drip */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <Navbar>
        </Navbar>

        {/* Centered Content */}
        <main className="flex-1 flex items-center justify-center">
          <section className="w-full flex flex-col items-center justify-center gap-8">
            <h1 className="font-mono text-4xl md:text-5xl font-semibold text-center mt-24 mb-2">
              Welcome to Soulbound Degree
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-center max-w-xl mb-6">
              Mint, view, and verify soulbound degree NFTs.<br />
              A permanent, untransferable record of your achievements.
            </p>
            <div className="flex flex-col md:flex-row gap-6 w-full max-w-md justify-center items-center z-50">
              <Button asChild className="w-full md:w-56 h-16 text-lg font-semibold shadow-lg z-50">
                <Link href="/university">University Dashboard</Link>
              </Button>
              <Button asChild className="w-full md:w-56 h-16 text-lg font-semibold shadow-lg z-50">
                <Link href="/student">Student Dashboard</Link>
              </Button>
              <Button asChild className="w-full md:w-56 h-16 text-lg font-semibold shadow-lg z-50">
                <Link href="/employer">Employer Dashboard</Link>
              </Button>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t mt-auto">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            © 2024 Soulbound Degree. All rights reserved.
          </p>
          <nav className="sm:ml-auto flex gap-4 sm:gap-6">
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Terms of Service
            </Link>
            <Link className="text-xs hover:underline underline-offset-4" href="#">
              Privacy
            </Link>
          </nav>
        </footer>
      </div>
    </>
  );
}
