type OnboardingFooterProps = {
  isNextDisabled?: boolean;
  onBack?: () => void;
  onNext?: () => void;
};

export default function OnboardingFooter({
  isNextDisabled = false,
  onBack,
  onNext,
}: OnboardingFooterProps) {
  return (
    <div className="flex justify-between items-center mt-8">
      <button
        type="button"
        onClick={onBack}
        className="
          px-6 py-2
          border rounded-md
          text-sm font-medium
          text-gray-700
          transition-all
          hover:bg-gray-100
          active:scale-90
        "
      >
        Back
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={isNextDisabled}
        className={`
          px-6 py-2
          rounded-md
          text-sm font-medium
          text-white
          transition-all
          active:scale-90
          ${
            isNextDisabled
              ? "bg-blue-600 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }
        `}
      >
        Next →
      </button>
    </div>
  );
}
