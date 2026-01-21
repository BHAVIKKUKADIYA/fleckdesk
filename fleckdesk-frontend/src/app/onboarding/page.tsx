"use client";

import OnboardingHeader from "@/components/onboarding/OnboardingHeader";
import OnboardingFooter from "@/components/onboarding/OnboardingFooter";
import CompanyInformationForm from "../../../features/company/CompanyInformationForm";

export default function OnboardingPage() {
  return (
    <div className="w-full max-w-[820px] bg-white rounded-lg shadow shadow px-8 py-6 mx-auto my-12">
      <OnboardingHeader step={1} />

      <CompanyInformationForm />

      <OnboardingFooter
        isNextDisabled={true}
        onBack={() => console.log("Back clicked")}
        onNext={() => console.log("Next clicked")}
      />
    </div>
  );
}
