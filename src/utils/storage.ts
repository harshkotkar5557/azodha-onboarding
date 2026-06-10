import {
  initialOnboardingState,
  type OnboardingState,
} from "../redux/onboardingTypes";

const STORAGE_KEY = "azodha_onboarding_state";

export function loadOnboardingState(): OnboardingState {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY);

    if (!savedState) {
      return initialOnboardingState;
    }

    return {
      ...initialOnboardingState,
      ...JSON.parse(savedState),
    };
  } catch {
    return initialOnboardingState;
  }
}

export function saveOnboardingState(state: OnboardingState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
