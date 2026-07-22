export default function ProgressBar({ currentStep, totalSteps, steps }) {
  const percentage = ((currentStep + 1) / totalSteps) * 100;
  const stepNames = ["Personal", "Employment", "Loan", "Review"];

  return (
    <div className="mb-8">
      <div className="flex justify-between mb-2">
        <span className="font-semibold">Loan Application</span>

        <span>{percentage}%</span>
      </div>

      <div className="w-full h-3 bg-gray-200 rounded-full">
        <div
          className="h-3 bg-blue-600 rounded-full transition-all duration-300"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      <div className="flex justify-between mt-3 text-sm">
        {stepNames.map((step, index) => (
          <span
            key={step}
            className={
              index <= currentStep
                ? "font-semibold text-blue-600"
                : "text-gray-500"
            }
          >
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}
