"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { cn } from '@/lib/utils';
import dynamic from 'next/dynamic';

const DottedSurfaceClient = dynamic(() => import('@/components/DottedSurfaceClient').then(mod => mod.DottedSurfaceClient), { ssr: false });

export function HeroClient() {
  return (
        <section className="relative w-full h-screen flex items-center justify-center">
          {/* Removed DottedSurfaceClient temporarily */}
            <div className="relative z-10 text-center space-y-4">
            <h1 className="font-mono text-4xl font-semibold">Soulbound Degree</h1>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
              Mint, view, and verify soulbound degree NFTs. A permanent,
              untransferable record of your achievements.
            </p>
            <div className="space-x-4">
              <Link href="/university">
                <Button>University Dashboard</Button>
              </Link>
              <Link href="/student">
                <Button>Student Dashboard</Button>
              </Link>
              <Link href="/employer">
                <Button>Employer Dashboard</Button>
              </Link>
            </div>
          </div>
        </section>
  );
}