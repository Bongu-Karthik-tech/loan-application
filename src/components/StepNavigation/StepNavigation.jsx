export default function StepNavigation({
  onPrevious,
  onNext,
  isFirstStep,
  isLastStep,
}) {
  return (
    <div className="mt-8 flex justify-between">
      <button
        onClick={onPrevious}
        disabled={isFirstStep}
        className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Previous
      </button>

      <button className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
        Save Draft
      </button>

      <button
        onClick={onNext}
        disabled={isLastStep}
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  );
}
