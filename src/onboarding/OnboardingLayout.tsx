import { useSelector } from "react-redux";

import type { RootState } from "../store";
import StepPersonalProfile from "./StepPersonalProfile";
import StepSongs from "./StepSongs";
import StepPayment from "./StepPayment";
import StepSuccess from "./StepSuccess";

const stepLabels = ["Personal Profile", "Favorite Songs", "Payment", "Success"];

export default function OnboardingLayout() {
  const currentStep = useSelector((state: RootState) => state.currentStep);

  return (
    <main className="page">
      <section className="card wide-card">
        <h1>Onboarding</h1>

        <div className="steps">
          {stepLabels.map((label, index) => {
            const stepNumber = index + 1;

            return (
              <span
                key={label}
                className={stepNumber === currentStep ? "active-step" : ""}
              >
                {stepNumber}. {label}
              </span>
            );
          })}
        </div>

        {currentStep === 1 && <StepPersonalProfile />}
        {currentStep === 2 && <StepSongs />}
        {currentStep === 3 && <StepPayment />}
        {currentStep === 4 && <StepSuccess />}
      </section>
    </main>
  );
}
