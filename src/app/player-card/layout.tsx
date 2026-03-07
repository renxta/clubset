import { PageHeader, SponsorBar } from "@/components/ui";
import type { ReactNode } from "react";

export default function PlayerCardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-transparent text-white">
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header */}
        <div className="px-5 py-4 sm:px-8 sm:py-5">
          <PageHeader />
        </div>

        {/* Content — centers the PlayerCardPanel */}
        <main className="flex flex-1 items-center justify-center px-4 py-6 sm:px-8">
          <div className="w-full max-w-3xl animate-fade-in-up">
            {children}
          </div>
        </main>

        {/* Sponsors Footer */}
        <footer className="pb-6 sm:pb-8">
          <SponsorBar />
        </footer>
      </div>
    </div>
  );
}
