import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "./store";
import LoginPage from "./Pages/LoginPage";
import HomePage from "./Pages/HomePage";
import OnboardingLayout from "./onboarding/OnboardingLayout.tsx";

export default function App() {
  const { isLoggedIn, isCompleted } = useSelector((state: RootState) => state);

  return (
    <Routes>
      <Route
        path="/"
        element={
          isCompleted ? (
            <Navigate to="/home" replace />
          ) : isLoggedIn ? (
            <Navigate to="/onboarding" replace />
          ) : (
            <LoginPage />
          )
        }
      />

      <Route
        path="/onboarding"
        element={
          isCompleted ? (
            <Navigate to="/home" replace />
          ) : isLoggedIn ? (
            <OnboardingLayout />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/home"
        element={isCompleted ? <HomePage /> : <Navigate to="/" replace />}
      />
    </Routes>
  );
}
