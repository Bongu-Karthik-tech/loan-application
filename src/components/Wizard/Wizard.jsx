import { useState } from "react";

import PersonalInfo from "../../pages/PersonalInfo/PersonalInfo";
import Employment from "../../pages/Employment/Employment";
import LoanDetails from "../../pages/LoanDetails/LoanDetails";
import Review from "../../pages/Review/Review";
import StepNavigation from "../StepNavigation/StepNavigation";
import ProgressBar from "../ProgressBar/ProgressBar";

export default function Wizard() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [PersonalInfo, Employment, LoanDetails, Review];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentStep = steps[currentStep];

  return (
    <div className="max-w-4xl mx-auto p-8">
      <ProgressBar currentStep={currentStep} totalSteps={steps.length} />

      <CurrentStep />

      <StepNavigation
        onPrevious={previousStep}
        onNext={nextStep}
        isFirstStep={currentStep === 0}
        isLastStep={currentStep === steps.length - 1}
      />
    </div>
  );
}
