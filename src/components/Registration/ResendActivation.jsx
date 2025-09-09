import { useState } from "react";
import apiClient from "../../services/api-client";
import ErroAlert from "../ErroAlert";

const ResendActivation = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const res = await apiClient.post("/auth/users/resend_activation/", {
        email,
      });
      setMessage("Activation email has been resent. Please check your inbox.");
    } catch (err) {
      setError("Failed to resend activation. Please check your email.");
      console.error(err);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200">
      <div className="card w-full max-w-md bg-base-100 shadow-xl p-6">
        <h2 className="text-xl font-bold mb-4">Resend Activation Link</h2>
        {message && (
          <div role="alert" className="alert alert-success mb-3">
            <span>{message}</span>
          </div>
        )}
        {error && <ErroAlert error={error} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your registered email"
            className="input input-bordered w-full"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary w-full">
            Resend Activation
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResendActivation;
