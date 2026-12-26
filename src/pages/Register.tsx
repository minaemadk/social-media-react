import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  AtSign,
  Calendar,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Mail,
  ShieldCheck,
  User,
  UserPlus,
  Users,
} from "lucide-react";
import RegisterData from "../serives/AuthServies";

const schema = z
  .object({
    name: z
      .string()
      .min(3, "Name must be at least 3 characters")
      .max(30, "Name is too long"),
    username: z
      .string()
      .min(4, "Username must be at least 4 characters")
      .max(20, "Username is too long")
      .regex(/^[a-zA-Z0-9_]+$/, "Use letters, numbers and _ only"),
    email: z.string().min(1, "Email is required").email("Enter a valid email"),
    gender: z.string().min(1, "Choose a gender"),
    dateOfBirth: z.string().min(1, "Choose your date of birth"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
        "Use an uppercase letter, a lowercase letter, a number and a symbol",
      ),
    rePassword: z.string().min(1, "Confirm your password"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "The passwords do not match",
    path: ["rePassword"],
  });

type RegisterForm = z.infer<typeof schema>;

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/80 py-3 pr-3.5 pl-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-ember-400 focus:bg-white focus:ring-4 focus:ring-ember-100";
const labelClass =
  "mb-1.5 block text-xs font-bold tracking-wide text-slate-600 uppercase";
const iconClass =
  "pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400";

export default function Register() {
  const [isloading, setIsloading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const navigate = useNavigate();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<RegisterForm>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(schema),
    mode: "all",
  });

  function signup(userdata: RegisterForm) {
    void RegisterData({ ...userdata }, setIsloading, navigate);
  }

  return (
    <div className="w-full max-w-xl animate-fade-up">
      <div className="mb-5 text-center">
        <span className="inline-flex items-center rounded-full bg-moss-50 px-3 py-1 text-[11px] font-bold tracking-wider text-moss-700 uppercase ring-1 ring-moss-100">
          New Member
        </span>
        <h1 className="font-display mt-3 text-[2.1rem] leading-tight font-bold text-ink sm:text-[2.35rem]">
          Create your account
        </h1>
        <p className="mt-1.5 text-sm text-slate-500">
          It takes less than a minute to join Root Posts.
        </p>
      </div>

      <form
        className="relative space-y-4 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card"
        onSubmit={handleSubmit(signup)}
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-moss-500 via-ember-400 to-ember-600" />

        <div className="grid gap-4 pt-1 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Full name</span>
            <div className="relative">
              <User size={16} className={iconClass} />
              <input
                {...register("name")}
                type="text"
                placeholder="Mina Emad"
                className={fieldClass}
              />
            </div>
            {errors.name && (
              <span className="mt-1.5 block text-xs font-semibold text-rose-600">
                {errors.name.message}
              </span>
            )}
          </label>

          <label className="block">
            <span className={labelClass}>Username</span>
            <div className="relative">
              <AtSign size={16} className={iconClass} />
              <input
                {...register("username")}
                type="text"
                placeholder="mina_emad"
                className={fieldClass}
              />
            </div>
            {errors.username && (
              <span className="mt-1.5 block text-xs font-semibold text-rose-600">
                {errors.username.message}
              </span>
            )}
          </label>
        </div>

        <label className="block">
          <span className={labelClass}>Email</span>
          <div className="relative">
            <Mail size={16} className={iconClass} />
            <input
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="minaemad00100@gmail.com"
              className={fieldClass}
            />
          </div>
          {errors.email && (
            <span className="mt-1.5 block text-xs font-semibold text-rose-600">
              {errors.email.message}
            </span>
          )}
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Gender</span>
            <div className="relative">
              <Users size={16} className={iconClass} />
              <select {...register("gender")} className={fieldClass}>
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            {errors.gender && (
              <span className="mt-1.5 block text-xs font-semibold text-rose-600">
                {errors.gender.message}
              </span>
            )}
          </label>

          <label className="block">
            <span className={labelClass}>Date of birth</span>
            <div className="relative">
              <Calendar size={16} className={iconClass} />
              <input
                {...register("dateOfBirth")}
                type="date"
                className={fieldClass}
              />
            </div>
            {errors.dateOfBirth && (
              <span className="mt-1.5 block text-xs font-semibold text-rose-600">
                {errors.dateOfBirth.message}
              </span>
            )}
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>Password</span>
            <div className="relative">
              <KeyRound size={16} className={iconClass} />
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="••••••••"
                className={`${fieldClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute top-1/2 right-2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {errors.password && (
              <span className="mt-1.5 block text-xs font-semibold text-rose-600">
                {errors.password.message}
              </span>
            )}
          </label>

          <label className="block">
            <span className={labelClass}>Confirm password</span>
            <div className="relative">
              <ShieldCheck size={16} className={iconClass} />
              <input
                {...register("rePassword")}
                type={showRePassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="••••••••"
                className={`${fieldClass} pr-10`}
              />
              <button
                type="button"
                onClick={() => setShowRePassword((value) => !value)}
                className="absolute top-1/2 right-2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label={showRePassword ? "Hide password" : "Show password"}
              >
                {showRePassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {errors.rePassword && (
              <span className="mt-1.5 block text-xs font-semibold text-rose-600">
                {errors.rePassword.message}
              </span>
            )}
          </label>
        </div>

        <button
          type="submit"
          disabled={isloading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-ember-600 active:scale-[0.99] disabled:opacity-60"
        >
          {isloading ? (
            <Loader2 size={17} className="animate-spin" />
          ) : (
            <UserPlus size={17} />
          )}
          {isloading ? "Creating account..." : "Create account"}
        </button>

        <p className="pt-1 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-ember-600 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}