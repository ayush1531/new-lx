import { useState } from "react";
import { X, Eye, EyeOff, User, LogOut, ShoppingBag, Heart, ChevronRight, Package } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";

interface LoginPanelProps {
  onClose: () => void;
}

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4" />
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853" />
    <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.997 8.997 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05" />
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 6.29C4.672 4.163 6.656 2.58 9 2.58z" fill="#EA4335" />
  </svg>
);

// ─── Logged-in view ───────────────────────────────────────────────

function AccountPanel({ onClose }: { onClose: () => void }) {
  const { user, signOut } = useAuth();
  const { itemCount, openCart } = useCart();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);

  const firstName = (user?.metadata?.first_name as string) || "";
  const lastName  = (user?.metadata?.last_name  as string) || "";
  const title     = (user?.metadata?.title       as string) || "";
  const fullName  = [title, firstName, lastName].filter(Boolean).join(" ");

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
    setSigningOut(false);
    toast.success("You have been signed out.");
    onClose();
  };

  const menuItems = [
    {
      icon: <Package size={16} />,
      label: "My Orders",
      sub: "Track & manage your orders",
      onClick: () => { onClose(); navigate("/"); },
    },
    {
      icon: <Heart size={16} />,
      label: "Wishlist",
      sub: "Items you've saved",
      onClick: () => { onClose(); },
    },
    {
      icon: <ShoppingBag size={16} />,
      label: "Shopping Bag",
      sub: itemCount > 0 ? `${itemCount} item${itemCount > 1 ? "s" : ""} in your bag` : "Your bag is empty",
      onClick: () => { onClose(); openCart(); },
    },
    {
      icon: <User size={16} />,
      label: "Account Details",
      sub: "Update your profile & password",
      onClick: () => { onClose(); navigate("/"); },
    },
  ];

  return (
    <>
      <div className="fixed inset-0 bg-foreground/40 z-50 animate-fade-in" onClick={onClose} aria-hidden />

      <div className="fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-background z-50 flex flex-col shadow-2xl"
        style={{ animation: "slideInRight 0.28s ease-out" }}>

        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-border flex-shrink-0">
          <h2 className="font-heading text-xl">My Account</h2>
          <button type="button" onClick={onClose} className="hover:opacity-60 transition-opacity p-1" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {/* Welcome card */}
        <div className="px-8 py-7 border-b border-border bg-secondary/30 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center flex-shrink-0">
              <span className="font-heading text-lg font-semibold">
                {firstName ? firstName[0].toUpperCase() : (user?.email?.[0]?.toUpperCase() ?? "U")}
              </span>
            </div>
            <div className="min-w-0">
              {fullName ? (
                <p className="font-heading text-base truncate">{fullName}</p>
              ) : null}
              <p className="text-sm text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Menu items */}
        <nav className="flex-1 overflow-y-auto px-4 py-4">
          {menuItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="w-full flex items-center gap-4 px-4 py-4 hover:bg-secondary/60 transition-colors rounded-sm group text-left"
            >
              <div className="w-9 h-9 rounded-full border border-border flex items-center justify-center flex-shrink-0 group-hover:border-foreground transition-colors text-muted-foreground group-hover:text-foreground">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">{item.sub}</p>
              </div>
              <ChevronRight size={14} className="text-muted-foreground flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="flex-shrink-0 border-t border-border px-8 py-6 space-y-3">
          <Link
            to="/checkout"
            onClick={onClose}
            className="block w-full bg-foreground text-background text-center py-3.5 text-xs tracking-luxury uppercase font-medium hover:opacity-90 transition-opacity"
          >
            Go to Checkout
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="w-full flex items-center justify-center gap-2 border border-border py-3.5 text-xs tracking-luxury uppercase font-medium hover:bg-secondary transition-colors disabled:opacity-50"
          >
            <LogOut size={13} />
            {signingOut ? "Signing out…" : "Sign Out"}
          </button>
        </div>
      </div>
    </>
  );
}

// ─── Login view ───────────────────────────────────────────────────

