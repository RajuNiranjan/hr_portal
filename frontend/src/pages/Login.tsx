import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { setCredentials } from "../redux/features/auth/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useLoginMutation } from "../redux/features/auth/authApi";
import type { RootState } from "../redux/store";
import { useEffect, useState } from "react";

const loginSchema = z.object({
  email: z.email("Enter valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });

  const [loginUser, { isLoading }] = useLoginMutation();
  const [serverError, setServerError] = useState<string | null>(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (auth.isAuthenticated) {
      navigate("/dashboard");
    }
  }, [auth.isAuthenticated, navigate]);

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    try {
      const res = await loginUser(data).unwrap();
      dispatch(
        setCredentials({ user: res.user, accessToken: res.access_token })
      );
      navigate("/dashboard");
    } catch (error: any) {
      const errMsg =
        error?.data?.message ||
        "Something went wrong while logging in. Please try again.";
      setServerError(errMsg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--background))] px-4">
      <div className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[hsl(var(--primary))] mb-2">
            Welcome Back
          </h1>
          <p className="text-[hsl(var(--muted-foreground))]">
            Login to your HR Portal account
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
            {isSubmitting || isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[hsl(var(--muted-foreground))]">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-[hsl(var(--primary))] hover:underline font-medium"
          >
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
