import { createStore } from "redux";
import { onboardingReducer } from "./redux/onboardingReducer";
import { saveOnboardingState } from "./utils/storage";

export const store = createStore(onboardingReducer);

store.subscribe(() => {
  saveOnboardingState(store.getState());
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
