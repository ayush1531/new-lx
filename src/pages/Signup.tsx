import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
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

  const handleChange = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="border-b border-border px-6 md:px-10 py-4 flex items-center gap-3">
        <a href="/" className="font-heading text-lg font-semibold tracking-luxury uppercase">NewLuxe</a>
        <span className="text-border">|</span>
        <span className="text-xs tracking-widest uppercase text-muted-foreground">MyNewLuxe Account Creation</span>
      </div>

      <div className="max-w-[900px] mx-auto px-6 py-10">
        {/* Google Sign In */}
        <button className="w-full border border-border rounded-full py-3.5 px-6 flex items-center justify-center gap-3 text-sm font-medium hover:bg-secondary transition-colors mb-6">
          <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
            <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
            <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.997 8.997 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
            <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 6.29C4.672 4.163 6.656 2.58 9 2.58z" fill="#EA4335"/>
          </svg>
          Sign In with Google
        </button>

        <p className="text-sm text-muted-foreground mb-2">
          Create your account to have access to a more personalised experience.
        </p>
        <p className="text-sm mb-8">
          Already have a MyNewLuxe account?{" "}
          <Link to="/" className="underline hover:text-muted-foreground">Log in here.</Link>
        </p>

        {/* Required fields note */}
        <div className="flex justify-end mb-6">
          <span className="text-xs text-muted-foreground underline">Required fields*</span>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* Left Column */}
          <div>
            <label className="text-sm font-medium mb-1.5 block">Email*</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Title*</label>
            <div className="relative">
              <select
                value={form.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors appearance-none"
              >
                <option value="">Select your title</option>
                <option value="Mr">Mr</option>
                <option value="Mrs">Mrs</option>
                <option value="Ms">Ms</option>
                <option value="Mx">Mx</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Email Confirmation*</label>
            <input
              type="email"
              value={form.emailConfirm}
              onChange={(e) => handleChange("emailConfirm", e.target.value)}
              className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">First Name*</label>
            <input
              type="text"
              value={form.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
              className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-1.5 block">Password*</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(e) => handleChange("password", e.target.value)}
                className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Last Name*</label>
            <input
              type="text"
              value={form.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
            />
          </div>

          {/* Phone - right column only */}
          <div>{/* empty spacer */}</div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Phone Number</label>
            <div className="flex gap-2">
              <select
                value={form.phoneCode}
                onChange={(e) => handleChange("phoneCode", e.target.value)}
                className="w-24 border border-border bg-background px-3 py-3 text-sm focus:outline-none focus:border-foreground transition-colors appearance-none"
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+971">+971</option>
              </select>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="flex-1 border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
              />
            </div>
          </div>

          {/* DOB - right column */}
          <div>{/* empty spacer */}</div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Date of Birth</label>
            <div className="relative">
              <select
                value={form.dob}
                onChange={(e) => handleChange("dob", e.target.value)}
                className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors appearance-none"
              >
                <option value=""></option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i} value={String(i + 1)}>{new Date(2000, i).toLocaleString("default", { month: "long" })}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
              </div>
            </div>
          </div>
        </div>

        {/* Checkboxes */}
        <div className="mt-10 space-y-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.subscribe}
              onChange={(e) => handleChange("subscribe", e.target.checked)}
              className="mt-0.5 w-4 h-4 border border-border rounded-none accent-foreground"
            />
            <span className="text-sm">Subscribe to receive NewLuxe emails.</span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.privacy}
              onChange={(e) => handleChange("privacy", e.target.checked)}
              className="mt-0.5 w-4 h-4 border border-border rounded-none accent-foreground"
            />
            <span className="text-sm">
              I have read, understood and agree to the{" "}
              <a href="#" className="underline">Privacy Policy</a>. *
            </span>
          </label>
        </div>

        {/* Submit */}
        <div className="flex justify-end mt-10">
          <button className="bg-foreground text-background px-12 py-3.5 text-sm font-medium tracking-wide rounded-full hover:opacity-90 transition-opacity">
            Continue
          </button>
        </div>

        <p className="text-sm text-muted-foreground mt-4 text-right">
          You will receive an activation code by email to validate your account creation.
        </p>
      </div>
    </div>
  );
};

export default Signup;
