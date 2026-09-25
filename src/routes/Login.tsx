import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { LoginFormVal, SignupFormVal } from "../types/Index";
import { Eye, EyeOff, Plus, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useLogin, useSignUp } from "../hooks/useProjectQueries";
import { useToast } from "../context/ToastContext";

const AVATAR_COLORS = [
  "#EF4444",
  "#F97316",
  "#EAB308",
  "#84CC16",
  "#22C55E",
  "#14B8A6",
  "#0EA5E9",
  "#6366F1",
  "#8B5CF6",
  "#EC4899",
];

type Tab = "signin" | "signup";

export default function Login() {
  const [tab, setTab] = useState<Tab>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [avatarColor, setAvatarColor] = useState(() => AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)]);
  const [cooldown, setCooldown] = useState(0);
  const cooldownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const navigate = useNavigate();
  const { login: setAuth } = useAuth();
  const { showToast } = useToast();
  const loginMutation = useLogin();
  const signInMutation = useSignUp();

  const signIn = useForm<LoginFormVal>({ defaultValues: { email: "", password: "" } });
  const signUp = useForm<SignupFormVal>({
    defaultValues: { displayName: "", username: "", email: "", password: "", avatarColor },
  });

  async function handleSignIn(data: LoginFormVal) {
    try {
      const result = await loginMutation.mutateAsync(data);
      if (!result) return;
      setAuth(result.token, {
        id: result.id,
        email: result.email,
        displayName: result.displayName,
        avatarColor: result.avatarColor,
        initials: result.initials,
        username: result.username,
      });
      showToast("Account login successfully.");
      navigate("/project", { replace: true });
    } catch {
      startCooldown();
    }
  }

  async function handleSignUp(data: SignupFormVal) {
    try {
      await signInMutation.mutateAsync({ ...data, avatarColor });
      showToast("Account created successfully. You can now sign in.", "success");
      signUp.reset();
      setTab("signin");
    } catch (error) {
      startCooldown();
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      showToast(message, "error");
    }
  }

  function startCooldown(seconds = 5) {
    setCooldown(seconds);

    if (cooldownRef.current) clearInterval(cooldownRef.current);

    cooldownRef.current = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(cooldownRef.current!);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  const displayNameVal = signUp.watch("displayName");
  const initials =
    displayNameVal
      ?.trim()
      .split(/\s+/)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?";

  const inputClass =
    "font-body text-body-sm text-ink placeholder-muted bg-canvas-soft border-hairline hover:border-hairline-strong " +
    "focus:border-primary w-full rounded-md border p-2.5 outline-none transition-colors duration-200";

  return (
    <div className="bg-canvas flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-120">
        <div className="mb-8 text-center">
          <h1 className="font-display text-display-md text-ink flex items-center justify-center gap-2 font-bold">
            <Sparkles className="text-primary" size={24} />
            Purintify
          </h1>
          <p className="text-muted text-body-sm mt-1">Welcome back.</p>
        </div>

        <div className="bg-surface-card border-hairline rounded-lg border p-8 shadow-lg">
          <div className="bg-canvas-soft mb-6 flex rounded-md p-1">
            <button
              type="button"
              onClick={() => setTab("signin")}
              className={`text-body-sm flex-1 rounded-md py-2 font-medium transition-all duration-200 ${
                tab === "signin" ? "bg-canvas text-ink shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setTab("signup")}
              className={`text-body-sm flex-1 rounded-md py-2 font-medium transition-all duration-200 ${
                tab === "signup" ? "bg-canvas text-ink shadow-sm" : "text-muted hover:text-ink"
              }`}
            >
              Create Account
            </button>
          </div>

          {tab === "signin" ? (
            <form onSubmit={signIn.handleSubmit(handleSignIn)} className="flex flex-col gap-5">
              <div>
                <label htmlFor="email" className="text-body-sm text-muted mb-1.5 block font-medium tracking-wide uppercase">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  {...signIn.register("email", { required: true })}
                  className={inputClass}
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="password" className="text-body-sm text-muted font-medium tracking-wide uppercase">
                    Password
                  </label>
                  <a href="#" className="text-body-sm text-primary hover:underline">
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    {...signIn.register("password", { required: true })}
                    className={`${inputClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="text-muted hover:text-ink absolute top-1/2 right-2.5 -translate-y-1/2 transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {loginMutation.isError && <p className="text-body-sm text-center text-red-500">Invalid email or password</p>}

              <button
                type="submit"
                disabled={signIn.formState.isSubmitting || cooldown > 0}
                className="btn-primary mt-2 rounded-md py-2.5 font-medium transition-all duration-200 hover:-translate-y-px hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {cooldown > 0 ? `Try again in ${cooldown}s` : "Sign In"}
              </button>
            </form>
          ) : (
            <form onSubmit={signUp.handleSubmit(handleSignUp)} className="flex flex-col gap-5">
              <div>
                <label htmlFor="displayName" className="text-body-sm text-muted mb-1.5 block font-medium tracking-wide uppercase">
                  Display Name
                </label>
                <input
                  id="displayName"
                  type="text"
                  placeholder="Ada Reyes"
                  {...signUp.register("displayName", { required: true })}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="username" className="text-body-sm text-muted mb-1.5 block font-medium tracking-wide uppercase">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  placeholder="ada.reyes"
                  {...signUp.register("username", { required: true })}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="signupEmail" className="text-body-sm text-muted mb-1.5 block font-medium tracking-wide uppercase">
                  Email
                </label>
                <input
                  id="signupEmail"
                  type="email"
                  placeholder="you@example.com"
                  {...signUp.register("email", { required: true })}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="signupPassword"
                  className="text-body-sm text-muted mb-1.5 block font-medium tracking-wide uppercase"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signupPassword"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    {...signUp.register("password", { required: true, minLength: 8 })}
                    className={`${inputClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="text-muted hover:text-ink absolute top-1/2 right-2.5 -translate-y-1/2 transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <span className="text-body-sm text-muted mb-1.5 block font-medium tracking-wide uppercase">Avatar Color</span>
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white transition-colors duration-200"
                    style={{ backgroundColor: avatarColor }}
                  >
                    {initials}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {AVATAR_COLORS.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => {
                          setAvatarColor(color);
                          signUp.setValue("avatarColor", color);
                        }}
                        className={`h-6 w-6 rounded-full transition-all duration-200 hover:scale-110 ${
                          avatarColor === color ? "ring-ink ring-offset-canvas-soft ring-2 ring-offset-2" : ""
                        }`}
                        style={{ backgroundColor: color }}
                        aria-label={`Choose avatar color ${color}`}
                      />
                    ))}

                    <label className="border-hairline hover:border-hairline-strong relative flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden rounded-full border transition-colors duration-200">
                      <input
                        type="color"
                        value={avatarColor}
                        onChange={(e) => {
                          setAvatarColor(e.target.value);
                          signUp.setValue("avatarColor", e.target.value);
                        }}
                        className="absolute inset-0 h-8 w-8 cursor-pointer opacity-0"
                      />
                      <Plus size={12} className="text-muted pointer-events-none" />
                    </label>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={signUp.formState.isSubmitting}
                className="btn-primary mt-2 rounded-md py-2.5 font-medium transition-all duration-200 hover:-translate-y-px hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Create Account
              </button>
            </form>
          )}
        </div>

        <p className="text-muted text-body-sm mt-6 text-center">
          {tab === "signin" ? (
            <>
              Don't have an account?{"  "}
              <button type="button" onClick={() => setTab("signup")} className="text-primary font-medium hover:underline">
                Create one
              </button>
            </>
          ) : (
            <>
              Don't have an account?{"  "}
              <button type="button" onClick={() => setTab("signin")} className="text-primary font-medium hover:underline">
                Sign in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
