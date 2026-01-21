type Props = {
  step: number;
};

export default function OnboardingHeader({ step }: Props) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold mt-1">
        Company Information
      </h2>
      <p className="text-gray-500 mt-1">
        Tell us about your organization
      </p>
    </div>
  );
}
