import React, { useState } from "react";
import axios from "axios";

// Configure axios to send credentials (cookies)
axios.defaults.withCredentials = true;

export function Login() {
  const [emailID, setEmailID] = useState("sourav1976@gmail.com");
  const [password, setPassword] = useState("SecurePass_123");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent form submission and page refresh
    setMessage("");
    setError("");
    setLoading(true);

    console.log("Login button clicked, sending request...");
    console.log("Email:", emailID, "Password:", password ? "***" : "empty");

    try {
      const res = await axios.post(
        "http://localhost:5000/auth/login",
        {
          emailID,
          password,
        },
        {
          withCredentials: true,
        }
      );
      console.log("Login response:", res.data);
      setMessage(res.data.message || "Login successful!");
      setLoading(false);
    } catch (err) {
      console.log("Login error:", err);
      console.log("Error response:", err.response);
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "Login failed. Please check if the backend server is running.";
      setError(errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4">
      <div className="w-full max-w-md bg-base-200 rounded-box p-6 shadow-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              value={emailID}
              placeholder="you@example.com"
              className="input input-bordered w-full"
              onChange={(e) => setEmailID(e.target.value)}
            />
          </div>

          <div>
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              value={password}
              placeholder="••••••••"
              className="input input-bordered w-full"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-neutral w-full mt-2"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="loading loading-spinner loading-sm"></span>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        {message && (
          <div className="alert alert-success mt-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="stroke-current shrink-0 h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{message}</span>
          </div>
        )}

        {error && (
          <div className="alert alert-error mt-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="stroke-current shrink-0 h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div className="divider">OR</div>

        <p className="text-center text-sm">
          Don’t have an account?
          <a href="/signup" className="link link-primary ml-1">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
