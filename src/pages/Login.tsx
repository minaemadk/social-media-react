import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import {
  Loader2,
  KeyRound,
  EyeOff,
  Eye,
  AtSign,
  ArrowRightToLine,
} from "lucide-react";
import { LoginData } from "../serives/AuthServies";

const schema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
      "Use an uppercase letter, a lowercase letter, a number and a symbol",
    ),
  email: z.string().min(1, "Email is required").email("Enter a valid email"),
});

type LoginForm = z.infer<typeof schema>;

export default function Login() {
  const nav = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginloading, setIsLoginloading] = useState(false);

  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm<LoginForm>({
    defaultValues: { email: "", password: "" },
    mode: "all",
    resolver: zodResolver(schema),
  });

  function signin(data: LoginForm) {
    void LoginData(data, nav, setIsLoginloading);
  }

  return (
    <div className="w-full max-w-md animate-fade-up">
      <div className="mb-6 text-center">
        <span className="inline-flex items-center rounded-full bg-ember-50 px-3 py-1 text-[11px] font-bold tracking-wider text-ember-700 uppercase ring-1 ring-ember-200">
          Member Sign In
        </span>
        <h1 className="font-display mt-3 text-[2.1rem] leading-tight font-bold text-ink sm:text-[2.35rem]">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          Sign in to pick up where you left off.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(signin)}
        className="relative space-y-4 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-ember-600 via-ember-400 to-moss-500" />

        <label className="block pt-1">
          <span className="mb-1.5 block text-xs font-bold tracking-wide text-slate-600 uppercase">
            Email
          </span>

          <div className="relative">
            <input
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="minaemad00100@gmail.com"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-3 pr-3.5 pl-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-ember-400 focus:bg-white focus:ring-4 focus:ring-ember-100"
            />
            <AtSign
              size={17}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
            />
          </div>

          {errors.email && (
            <span className="mt-1.5 block text-xs font-semibold text-rose-600">
              {errors.email.message}
            </span>
          )}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold tracking-wide text-slate-600 uppercase">
            Password
          </span>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute top-1/2 right-2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>

            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-3 pr-11 pl-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-ember-400 focus:bg-white focus:ring-4 focus:ring-ember-100"
            />

            <KeyRound
              size={17}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
            />
          </div>

          {errors.password && (
            <span className="mt-1.5 block text-xs font-semibold text-rose-600">
              {errors.password.message}
            </span>
          )}
        </label>

        <button
          disabled={loginloading}
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-ember-600 active:scale-[0.99] disabled:opacity-60"
        >
          {loginloading ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <ArrowRightToLine size={17} />
          )}
          {loginloading ? "Signing in..." : "Sign in"}
        </button>

        <p className="pt-1 text-center text-sm text-slate-500">
          New to Root Posts?{" "}
          <Link
            to="/register"
            className="font-semibold text-ember-600 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}