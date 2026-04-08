import { useState } from "react";
import { Eye, EyeOff, ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
    <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.997 8.997 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 6.29C4.672 4.163 6.656 2.58 9 2.58z" fill="#EA4335" />
  </svg>
);

const inputClass =
  "w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/50";

const SelectWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="relative">
    {children}
    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">
      <ChevronDown size={14} />
    </div>
  </div>
);

export default function Signup() {
  const { signUp, signInWithGoogle, configured, ready } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({
    email: "",
    emailConfirm: "",
    password: "",
    title: "",
    firstName: "",
    lastName: "",
    phoneCode: "+91",
    phone: "",
    dob: "",
    subscribe: false,
    privacy: false,
  });

  const set = (field: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleGoogle = async () => {
    if (!configured) { toast.error("Supabase is not configured."); return; }
    setBusy(true);
    const { error } = await signInWithGoogle();
    setBusy(false);
    if (error) toast.error(error.message);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) { toast.error("Supabase is not configured."); return; }
    if (!form.privacy) { toast.error("Please accept the Privacy Policy to continue."); return; }
    if (!form.email.trim()) { toast.error("Email is required."); return; }
    if (form.email.trim() !== form.emailConfirm.trim()) { toast.error("Email addresses do not match."); return; }
    if (!form.title || !form.firstName.trim() || !form.lastName.trim()) {
      toast.error("Title, first name and last name are required.");
      return;
    }
    if (form.password.length < 6) { toast.error("Password must be at least 6 characters."); return; }

    setBusy(true);
    const { error, needsEmailConfirmation } = await signUp({
      email: form.email.trim(),
      password: form.password,
      metadata: {
        title: form.title,
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        phone_code: form.phoneCode,
        phone: form.phone.trim(),
        dob_month: form.dob,
        subscribe_newsletter: form.subscribe,
      },
    });
    setBusy(false);

    if (error) { toast.error(error.message); return; }
    if (needsEmailConfirmation) {
      toast.success("Check your email to confirm your account.");
      navigate("/?login=1");
      return;
    }
    toast.success("Account created successfully. Welcome!");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header bar */}
      <div className="border-b border-border px-6 md:px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-heading text-lg tracking-luxury uppercase">
            NewLuxe
          </Link>
          <span className="text-border hidden sm:inline">|</span>
          <span className="hidden sm:inline text-xs tracking-widest uppercase text-muted-foreground">
            Account Creation
          </span>
        </div>
        <Link to="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
          ← Back to Home
        </Link>
      </div>

      <div className="max-w-[860px] mx-auto px-6 py-12">
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="font-heading text-3xl mb-3">Create Your Account</h1>
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/?login=1" className="underline hover:text-foreground transition-colors">
              Sign in here
            </Link>
          </p>
        </div>

        {!configured && ready && (
          <div className="border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive mb-8">
            Supabase is not configured. Copy <code className="font-mono text-xs">.env.example</code> to <code className="font-mono text-xs">.env</code> and add your project credentials.
          </div>
        )}

        {/* Google */}
        <button
          type="button"
          onClick={handleGoogle}
          disabled={busy || !ready}
          className="w-full border border-border py-3.5 flex items-center justify-center gap-3 text-sm font-medium hover:bg-secondary transition-colors mb-8 disabled:opacity-50"
        >
          <GoogleIcon />
          Continue with Google
        </button>

        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground tracking-widest uppercase">or create with email</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-end mb-4">
            <span className="text-xs text-muted-foreground">* Required fields</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                autoComplete="email"
                placeholder="your@email.com"
                className={inputClass}
              />
            </div>

            {/* Title */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Title *</label>
              <SelectWrapper>
                <select
                  value={form.title}
                  onChange={(e) => set("title", e.target.value)}
                  className={`${inputClass} appearance-none pr-10`}
                >
                  <option value="">Select title</option>
                  <option value="Mr">Mr</option>
                  <option value="Mrs">Mrs</option>
                  <option value="Ms">Ms</option>
                  <option value="Mx">Mx</option>
                </select>
              </SelectWrapper>
            </div>

            {/* Confirm Email */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Confirm Email *</label>
              <input
                type="email"
                value={form.emailConfirm}
                onChange={(e) => set("emailConfirm", e.target.value)}
                autoComplete="email"
                placeholder="your@email.com"
                className={inputClass}
              />
            </div>

            {/* First name */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium">First Name *</label>
              <input
                type="text"
                value={form.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                autoComplete="given-name"
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Password *</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => set("password", e.target.value)}
                  autoComplete="new-password"
                  placeholder="Minimum 6 characters"
                  className={`${inputClass} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1.5">At least 6 characters</p>
            </div>

            {/* Last name */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Last Name *</label>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) => set("lastName", e.target.value)}
                autoComplete="family-name"
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Phone Number</label>
              <div className="flex gap-2">
                <SelectWrapper>
                  <select
                    value={form.phoneCode}
                    onChange={(e) => set("phoneCode", e.target.value)}
                    className="w-28 border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:border-foreground transition-colors appearance-none pr-8"
                  >
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+971">🇦🇪 +971</option>
                    <option value="+65">🇸🇬 +65</option>
                  </select>
                </SelectWrapper>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  autoComplete="tel"
                  placeholder="Phone number"
                  className={`${inputClass} flex-1`}
                />
              </div>
            </div>

            {/* Date of Birth */}
            <div>
              <label className="block text-xs tracking-widest uppercase mb-2 font-medium">
                Birth Month <span className="text-muted-foreground font-normal normal-case">(optional)</span>
              </label>
              <SelectWrapper>
                <select
                  value={form.dob}
                  onChange={(e) => set("dob", e.target.value)}
                  className={`${inputClass} appearance-none pr-10`}
                >
                  <option value="">Select month</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i} value={String(i + 1)}>
                      {new Date(2000, i).toLocaleString("default", { month: "long" })}
                    </option>
                  ))}
                </select>
              </SelectWrapper>
              <p className="text-[10px] text-muted-foreground mt-1.5">
                Receive a special gift on your birthday month.
              </p>
            </div>
          </div>

          {/* Checkboxes */}
          <div className="mt-10 space-y-4 border-t border-border pt-8">
            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative mt-0.5">
                <input
                  type="checkbox"
                  checked={form.subscribe}
                  onChange={(e) => set("subscribe", e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 border transition-colors flex items-center justify-center ${form.subscribe ? "bg-foreground border-foreground" : "border-border group-hover:border-foreground"}`}>
                  {form.subscribe && (
                    <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                      <path d="M1 3L3.5 5.5L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-sm leading-relaxed">
                Subscribe to NewLuxe newsletters and receive exclusive early access to new collections, private events, and curated recommendations.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group">
              <div className="relative mt-0.5">
                <input
                  type="checkbox"
                  checked={form.privacy}
                  onChange={(e) => set("privacy", e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-4 h-4 border transition-colors flex items-center justify-center ${form.privacy ? "bg-foreground border-foreground" : "border-border group-hover:border-foreground"}`}>
                  {form.privacy && (
                    <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                      <path d="M1 3L3.5 5.5L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-sm leading-relaxed">
                I have read, understood and agree to the{" "}
                <a href="#" className="underline hover:opacity-70" onClick={(e) => e.preventDefault()}>
                  Privacy Policy
                </a>
                . *
              </span>
            </label>
          </div>

          {/* Submit */}
          <div className="mt-8 flex flex-col items-end gap-3">
            <button
              type="submit"
              disabled={busy || !ready}
              className="bg-foreground text-background px-14 py-4 text-xs tracking-luxury uppercase font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {busy ? "Creating account…" : "Continue"}
            </button>
            <p className="text-xs text-muted-foreground text-right">
              You will receive an email to activate your account.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
