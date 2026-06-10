import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { loginSuccess } from "../redux/onboardingActions";

const VALID_USERNAME = "user123";
const VALID_PASSWORD = "password123";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const isValidUser =
      username.trim() === VALID_USERNAME && password === VALID_PASSWORD;

    if (!isValidUser) {
      setLoginError("Please enter valid username and password.");
      return;
    }

    dispatch(loginSuccess());
    navigate("/onboarding");
  }

  return (
    <main className="page">
      <section className="card">
        <h1>Login</h1>

        <p className="hint">Demo Credentials: user123 / password123</p>

        <form onSubmit={handleLogin} className="form">
          <label>
            Username
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter username"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
            />
          </label>

          {loginError && <p className="error">{loginError}</p>}

          <button type="submit">Login</button>
        </form>
      </section>
    </main>
  );
}
