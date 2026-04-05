import { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface LoginPanelProps {
  onClose: () => void;
}

const LoginPanel = ({ onClose }: LoginPanelProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-foreground/50 z-50" onClick={onClose} />

      {/* Slide-in Panel */}
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-[520px] bg-background z-50 overflow-y-auto shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-border">
          <h2 className="font-heading text-xl font-semibold">My Account</h2>
          <button onClick={onClose} className="hover:opacity-60 transition-opacity">
            <X size={20} />
          </button>
        </div>

        <div className="px-8 py-8">
          {/* Already have account */}
          <h3 className="font-heading text-lg mb-6">I already have an account</h3>

          {/* Google Sign In */}
          <button className="w-full border border-border rounded-full py-3 px-6 flex items-center justify-center gap-3 text-sm font-medium hover:bg-secondary transition-colors mb-6">
            <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
              <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.997 8.997 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 6.29C4.672 4.163 6.656 2.58 9 2.58z" fill="#EA4335"/>
            </svg>
            Sign In with Google
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-sm text-muted-foreground">Or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Login Form */}
          <div className="space-y-5">
            <div className="flex justify-end">
              <span className="text-xs text-muted-foreground">Required Fields*</span>
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Login*</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Password*</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground mt-2 inline-block underline">
                Forgot your password?
              </a>
            </div>

            <p className="text-sm text-muted-foreground">
              Or use a one-time login link to Sign In:{" "}
              <a href="#" className="underline hover:text-foreground">Email me the link</a>
            </p>

            <button className="w-full bg-foreground text-background py-3.5 text-sm font-medium tracking-wide hover:opacity-90 transition-opacity rounded-full">
              Sign In
            </button>
          </div>

          {/* Separator */}
          <div className="h-px bg-border my-10" />

          {/* Create Account */}
          <h3 className="font-heading text-lg mb-3">I don't have a My NewLuxe account</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Enjoy added benefits and a richer experience by creating a personal account
          </p>

          <button
            onClick={() => {
              onClose();
              navigate("/signup");
            }}
            className="w-full border border-border py-3.5 text-sm font-medium tracking-wide hover:bg-secondary transition-colors rounded-full"
          >
            Create your MyNewLuxe account
          </button>
        </div>
      </div>
    </>
  );
};

export default LoginPanel;
