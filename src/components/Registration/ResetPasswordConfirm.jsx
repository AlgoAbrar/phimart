import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import apiClient from "../../services/api-client";
import ErroAlert from "../ErroAlert";

const ResetPasswordConfirm = () => {
  const { uid, token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      await apiClient.post("/auth/users/reset_password_confirm/", {
        uid,
        token,
        new_password: password,
      });
      setMessage("Password has been reset successfully.");
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      setError("Failed to reset password. The link may be invalid or expired.");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <div className="card bg-base-100 shadow-xl p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Reset Your Password</h2>
        {message && (
          <div role="alert" className="alert alert-success mb-3">
            <span>{message}</span>
          </div>
        )}
        {error && <ErroAlert error={error} />}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="New Password"
            className="input input-bordered w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            className="input input-bordered w-full"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary w-full">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPasswordConfirm;
