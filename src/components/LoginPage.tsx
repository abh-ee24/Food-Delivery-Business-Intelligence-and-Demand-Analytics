import { useState, type FormEvent } from 'react';
import {
  Eye,
  EyeOff,
  KeyRound,
  Layers,
  Loader2,
  Lock,
  Mail,
  Radio,
} from 'lucide-react';
import loginBg from '../assets/login-bg.jpg';
import { loginWithCredentials, type AuthUser } from '../lib/authClient';
import AnimatedBackground from './AnimatedBackground';

interface StepItem {
  id: number;
  label: string;
  icon: typeof KeyRound;
}

const WORKSPACE_STEPS: StepItem[] = [
  { id: 1, label: 'Access your account', icon: KeyRound },
  { id: 2, label: 'Continue your work', icon: Layers },
  { id: 3, label: 'Stay connected', icon: Radio },
];

function FernwoodLogo({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 19C5 11.8 10.2 5.5 18.5 4.5C18.5 12.2 13.8 17.5 6.8 18.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 19L13.5 10.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0">
      <path
        fill="currentColor"
        d="M21.35 11.1h-9.17v2.98h5.27c-.23 1.46-1.7 4.28-5.27 4.28-3.17 0-5.76-2.63-5.76-5.86s2.59-5.86 5.76-5.86c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.81 4.14 14.7 3.25 12.18 3.25 7.08 3.25 2.95 7.39 2.95 12.5s4.13 9.25 9.23 9.25c5.33 0 8.86-3.75 8.86-9.03 0-.61-.07-1.08-.19-1.62z"
      />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 shrink-0">
      <path
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

interface LoginPageProps {
  onLoginSuccess?: (user?: AuthUser) => void;
}

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setNotice(null);
    setAuthError(null);

    const trimmedEmail = email.trim();
    const nextErrors: { email?: string; password?: string } = {};

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Please enter your password.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const result = await loginWithCredentials(trimmedEmail, password);
    setIsSubmitting(false);

    if (!result.ok) {
      setAuthError(result.error || 'Invalid email or password.');
      return;
    }

    if (onLoginSuccess) {
      onLoginSuccess(result.user);
    }
  };

  const handlePlaceholderAction = (label: string) => {
    setErrors({});
    setNotice(`${label} is a UI placeholder in this frontend preview.`);
  };

  return (
    <main className="relative min-h-screen w-full bg-[#050505] text-white flex items-center justify-center px-4 py-6 sm:px-6 lg:px-8 overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 w-full max-w-[460px] md:max-w-[920px] rounded-[14px] border border-white/[0.08] bg-[#0A0A0A] overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Side — Visual Panel */}
        <section
          aria-label="Workspace overview"
          className="hidden md:flex relative flex-col justify-between p-7 lg:p-8 min-h-[560px] lg:min-h-[590px] overflow-hidden border-r border-white/[0.06]"
        >
          {/* Blurred photographic background */}
          <img
            src={loginBg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover scale-105 blur-[2px] brightness-90"
          />

          {/* Subtle dark gradient overlays for text contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#060606]/95"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
          />

          {/* Top-left Brand */}
          <div className="relative z-10 flex items-center gap-2">
            <FernwoodLogo className="h-[18px] w-[18px] text-white drop-shadow-sm" />
            <span className="text-[15px] font-semibold tracking-[-0.015em] text-white drop-shadow-sm">
              Fernwood
            </span>
          </div>

          {/* Bottom Content & Steps */}
          <div className="relative z-10 mt-auto pt-16">
            <h2 className="text-[26px] lg:text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-white">
              Welcome back
            </h2>
            <p className="mt-1.5 text-[13px] text-white/70 leading-relaxed">
              Your workspace is waiting for you.
            </p>

            <ul className="mt-5 space-y-2" aria-label="Getting started steps">
              {WORKSPACE_STEPS.map((step) => {
                const Icon = step.icon;
                const isActive = activeStep === step.id;

                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(step.id)}
                      className={`w-full flex items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-left transition-all duration-200 border cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#0A0A0A] border-white'
                          : 'bg-[#0C0C0E]/75 text-white/75 border-white/[0.1] hover:bg-[#141418]/90 hover:border-white/20 hover:text-white backdrop-blur-sm'
                      }`}
                    >
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isActive
                            ? 'bg-[#0A0A0A] text-white'
                            : 'bg-white/[0.08] text-white/75 border border-white/[0.08]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                      <span
                        className={`text-[13px] font-medium tracking-[-0.01em] ${
                          isActive ? 'text-[#0A0A0A]' : 'text-inherit'
                        }`}
                      >
                        {step.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Right Side — Login Form */}
        <section
          aria-label="Sign in form"
          className="flex flex-col justify-center px-6 py-8 sm:px-9 sm:py-10 md:px-8 lg:px-12"
        >
          <div className="mx-auto w-full max-w-[356px]">
            {/* Compact mobile brand header (shown only when left panel is hidden) */}
            <div className="mb-6 flex items-center justify-center gap-2 md:hidden">
              <FernwoodLogo className="h-[18px] w-[18px] text-white" />
              <span className="text-[15px] font-semibold tracking-[-0.015em] text-white">
                Fernwood
              </span>
            </div>

            {/* 1. Heading */}
            <h1 className="text-center text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] text-white leading-tight">
              Welcome back
            </h1>

            {/* 2. Subtitle */}
            <p className="mt-1.5 text-center text-[13px] text-[#8E8E98] leading-relaxed">
              Enter your credentials to access your account.
            </p>

            {/* 3 & 4. Google & GitHub buttons side by side */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handlePlaceholderAction('Google sign-in')}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-white/[0.1] bg-[#121215] px-3 text-[13px] font-medium text-white transition-all duration-150 hover:bg-[#1B1B1F] hover:border-white/20 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 cursor-pointer"
              >
                <GoogleIcon />
                <span>Google</span>
              </button>

              <button
                type="button"
                onClick={() => handlePlaceholderAction('GitHub sign-in')}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[10px] border border-white/[0.1] bg-[#121215] px-3 text-[13px] font-medium text-white transition-all duration-150 hover:bg-[#1B1B1F] hover:border-white/20 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 cursor-pointer"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </button>
            </div>

            {/* 5. Subtle OR divider */}
            <div className="my-5 flex items-center gap-3" role="separator">
              <span className="h-px flex-1 bg-white/[0.08]" />
              <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6B6B75]">
                OR
              </span>
              <span className="h-px flex-1 bg-white/[0.08]" />
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* 6. Email address input field */}
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-[12px] font-medium text-[#D4D4DC] mb-1.5"
                >
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B6B75]"
                  />
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                      if (authError) setAuthError(null);
                      if (notice) setNotice(null);
                    }}
                    placeholder="you@fernwood.co"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`h-[42px] w-full rounded-[10px] bg-[#1B1B1F] pl-10 pr-3.5 text-[13.5px] text-white placeholder:text-[#6B6B75] border transition-all duration-150 focus:outline-none focus:bg-[#1E1E24] ${
                      errors.email
                        ? 'border-red-500/60 focus:border-red-400 focus:ring-2 focus:ring-red-500/15'
                        : 'border-white/[0.08] hover:border-white/[0.14] focus:border-white/30 focus:ring-2 focus:ring-white/[0.08]'
                    }`}
                  />
                </div>
                {errors.email && (
                  <p
                    id="email-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-red-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* 7. Password input field */}
              <div className="mt-4">
                <label
                  htmlFor="login-password"
                  className="block text-[12px] font-medium text-[#D4D4DC] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B6B75]"
                  />
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: undefined }));
                      }
                      if (authError) setAuthError(null);
                      if (notice) setNotice(null);
                    }}
                    placeholder="Enter your password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? 'password-error' : undefined
                    }
                    className={`h-[42px] w-full rounded-[10px] bg-[#1B1B1F] pl-10 pr-10 text-[13.5px] text-white placeholder:text-[#6B6B75] border transition-all duration-150 focus:outline-none focus:bg-[#1E1E24] ${
                      errors.password
                        ? 'border-red-500/60 focus:border-red-400 focus:ring-2 focus:ring-red-500/15'
                        : 'border-white/[0.08] hover:border-white/[0.14] focus:border-white/30 focus:ring-2 focus:ring-white/[0.08]'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-md text-[#7B7B86] transition-colors hover:text-white hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/25 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p
                    id="password-error"
                    role="alert"
                    className="mt-1.5 text-[12px] text-red-400"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {/* 8. Forgot password? link */}
              <div className="mt-2.5 flex justify-end">
                <a
                  href="#forgot-password"
                  onClick={(e) => {
                    e.preventDefault();
                    handlePlaceholderAction('Forgot password');
                  }}
                  className="text-[12.5px] font-medium text-[#8E8E98] transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  Forgot password?
                </a>
              </div>

              {/* 9. Main Sign In button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-[10px] bg-white px-4 text-[13.5px] font-semibold text-[#0A0A0A] transition-all duration-150 hover:bg-[#EAEAEF] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  'Sign In'
                )}
              </button>

              {authError && (
                <p
                  role="alert"
                  className="mt-3 rounded-[10px] border border-red-500/30 bg-red-500/10 px-3 py-2 text-center text-[12.5px] font-medium text-red-400"
                >
                  {authError}
                </p>
              )}

              {notice && (
                <p
                  role="status"
                  className="mt-3 rounded-[10px] border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-center text-[12px] text-[#C4C4CE]"
                >
                  {notice}
                </p>
              )}
            </form>

            {/* 10. Bottom text */}
            <p className="mt-6 text-center text-[13px] text-[#8E8E98]">
              Don&apos;t have an account?{' '}
              <a
                href="#create-account"
                onClick={(e) => {
                  e.preventDefault();
                  handlePlaceholderAction('Create account');
                }}
                className="font-medium text-white transition-colors hover:underline focus-visible:outline-none focus-visible:underline"
              >
                Create account
              </a>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