const LoginPanel = ({ onClose }: LoginPanelProps) => {
  const { signInWithPassword, signInWithGoogle, signInWithMagicLink, resetPassword, configured, ready, user } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  // ── If already signed in, show account panel ─────────────────────
  if (ready && user) {
    return <AccountPanel onClose={onClose} />;
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!configured) { toast.error("Supabase is not configured."); return; }
    if (!email.trim() || !password) { toast.error("Enter your email and password."); return; }
    setBusy(true);
    const { error } = await signInWithPassword(email.trim(), password);
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Welcome back!");
    onClose();
  };

  const handleGoogle = async () => {
    if (!configured) { toast.error("Supabase is not configured."); return; }
    setBusy(true);
    const { error } = await signInWithGoogle();
    setBusy(false);
    if (error) toast.error(error.message);
  };

  const handleMagicLink = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!configured) { toast.error("Supabase is not configured."); return; }
    if (!email.trim()) { toast.error("Enter your email first."); return; }
    setBusy(true);
    const { error } = await signInWithMagicLink(email.trim());
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Check your inbox for the sign-in link.");
  };

  const handleForgotPassword = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!configured) { toast.error("Supabase is not configured."); return; }
    if (!email.trim()) { toast.error("Enter your email to receive a reset link."); return; }
    setBusy(true);
    const { error } = await resetPassword(email.trim());
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    toast.success("If an account exists, a reset link has been sent.");
  };

  return (
    <>
      <div className="fixed inset-0 bg-foreground/50 z-50 animate-fade-in" onClick={onClose} aria-hidden />

      <div className="fixed top-0 right-0 bottom-0 w-full max-w-[480px] bg-background z-50 overflow-y-auto shadow-2xl"
        style={{ animation: "slideInRight 0.28s ease-out" }}>

        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-border">
          <h2 className="font-heading text-xl">My Account</h2>
          <button type="button" onClick={onClose} className="hover:opacity-60 transition-opacity p-1" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="px-8 py-10 space-y-8">
          {!configured && ready && (
            <div className="border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
              Supabase is not configured. Copy <code className="font-mono text-xs">.env.example</code> to <code className="font-mono text-xs">.env</code> and add your credentials.
            </div>
          )}

          {/* Existing account section */}
          <div>
            <h3 className="font-heading text-lg mb-6">I already have an account</h3>

            <button
              type="button"
              onClick={handleGoogle}
              disabled={busy || !ready}
              className="w-full border border-border py-3 px-6 flex items-center justify-center gap-3 text-sm font-medium hover:bg-secondary transition-colors disabled:opacity-50 mb-5"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <div className="flex items-center gap-4 mb-5">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs text-muted-foreground tracking-widest uppercase">or</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <form className="space-y-4" onSubmit={handleSignIn}>
              <div>
                <label className="block text-xs tracking-widest uppercase mb-2 font-medium">
                  Email <span className="text-muted-foreground">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="your@email.com"
                  className="w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/50"
                />
              </div>

              <div>
                <label className="block text-xs tracking-widest uppercase mb-2 font-medium">
                  Password <span className="text-muted-foreground">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="w-full border border-border bg-background px-4 py-3 pr-12 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/50"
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
                <div className="flex items-center justify-between mt-2">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
                  >
                    Forgot password?
                  </button>
                  <button
                    type="button"
                    onClick={handleMagicLink}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
                  >
                    Email me a link
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={busy || !ready}
                className="w-full bg-foreground text-background py-4 text-xs tracking-luxury uppercase font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {busy ? "Signing in…" : "Sign In"}
              </button>
            </form>
          </div>

          <div className="h-px bg-border" />

          <div>
            <h3 className="font-heading text-lg mb-2">I&apos;m new to NewLuxe</h3>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Enjoy a more personalised experience, exclusive access to new collections and special member benefits.
            </p>
            <button
              type="button"
              onClick={() => { onClose(); navigate("/signup"); }}
              className="w-full border border-foreground py-4 text-xs tracking-luxury uppercase font-medium hover:bg-foreground hover:text-background transition-colors"
            >
              Create an Account
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPanel;
