import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, ShoppingBag, Lock } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { formatPrice } from "@/data/products";

const inputClass =
  "w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground transition-colors placeholder:text-muted-foreground/50";

const FALLBACK = "linear-gradient(135deg,#e8e0d8 0%,#c8b89a 100%)";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  cardName: string;
}

const EMPTY_FORM: FormState = {
  firstName: "", lastName: "", email: "", phone: "",
  address: "", city: "", state: "", pincode: "", country: "India",
  cardNumber: "", cardExpiry: "", cardCvc: "", cardName: "",
};

type Step = "contact" | "shipping" | "payment";
const STEPS: { id: Step; label: string }[] = [
  { id: "contact",  label: "Contact"  },
  { id: "shipping", label: "Shipping" },
  { id: "payment",  label: "Payment"  },
];

// Format card number with spaces
function fmtCard(v: string) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
// Format expiry MM/YY
function fmtExpiry(v: string) {
  const digits = v.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

export default function Checkout() {
  const navigate  = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const { user }  = useAuth();

  const [step, setStep]   = useState<Step>("contact");
  const [form, setForm]   = useState<FormState>({
    ...EMPTY_FORM,
    email:     (user?.email ?? ""),
    firstName: (user?.metadata?.first_name as string) ?? "",
    lastName:  (user?.metadata?.last_name  as string) ?? "",
    phone:     (user?.metadata?.phone      as string) ?? "",
  });
  const [busy, setBusy]   = useState(false);

  const set = (field: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  // Redirect to home if cart is empty
  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6 pt-16">
          <div className="text-center max-w-sm">
            <ShoppingBag size={40} className="text-muted-foreground/40 mx-auto mb-4" />
            <h2 className="font-heading text-xl mb-3">Your bag is empty</h2>
            <p className="text-sm text-muted-foreground mb-8">
              Add items to your bag before proceeding to checkout.
            </p>
            <Link
              to="/"
              className="inline-block bg-foreground text-background px-10 py-4 text-xs tracking-luxury uppercase font-medium hover:opacity-90 transition-opacity"
            >
              Discover Collections
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const currency = items[0]?.product.currency ?? "INR";
  const shipping = 0; // complimentary
  const total    = subtotal + shipping;
  const stepIdx  = STEPS.findIndex((s) => s.id === step);

  // ── Validation per step ───────────────────────────────────────────
  function validateStep(): boolean {
    if (step === "contact") {
      if (!form.firstName.trim() || !form.lastName.trim()) {
        toast.error("Please enter your first and last name."); return false;
      }
      if (!form.email.trim() || !form.email.includes("@")) {
        toast.error("Please enter a valid email address."); return false;
      }
      if (!form.phone.trim()) {
        toast.error("Please enter your phone number."); return false;
      }
    }
    if (step === "shipping") {
      if (!form.address.trim() || !form.city.trim() || !form.pincode.trim()) {
        toast.error("Please complete your shipping address."); return false;
      }
    }
    if (step === "payment") {
      const raw = form.cardNumber.replace(/\s/g, "");
      if (raw.length !== 16) { toast.error("Enter a valid 16-digit card number."); return false; }
      if (form.cardExpiry.length < 5) { toast.error("Enter a valid expiry date."); return false; }
      if (form.cardCvc.length < 3)    { toast.error("Enter a valid CVC.");         return false; }
      if (!form.cardName.trim())       { toast.error("Enter the name on the card."); return false; }
    }
    return true;
  }

  function handleNext() {
    if (!validateStep()) return;
    if (step === "contact")  setStep("shipping");
    if (step === "shipping") setStep("payment");
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep()) return;
    setBusy(true);

    // Simulate order processing
    await new Promise((r) => setTimeout(r, 1600));

    clearCart();
    setBusy(false);
    toast.success("Order placed! A confirmation has been sent to your email.");
    navigate("/");
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-16">
        {/* Breadcrumb */}
        <div className="border-b border-border">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-4">
            <nav className="flex items-center gap-2 text-xs text-muted-foreground">
              <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
              <ChevronRight size={12} />
              <span className="text-foreground">Checkout</span>
            </nav>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-10">
          {/* Step indicators */}
          <div className="flex items-center justify-center gap-0 mb-10">
            {STEPS.map((s, i) => (
              <div key={s.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => i < stepIdx && setStep(s.id)}
                  disabled={i >= stepIdx}
                  className={`flex items-center gap-2 text-xs tracking-widest uppercase font-medium transition-colors ${
                    s.id === step
                      ? "text-foreground"
                      : i < stepIdx
                      ? "text-muted-foreground hover:text-foreground cursor-pointer"
                      : "text-muted-foreground/40 cursor-default"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-colors ${
                      s.id === step
                        ? "bg-foreground text-background border-foreground"
                        : i < stepIdx
                        ? "border-foreground text-foreground"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {i < stepIdx ? "✓" : i + 1}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
                {i < STEPS.length - 1 && (
                  <div className="w-12 md:w-20 h-px bg-border mx-3" />
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">

            {/* ── Left: Form ── */}
            <form onSubmit={handlePlaceOrder} className="space-y-8">

              {/* CONTACT */}
              {step === "contact" && (
                <section>
                  <h2 className="font-heading text-xl mb-6">Contact Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">First Name *</label>
                      <input className={inputClass} value={form.firstName} onChange={(e) => set("firstName", e.target.value)} placeholder="First name" autoComplete="given-name" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Last Name *</label>
                      <input className={inputClass} value={form.lastName} onChange={(e) => set("lastName", e.target.value)} placeholder="Last name" autoComplete="family-name" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Email *</label>
                      <input type="email" className={inputClass} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="your@email.com" autoComplete="email" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Phone *</label>
                      <input type="tel" className={inputClass} value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98765 43210" autoComplete="tel" />
                    </div>
                  </div>
                </section>
              )}

              {/* SHIPPING */}
              {step === "shipping" && (
                <section>
                  <h2 className="font-heading text-xl mb-6">Shipping Address</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Address *</label>
                      <input className={inputClass} value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="Street address, apartment, suite…" autoComplete="street-address" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">City *</label>
                      <input className={inputClass} value={form.city} onChange={(e) => set("city", e.target.value)} placeholder="City" autoComplete="address-level2" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">State</label>
                      <input className={inputClass} value={form.state} onChange={(e) => set("state", e.target.value)} placeholder="State / Province" autoComplete="address-level1" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">PIN Code *</label>
                      <input className={inputClass} value={form.pincode} onChange={(e) => set("pincode", e.target.value)} placeholder="400001" autoComplete="postal-code" maxLength={6} />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Country</label>
                      <select className={`${inputClass} appearance-none`} value={form.country} onChange={(e) => set("country", e.target.value)}>
                        <option>India</option>
                        <option>United States</option>
                        <option>United Kingdom</option>
                        <option>UAE</option>
                        <option>Singapore</option>
                        <option>France</option>
                        <option>Germany</option>
                        <option>Japan</option>
                      </select>
                    </div>
                  </div>
                </section>
              )}

              {/* PAYMENT */}
              {step === "payment" && (
                <section>
                  <h2 className="font-heading text-xl mb-2">Payment</h2>
                  <p className="text-xs text-muted-foreground mb-6 flex items-center gap-1.5">
                    <Lock size={11} /> All transactions are secure and encrypted.
                  </p>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Card Number *</label>
                      <input
                        className={`${inputClass} font-mono tracking-widest`}
                        value={form.cardNumber}
                        onChange={(e) => set("cardNumber", fmtCard(e.target.value))}
                        placeholder="1234 5678 9012 3456"
                        inputMode="numeric"
                        autoComplete="cc-number"
                        maxLength={19}
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Name on Card *</label>
                      <input className={inputClass} value={form.cardName} onChange={(e) => set("cardName", e.target.value)} placeholder="Ayush Bothra" autoComplete="cc-name" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs tracking-widest uppercase mb-2 font-medium">Expiry *</label>
                        <input
                          className={`${inputClass} font-mono`}
                          value={form.cardExpiry}
                          onChange={(e) => set("cardExpiry", fmtExpiry(e.target.value))}
                          placeholder="MM/YY"
                          inputMode="numeric"
                          autoComplete="cc-exp"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <label className="block text-xs tracking-widest uppercase mb-2 font-medium">CVC *</label>
                        <input
                          className={`${inputClass} font-mono`}
                          value={form.cardCvc}
                          onChange={(e) => set("cardCvc", e.target.value.replace(/\D/g, "").slice(0, 4))}
                          placeholder="•••"
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-border">
                {stepIdx > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStep(STEPS[stepIdx - 1].id)}
                    className="text-xs tracking-widest uppercase underline hover:opacity-70 transition-opacity"
                  >
                    ← Back
                  </button>
                ) : (
                  <Link to="/" className="text-xs tracking-widest uppercase underline hover:opacity-70 transition-opacity">
                    ← Continue Shopping
                  </Link>
                )}

                {step !== "payment" ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="bg-foreground text-background px-10 py-4 text-xs tracking-luxury uppercase font-medium hover:opacity-90 transition-opacity"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={busy}
                    className="bg-foreground text-background px-10 py-4 text-xs tracking-luxury uppercase font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
                  >
                    {busy ? (
                      <>
                        <svg className="animate-spin w-3.5 h-3.5" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="40 60" />
                        </svg>
                        Placing Order…
                      </>
                    ) : (
                      <>
                        <Lock size={12} />
                        Place Order · {formatPrice(total, currency)}
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>

            {/* ── Right: Order Summary ── */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className="border border-border p-6 space-y-6">
                <h3 className="font-heading text-lg">Order Summary</h3>

                {/* Items */}
                <div className="space-y-4 max-h-[40vh] overflow-y-auto">
                  {items.map(({ product, quantity, color }) => (
                    <div key={`${product.id}__${color}`} className="flex gap-3">
                      <div className="w-14 h-16 flex-shrink-0 overflow-hidden bg-secondary relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            const el = e.currentTarget as HTMLImageElement;
                            el.style.background = FALLBACK;
                            el.src = "";
                          }}
                        />
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-foreground text-background text-[10px] font-bold flex items-center justify-center">
                          {quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium leading-snug truncate">{product.name}</p>
                        {color && <p className="text-[11px] text-muted-foreground uppercase tracking-wide mt-0.5">{color}</p>}
                        <p className="text-sm mt-1">{formatPrice(product.price * quantity, product.currency)}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="border-t border-border pt-4 space-y-2.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(subtotal, currency)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-green-600 text-xs font-medium uppercase tracking-wide">Complimentary</span>
                  </div>
                  <div className="flex justify-between font-heading text-base border-t border-border pt-3 mt-1">
                    <span>Total</span>
                    <span>{formatPrice(total, currency)}</span>
                  </div>
                </div>

                {/* Trust badges */}
                <div className="border-t border-border pt-4 space-y-2">
                  {["Complimentary delivery on all orders", "Free returns within 30 days", "Secure encrypted checkout"].map((txt) => (
                    <p key={txt} className="text-[11px] text-muted-foreground flex items-start gap-2">
                      <span className="text-foreground mt-px">✓</span>
                      {txt}
                    </p>
                  ))}
                </div>
              </div>
            </aside>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
