import type { PaymentInfo, PersonalProfile } from "./onboardingTypes";

export const LOGIN_SUCCESS = "LOGIN_SUCCESS";
export const SAVE_PERSONAL_PROFILE = "SAVE_PERSONAL_PROFILE";
export const SAVE_SONGS = "SAVE_SONGS";
export const SAVE_PAYMENT_INFO = "SAVE_PAYMENT_INFO";
export const SET_STEP = "SET_STEP";
export const COMPLETE_ONBOARDING = "COMPLETE_ONBOARDING";
export const RESET_ONBOARDING = "RESET_ONBOARDING";

export type OnboardingAction =
  | { type: typeof LOGIN_SUCCESS }
  | { type: typeof SAVE_PERSONAL_PROFILE; payload: PersonalProfile }
  | { type: typeof SAVE_SONGS; payload: string[] }
  | { type: typeof SAVE_PAYMENT_INFO; payload: PaymentInfo }
  | { type: typeof SET_STEP; payload: number }
  | { type: typeof COMPLETE_ONBOARDING }
  | { type: typeof RESET_ONBOARDING };

export const resetOnboarding = () => ({
  type: RESET_ONBOARDING,
});

export const loginSuccess = (): OnboardingAction => ({
  type: LOGIN_SUCCESS,
});

export const savePersonalProfile = (
  payload: PersonalProfile,
): OnboardingAction => ({
  type: SAVE_PERSONAL_PROFILE,
  payload,
});

export const saveSongs = (payload: string[]): OnboardingAction => ({
  type: SAVE_SONGS,
  payload,
});

export const savePaymentInfo = (payload: PaymentInfo): OnboardingAction => ({
  type: SAVE_PAYMENT_INFO,
  payload,
});

export const setStep = (payload: number): OnboardingAction => ({
  type: SET_STEP,
  payload,
});

export const completeOnboarding = (): OnboardingAction => ({
  type: COMPLETE_ONBOARDING,
});
