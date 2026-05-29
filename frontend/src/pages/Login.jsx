import { useState } from "react";

import { useAuth } from "../context/AuthContext";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function Login() {
  const { login } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      await login(email, password);

      toast.success("Login successful");

      navigate("/dashboard");

    } catch (err) {
      toast.error(
        "Invalid email or password"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex items-center justify-center
        relative overflow-hidden
        bg-gradient-to-br
        from-indigo-50
        via-white
        to-cyan-50
      "
    >

      {/* Decorative Background */}
      <div
        className="
          absolute top-10 left-10
          w-72 h-72
          bg-indigo-300
          rounded-full
          blur-3xl
          opacity-30
        "
      />

      <div
        className="
          absolute bottom-10 right-10
          w-72 h-72
          bg-cyan-300
          rounded-full
          blur-3xl
          opacity-30
        "
      />

      {/* Login Card */}
      <div
        className="
          relative
          w-full max-w-md
          bg-white/80
          backdrop-blur-xl
          border border-gray-200
          shadow-xl
          rounded-3xl
          p-8
        "
      >

        {/* Header */}
        <div className="text-center mb-6">

          <h1
            className="
              text-3xl
              font-bold
              text-indigo-600
            "
          >
            PMIS
          </h1>

          <p
            className="
              text-sm
              text-gray-500
              mt-1
            "
          >
            Project Management Information
            System
          </p>

        </div>

        {/* Title */}
        <h2
          className="
            text-2xl
            font-semibold
            text-gray-800
            text-center
            mb-6
          "
        >
          Welcome back 👋
        </h2>

        {/* Inputs */}
        <div className="space-y-4">

          <Input
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

        </div>

        {/* Login Button */}
        <div className="mt-6">

          <Button
            onClick={handleLogin}
            className="w-full"
          >
            {loading
              ? "Signing In..."
              : "Login"}
          </Button>

        </div>

        {/* Footer */}
        <p
          className="
            text-sm
            text-center
            mt-6
            text-gray-500
          "
        >
          Don’t have an account?{" "}

          <span
            onClick={() =>
              navigate("/register")
            }
            className="
              text-indigo-600
              font-medium
              cursor-pointer
              hover:underline
            "
          >
            Create account
          </span>

        </p>

      </div>
    </div>
  );
}