import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import type { RootState } from "../store";
import { resetOnboarding } from "../redux/onboardingActions";

export default function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { name, profilePicture } = useSelector(
    (state: RootState) => state.personalProfile,
  );

  function handleLogout() {
    dispatch(resetOnboarding());
    navigate("/");
  }

  return (
    <main className="page">
      <section className="card">
        {profilePicture && (
          <img src={profilePicture} alt={name} className="profile-preview" />
        )}

        <h1>Welcome {name}!</h1>

        <p>You have successfully completed the onboarding process.</p>

        <button onClick={handleLogout} style={{ marginTop: "20px" }}>
          Logout
        </button>
      </section>
    </main>
  );
}
