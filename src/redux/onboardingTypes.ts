export type PersonalProfile = {
  name: string;
  age: string;
  email: string;
  profilePicture: string;
};

export type PaymentInfo = {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
};

export type OnboardingState = {
  isLoggedIn: boolean;
  currentStep: number;
  personalProfile: PersonalProfile;
  songs: string[];
  paymentInfo: PaymentInfo;
  isCompleted: boolean;
};

export const initialOnboardingState: OnboardingState = {
  isLoggedIn: false,
  currentStep: 1,
  personalProfile: {
    name: "",
    age: "",
    email: "",
    profilePicture: "",
  },
  songs: [""],
  paymentInfo: {
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  },
  isCompleted: false,
};
