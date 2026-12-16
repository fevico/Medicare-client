import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Eye,
  EyeOff,
  Heart,
  LogIn,
  ShieldCheck,
} from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    description: "Separate dashboards for admins and doctors.",
  },
  {
    icon: Heart,
    title: "Live Patient Monitoring",
    description: "Real-time vitals, ECG, and care timelines.",
  },
  {
    icon: CalendarDays,
    title: "Smart Scheduling",
    description: "Appointments, shifts, and room management.",
  },
];

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const isReady = email.trim().length > 0 && password.trim().length > 0;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen w-full bg-[#F7F9FC]">
      {/* Left Brand & Highlights Panel */}
      <aside className="hidden w-[34.5%] shrink-0 flex-col justify-between bg-[#284094] px-10 py-11 text-white lg:flex">
        {/* Top Brand */}
        <div>
          <Link to="/" className="inline-block">
            <h1 className="text-[22px] font-bold tracking-tight text-white">
              MedCentral MS
            </h1>
            <p className="mt-1 text-xs text-blue-200/85">
              Hospital Management System
            </p>
          </Link>
        </div>

        {/* Center Feature List */}
        <div className="space-y-6">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-white">
                  <Icon className="h-[18px] w-[18px]" />
                </div>
                <div>
                  <h2 className="text-[13px] font-bold leading-snug text-white">
                    {feature.title}
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-blue-200/80">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Copyright */}
        <p className="text-[11px] text-blue-200/75">
          © 2026 MedCentral. All rights reserved.
        </p>
      </aside>

      {/* Right Sign-In Form Panel */}
      <main className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-[360px]">
          {/* Mobile Brand Header */}
          <div className="mb-8 lg:hidden">
            <Link to="/" className="inline-block">
              <h1 className="text-xl font-bold tracking-tight text-[#284094]">
                MedCentral MS
              </h1>
              <p className="text-xs text-[#64748B]">
                Hospital Management System
              </p>
            </Link>
          </div>

          {/* Welcome Heading */}
          <div>
            <h2 className="text-[22px] font-bold tracking-tight text-[#0F172A]">
              Welcome back
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">
              Sign in to your MedCentral account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSignIn} className="mt-7 space-y-5">
            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#475569]"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@medcentral.com"
                autoComplete="email"
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-all focus:border-[#284094] focus:outline-none focus:ring-2 focus:ring-[#284094]/15"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-[11px] font-bold uppercase tracking-wider text-[#475569]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white py-3 pl-4 pr-11 text-sm text-[#0F172A] placeholder:text-[#94A3B8] transition-all focus:border-[#284094] focus:outline-none focus:ring-2 focus:ring-[#284094]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white shadow-xs transition-colors ${
                isReady
                  ? "bg-[#284094] hover:bg-[#20347A]"
                  : "bg-[#8E9DC7] hover:bg-[#7D8EBD]"
              }`}
            >
              <LogIn className="h-4 w-4" />
              <span>Sign In</span>
            </button>
          </form>

          {/* Patient Redirect Link */}
          <p className="mt-6 text-center text-xs text-[#64748B]">
            Are you a patient?{" "}
            <Link
              to="/book-appointment"
              className="font-bold text-[#284094] underline underline-offset-2 transition-colors hover:text-[#20347A]"
            >
              Book an appointment
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default SignIn;
