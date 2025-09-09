import { useState } from "react";
import apiClient from "../../services/api-client";
import ErroAlert from "../ErroAlert";

const ResetPasswordRequest = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      await apiClient.post("/auth/users/reset_password/", { email });
      setMessage("If the email exists, a password reset link has been sent.");
    } catch (err) {
      setError("Failed to send reset link. Please check the email.");
      console.error(err);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200">
      <div className="card w-full max-w-md bg-base-100 shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4">Reset Password</h2>
        {message && (
          <div role="alert" className="alert alert-success mb-3">
            <span>{message}</span>
          </div>
        )}
        {error && <ErroAlert error={error} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary w-full">
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordRequest;
