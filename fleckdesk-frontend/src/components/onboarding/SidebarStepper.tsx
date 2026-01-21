type Props = {
  currentStep: number;
};

const steps = [
  "Company Information",
  "Admin Information",
  "Invite Agent",
  "Support Channels",
  "Brand & First Ticket",
];

export default function SidebarStepper({ currentStep }: Props) {
  return (
    <div className="p-6">
      <h1 className="font-semibold text-lg mb-8">Onboarding</h1>

      <ul className="relative space-y-4">
        <span className="absolute left-[22px] top-12 bottom-4 w-px bg-gray-300" />

        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;

          return (
            <li key={step} className="relative">
              <div
                className={`flex items-center gap-3 px-3 py-2 rounded-xl ${
                  isActive ? "bg-blue-50" : ""
                }`}
              >
                <span
                  className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-sm ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "bg-gray-300 text-gray-600"
                  }`}
                >
                  {stepNumber}
                </span>

                <span
                  className={`whitespace-nowrap ${
                    isActive
                      ? "text-gray-900 font-medium"
                      : "text-gray-500"
                  }`}
                >
                  {step}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
