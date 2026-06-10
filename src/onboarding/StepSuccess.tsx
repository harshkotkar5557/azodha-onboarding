import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { completeOnboarding, setStep } from "../redux/onboardingActions";

export default function StepSuccess() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleFinish() {
    dispatch(completeOnboarding());
    navigate("/home");
  }

  return (
    <div className="success-box">
      <h2>Onboarding Completed</h2>

      <p>
        Your profile, favorite songs, and payment information have been saved.
      </p>

      <div className="actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => dispatch(setStep(3))}
        >
          Back
        </button>

        <button type="button" onClick={handleFinish}>
          Go to Home
        </button>
      </div>
    </div>
  );
}
