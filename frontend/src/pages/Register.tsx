import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRegisterMutation } from "../redux/features/auth/authApi";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const registerSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters long")
    .max(20, "Username must be under 20 characters"),
  email: z.email("Enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(50, "Password too long"),
});

type RegisterFormData = z.infer<typeof registerSchema>;

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
  });

  const [registerUser, { isLoading }] = useRegisterMutation();
  const [serverError, setServerError] = useState<string | null>(null);

  const navigate = useNavigate();
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (auth.isAuthenticated) {
      navigate("/dashboard");
    }
  }, [auth.isAuthenticated, navigate]);

  const onSubmit = async (data: RegisterFormData) => {
    setServerError(null);
    try {
      await registerUser(data).unwrap();
      toast.success("Registration successful! Please log in.");
      navigate("/login");
    } catch (error: any) {
      const message = error?.data?.message || "Registration failed.";
      setServerError(message);
      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--background))] px-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[hsl(var(--primary))] mb-2">
            Create Account
          </h1>
          <p className="text-[hsl(var(--muted-foreground))]">
            Register for HR Portal
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              {...register("username")}
              placeholder="Enter username"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm bg-transparent focus:ring-2 focus:ring-[hsl(var(--primary))] outline-none"
            />
            {errors.username && (
              <p className="text-red-500 text-xs mt-1">
                {errors.username.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="your@email.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm bg-transparent focus:ring-2 focus:ring-[hsl(var(--primary))] outline-none"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password")}
              placeholder="Enter password"
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm bg-transparent focus:ring-2 focus:ring-[hsl(var(--primary))] outline-none"
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {serverError && (
            <div className="text-center text-red-600 text-sm bg-red-50 border border-red-200 rounded-md py-2 px-3">
              {serverError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="w-full bg-black text-white py-2 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-60"
          >
            {isSubmitting || isLoading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[hsl(var(--muted-foreground))]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[hsl(var(--primary))] hover:underline font-medium"
          >
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
