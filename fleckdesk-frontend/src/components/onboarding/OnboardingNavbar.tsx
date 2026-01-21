"use client";

type OnboardingNavbarProps = {
  step: number;
  totalSteps: number;
};

export default function OnboardingNavbar({
  step,
  totalSteps,
}: OnboardingNavbarProps) {
  return (
    <header className="w-full border-b bg-white">
      <div className="grid grid-cols-3 items-center px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full overflow-hidden">
            <img
              src="/logo.jpg"
              alt="Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-semibold text-gray-900">
            Onboarding
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="text-sm text-gray-600">
            Step {step} of {totalSteps}
          </span>

          <div className="flex gap-1">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <span
                key={index}
                className={`h-1 w-7 rounded-full ${
                  index < step ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-600 text-sm">👤</span>
          </div>
        </div>
      </div>
    </header>
  );
}
