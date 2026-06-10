import {
  COMPLETE_ONBOARDING,
  LOGIN_SUCCESS,
  RESET_ONBOARDING,
  SAVE_PAYMENT_INFO,
  SAVE_PERSONAL_PROFILE,
  SAVE_SONGS,
  SET_STEP,
  type OnboardingAction,
} from "./onboardingActions";

import {
  initialOnboardingState,
  type OnboardingState,
} from "./onboardingTypes";

import { loadOnboardingState } from "../utils/storage";

const persistedState = loadOnboardingState();

export function onboardingReducer(
  state: OnboardingState = persistedState || initialOnboardingState,
  action: OnboardingAction,
): OnboardingState {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return {
        ...state,
        isLoggedIn: true,
        currentStep: state.currentStep || 1,
      };

    case SAVE_PERSONAL_PROFILE:
      return {
        ...state,
        personalProfile: action.payload,
        currentStep: 2,
      };

    case SAVE_SONGS:
      return {
        ...state,
        songs: action.payload,
        currentStep: 3,
      };

    case SAVE_PAYMENT_INFO:
      return {
        ...state,
        paymentInfo: action.payload,
        currentStep: 4,
      };

    case SET_STEP:
      return {
        ...state,
        currentStep: action.payload,
      };

    case COMPLETE_ONBOARDING:
      return {
        ...state,
        isCompleted: true,
      };
    case RESET_ONBOARDING:
      localStorage.removeItem("azodha_onboarding_state");

      return {
        ...initialOnboardingState,
      };

    default:
      return state;
  }
}
