"use client";

import SidebarStepper from "@/components/onboarding/SidebarStepper";
import OnboardingNavbar from "@/components/onboarding/OnboardingNavbar";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      <OnboardingNavbar step={1} totalSteps={5} />

      <div className="grid grid-cols-[280px_1fr]">
        <aside className="bg-white border-r min-h-[calc(100vh-64px)]">
          <SidebarStepper currentStep={1} />
        </aside>

        <main className="flex justify-center p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
