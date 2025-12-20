import React, { useState } from "react";
import axios from "axios";

export function Login() {
  const [emailId, setEmailId] = useState("sourav1976@gmail.com");
  const [password, setPassword] = useState("SecurePass_123");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/auth/login", {
        emailId: emailId,
        password: password,
      });
    } catch (err) {
      res.error(err);
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4">
      <div className="w-full max-w-md bg-base-200 rounded-box p-6 shadow-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>

        <form className="space-y-4">
          <div>
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              value={emailId}
              placeholder="you@example.com"
              className="input input-bordered w-full"
              onChange={(e) => setEmailId(e.target.value)}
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

          <button className="btn btn-neutral w-full mt-2" onClick={handleLogin}>
            Login
          </button>
        </form>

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
