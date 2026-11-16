import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { LoginFormVal, SignupFormVal } from "../types/Index";
import { Plus, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { useLogin, useSignUp } from "../hooks/useProjectQueries";
import { useToast } from "../context/ToastContext";
import { inputClass, InputField, labelClass, PasswordInput, submitClass } from "../components/Login/InputField";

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

const Tabs: { id: Tab; label: string }[] = [
  { id: "signin", label: "Sign In" },
  { id: "signup", label: "Create Account" },
];

export default function Login() {
  const [tab, setTab] = useState<Tab>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [avatarColor, setAvatarColor] = useState(() => AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)]);
  const [cooldown, setCooldown] = useState(0);

  const navigate = useNavigate();
  const { login: setAuth } = useAuth();
  const { showToast } = useToast();
  const loginMutation = useLogin();
  const signInMutation = useSignUp();

  const signIn = useForm<LoginFormVal>({ defaultValues: { email: "", password: "" } });
  const signUp = useForm<SignupFormVal>({
    defaultValues: { displayName: "", username: "", email: "", password: "", avatarColor },
  });

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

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
      setCooldown(5);
    }
  }

  async function handleSignUp(data: SignupFormVal) {
    try {
      await signInMutation.mutateAsync({ ...data, avatarColor });
      showToast("Account created successfully. You can now sign in.", "success");
      signUp.reset();
      setTab("signin");
    } catch (error) {
      setCooldown(5);
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      showToast(message, "error");
    }
  }

  function pickColor(color: string) {
    setAvatarColor(color);
    signUp.setValue("avatarColor", color);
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

  const isSignIn = tab === "signin";

  return (
    <div className="bg-canvas flex min-h-dvh items-center justify-center px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:items-center sm:py-10">
      <div className="w-full max-w-120">
        <div className="mb-6 text-center sm:mb-8">
          <h1 className="font-display text-display-md text-ink flex items-center justify-center gap-2 font-bold">
            <Sparkles className="text-primary" size={24} />
            Purintify
          </h1>
          <p className="text-muted text-body-sm mt-1">{isSignIn ? "Welcome back." : "Create your account."}</p>
        </div>

        <div className="bg-surface-card border-hairline rounded-lg border p-5 shadow-lg sm:p-8">
          <div role="tablist" className="bg-canvas-soft mb-6 flex rounded-md p-1">
            {Tabs.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`text-body-sm min-h-11 flex-1 rounded-md font-medium transition-all duration-200 ${
                  tab === id ? "bg-canvas text-ink shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {isSignIn ? (
            <form onSubmit={signIn.handleSubmit(handleSignIn)} className="flex flex-col gap-5" noValidate>
              <InputField id="email" label="Email" error={signIn.formState.errors.email?.message}>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  enterKeyHint="next"
                  {...signIn.register("email", { required: "Enter your email" })}
                  className={inputClass}
                />
              </InputField>

              <InputField
                id="password"
                label="Password"
                error={signIn.formState.errors.password?.message}
                aside={
                  <a href="#" className="text-body-sm text-primary py-1 hover:underline">
                    Forgot?
                  </a>
                }
              >
                <PasswordInput
                  id="password"
                  autoComplete="current-password"
                  show={showPassword}
                  onToggle={() => setShowPassword((p) => !p)}
                  registration={signIn.register("password", { required: "Enter your password" })}
                />
              </InputField>

              {loginMutation.isError && (
                <p role="alert" className="text-body-sm text-center text-red-500">
                  Invalid email or password
                </p>
              )}

              <button type="submit" disabled={signIn.formState.isSubmitting || cooldown > 0} className={submitClass}>
                {cooldown > 0 ? `Try again in ${cooldown}s` : "Sign In"}
              </button>
            </form>
          ) : (
            <form onSubmit={signUp.handleSubmit(handleSignUp)} className="flex flex-col gap-5" noValidate>
              <InputField id="displayName" label="Display Name" error={signUp.formState.errors.displayName?.message}>
                <input
                  id="displayName"
                  type="text"
                  placeholder="Ada Reyes"
                  autoComplete="name"
                  enterKeyHint="next"
                  {...signUp.register("displayName", { required: "Enter a display name" })}
                  className={inputClass}
                />
              </InputField>

              <InputField id="username" label="Username" error={signUp.formState.errors.username?.message}>
                <input
                  id="username"
                  type="text"
                  placeholder="ada.reyes"
                  autoComplete="username"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="next"
                  {...signUp.register("username", { required: "Choose a username" })}
                  className={inputClass}
                />
              </InputField>

              <InputField id="signupEmail" label="Email" error={signUp.formState.errors.email?.message}>
                <input
                  id="signupEmail"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  autoCapitalize="none"
                  autoCorrect="off"
                  enterKeyHint="next"
                  {...signUp.register("email", { required: "Enter your email" })}
                  className={inputClass}
                />
              </InputField>

              <InputField id="signupPassword" label="Password" error={signUp.formState.errors.password?.message}>
                <PasswordInput
                  id="signupPassword"
                  autoComplete="new-password"
                  show={showPassword}
                  onToggle={() => setShowPassword((p) => !p)}
                  registration={signUp.register("password", {
                    required: "Choose a password",
                    minLength: { value: 8, message: "Use at least 8 characters" },
                  })}
                />
              </InputField>

              <div>
                <span className={`${labelClass} mb-1.5 block`}>Avatar Color</span>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-3">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white transition-colors duration-200 sm:h-10 sm:w-10 sm:text-xs"
                    style={{ backgroundColor: avatarColor }}
                  >
                    {initials}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-2">
                    {AVATAR_COLORS.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => pickColor(color)}
                        aria-pressed={avatarColor === color}
                        aria-label={`Choose avatar color ${color}`}
                        // 36px touch target on phones, compact 24px on larger screens
                        className={`h-9 w-9 rounded-full transition-all duration-200 hover:scale-110 sm:h-6 sm:w-6 ${
                          avatarColor === color ? "ring-ink ring-offset-canvas-soft ring-2 ring-offset-2" : ""
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}

                    <label
                      aria-label="Pick a custom color"
                      className="border-hairline hover:border-hairline-strong relative flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border transition-colors duration-200 sm:h-6 sm:w-6"
                    >
                      <input
                        type="color"
                        value={avatarColor}
                        onChange={(e) => pickColor(e.target.value)}
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                      />

                      <Plus size={14} className="text-muted pointer-events-none" />
                    </label>
                  </div>
                </div>
              </div>

              <button type="submit" disabled={signUp.formState.isSubmitting || cooldown > 0} className={submitClass}>
                {cooldown > 0 ? `Try again in ${cooldown}s` : "Create Account"}
              </button>
            </form>
          )}
        </div>

        <p className="text-muted text-body-sm mt-4 text-center sm:mt-6">
          {isSignIn ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => setTab(isSignIn ? "signup" : "signin")}
            className="text-primary px-1 py-2 font-medium hover:underline"
          >
            {isSignIn ? "Create one" : "Sign in"}
          </button>
        </p>
      </div>
    </div>
  );
}
