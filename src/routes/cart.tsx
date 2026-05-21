import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { useCart } from "@/hooks/useCart";
import { Minus, Plus, Trash2, ShieldCheck, Ticket, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Vault Cart — VOID Archive 01" },
      { name: "description", content: "Secure your high-tech technical silhouette allocations." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
    clearCart,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState("");

  const [checkoutState, setCheckoutState] = useState<"idle" | "validating" | "processing" | "success">("idle");
  const [progress, setProgress] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", card: "", expiry: "", cvc: "" });
  const [txnId, setTxnId] = useState("");

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "VOID10") {
      setDiscountPercent(10);
      setAppliedPromo("VOID10");
      toast.success("Promo code VOID10 applied: 10% discount!");
      setPromoCode("");
    } else {
      toast.error("Invalid promo code. Try 'VOID10'");
    }
  };

  const handleRemovePromo = () => {
    setDiscountPercent(0);
    setAppliedPromo("");
    toast.info("Promo code removed");
  };

  const discountedAmount = cartTotal * (discountPercent / 100);
  const finalTotal = cartTotal - discountedAmount;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.card) {
      toast.error("Please fill in essential checkout fields.");
      return;
    }

    setCheckoutState("processing");
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((old) => {
        if (old >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setTxnId(`VOID-TXN-${(Math.random() * 900000 + 100000).toFixed(0)}`);
            setCheckoutState("success");
            clearCart();
          }, 500);
          return 100;
        }
        return old + 10;
      });
    }, 200);
  };

  return (
    <main className="bg-onyx text-bone min-h-screen overflow-x-hidden">
      <Nav />

      {checkoutState !== "success" ? (
        <>
          <PageHeader
            index="00"
            eyebrow="Vault Allocation"
            title={cart.length === 0 ? "Your archive is empty." : "Secure your garments."}
            description={
              cart.length === 0
                ? "No pieces selected. Begin by entering the current series — Drop 001 closes when the timer ends."
                : "Confirm sizes, adjust allocations, and complete standard ledger authorization to secure delivery."
            }
          />

          {cart.length === 0 ? (
            <section className="px-6 md:px-10 max-w-7xl mx-auto pb-32 md:pb-44">
              <div className="border border-bone/10 p-10 md:p-16 flex flex-col md:flex-row md:items-center md:justify-between gap-8 bg-basalt/40">
                <div>
                  <span className="text-[10px] tracking-[0.4em] uppercase text-bone/40 block mb-3">
                    Active Recommendation
                  </span>
                  <p className="font-serif italic text-3xl md:text-4xl max-w-[20ch] leading-tight text-bone/90">
                    Start with the Monolith Puffer.
                  </p>
                </div>
                <Link
                  to="/collections"
                  className="self-start md:self-auto inline-flex px-8 py-4 bg-bone text-onyx text-[11px] tracking-[0.35em] uppercase rounded-full hover:bg-crimson hover:text-bone transition-all duration-500 font-bold"
                >
                  Enter Collections →
                </Link>
              </div>
            </section>
          ) : (
            <section className="px-6 md:px-10 max-w-7xl mx-auto pb-32 md:pb-44">
              {checkoutState === "processing" ? (
                <div className="border border-bone/15 p-16 flex flex-col items-center justify-center text-center bg-basalt/20 min-h-[400px] animate-fade">
                  <Loader2 className="size-12 animate-spin text-crimson mb-6" />
                  <p className="font-serif italic text-3xl">Securing Allocation Node...</p>
                  <p className="mt-3 text-xs tracking-[0.3em] uppercase text-bone/45">
                    Validating high-speed secure payment tunnel
                  </p>
                  <div className="w-full max-w-sm bg-basalt border border-bone/10 h-2 mt-10 overflow-hidden rounded-full relative">
                    <div
                      className="h-full bg-bone transition-all duration-150 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-bone/50 mt-3">{progress}%</span>
                </div>
              ) : (
                <div className="grid grid-cols-12 gap-8 lg:gap-14 items-start">
                  {/* Left Column - Product Listings */}
                  <div className="col-span-12 lg:col-span-7 space-y-8">
                    <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-bone/40 border-b border-bone/10 pb-4 font-mono">
                      Allocation Details ({cart.reduce((a, c) => a + c.quantity, 0)})
                    </h3>

                    <div className="divide-y divide-bone/10">
                      {cart.map((item) => (
                        <div
                          key={`${item.code}-${item.size}`}
                          className="flex gap-6 py-6 items-start first:pt-0"
                        >
                          <div className="w-24 md:w-28 aspect-[3/4] bg-basalt border border-bone/10 overflow-hidden shrink-0">
                            <img
                              src={item.img}
                              alt={item.name}
                              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="text-[9px] font-mono tracking-widest text-bone/40 block mb-1">
                                  {item.code}
                                </span>
                                <h4 className="text-base font-semibold tracking-wide uppercase text-bone">
                                  {item.name}
                                </h4>
                                <span className="text-xs text-bone/55 block mt-1">{item.category}</span>
                              </div>
                              <span className="font-serif italic text-lg text-bone/90">{item.price}</span>
                            </div>

                            <div className="flex items-center justify-between mt-6">
                              {/* Quantity triggers */}
                              <div className="flex items-center border border-bone/15 bg-basalt/20">
                                <button
                                  onClick={() =>
                                    updateQuantity(item.code, item.size, item.quantity - 1)
                                  }
                                  className="size-8 flex items-center justify-center hover:bg-basalt hover:text-bone text-bone/50 transition-colors"
                                >
                                  <Minus className="size-3.5" />
                                </button>
                                <span className="w-10 text-center text-xs font-mono tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() =>
                                    updateQuantity(item.code, item.size, item.quantity + 1)
                                  }
                                  className="size-8 flex items-center justify-center hover:bg-basalt hover:text-bone text-bone/50 transition-colors"
                                >
                                  <Plus className="size-3.5" />
                                </button>
                              </div>

                              <div className="flex items-center gap-6">
                                <span className="text-xs font-mono text-silver">
                                  SIZE: <span className="text-bone font-bold">{item.size}</span>
                                </span>
                                <button
                                  onClick={() => removeFromCart(item.code, item.size)}
                                  className="text-bone/40 hover:text-crimson transition-colors p-2"
                                  aria-label="Remove item"
                                >
                                  <Trash2 className="size-4.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column - Billing & Checkout */}
                  <div className="col-span-12 lg:col-span-5 space-y-8 lg:sticky lg:top-32">
                    {/* Invoice Summary */}
                    <div className="bg-basalt/40 border border-bone/10 p-6 md:p-8 space-y-6">
                      <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-bone/45 font-mono">
                        Ledger Summary
                      </h3>

                      <div className="space-y-4 text-xs font-mono">
                        <div className="flex justify-between">
                          <span className="text-bone/40">SUBTOTAL</span>
                          <span>${cartTotal.toLocaleString()}</span>
                        </div>

                        {appliedPromo && (
                          <div className="flex justify-between text-crimson">
                            <div className="flex items-center gap-1.5">
                              <span>PROMO ({appliedPromo})</span>
                              <button
                                onClick={handleRemovePromo}
                                className="text-[10px] text-bone/40 hover:text-bone hover:underline font-sans cursor-pointer"
                              >
                                (Remove)
                              </button>
                            </div>
                            <span>-${discountedAmount.toLocaleString()}</span>
                          </div>
                        )}

                        <div className="flex justify-between">
                          <span className="text-bone/40">SECURE COURIER</span>
                          <span className="text-bone">FREE</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-bone/40">DUTIES & IMPORT VAT</span>
                          <span className="text-bone">INCLUDED</span>
                        </div>

                        <div className="border-t border-bone/10 pt-4 flex justify-between items-end font-serif">
                          <span className="text-sm tracking-wide text-bone/60">TOTAL VALUE</span>
                          <span className="text-2xl text-bone italic font-semibold">
                            ${finalTotal.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* Promo Code Input */}
                      <form onSubmit={handleApplyPromo} className="flex gap-2">
                        <div className="relative flex-1">
                          <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-bone/40" />
                          <input
                            type="text"
                            placeholder="Enter Code (VOID10)"
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            className="w-full bg-basalt/80 border border-bone/10 py-2.5 pl-10 pr-4 text-xs tracking-wider font-mono text-bone placeholder:text-bone/30 focus:outline-none focus:border-bone/35"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-5 bg-bone text-onyx hover:bg-crimson hover:text-bone text-[10px] tracking-[0.2em] uppercase transition-all duration-300"
                        >
                          Apply
                        </button>
                      </form>
                    </div>

                    {/* Secure Checkout Form */}
                    <div className="border border-bone/10 p-6 md:p-8 space-y-6">
                      <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-bone/80 font-mono">
                        <ShieldCheck className="size-4 text-crimson" />
                        Archival Authorization
                      </div>

                      <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                        <div className="space-y-1">
                          <label className="text-[9px] tracking-widest text-bone/40 uppercase font-mono">
                            Full Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Full Name"
                            className="w-full bg-basalt/40 border border-bone/10 p-3 text-xs text-bone tracking-wide placeholder:text-bone/30 focus:outline-none focus:border-bone/35"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] tracking-widest text-bone/40 uppercase font-mono">
                            Nomad Email Address
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="nomad@void.archive"
                            className="w-full bg-basalt/40 border border-bone/10 p-3 text-xs text-bone tracking-wide placeholder:text-bone/30 focus:outline-none focus:border-bone/35"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] tracking-widest text-bone/40 uppercase font-mono">
                            Garment Vault Card Number
                          </label>
                          <input
                            type="text"
                            name="card"
                            required
                            maxLength={19}
                            value={formData.card}
                            onChange={handleInputChange}
                            placeholder="•••• •••• •••• ••••"
                            className="w-full bg-basalt/40 border border-bone/10 p-3 text-xs text-bone tracking-wide font-mono placeholder:text-bone/30 focus:outline-none focus:border-bone/35"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[9px] tracking-widest text-bone/40 uppercase font-mono">
                              Expiry
                            </label>
                            <input
                              type="text"
                              name="expiry"
                              placeholder="MM/YY"
                              maxLength={5}
                              className="w-full bg-basalt/40 border border-bone/10 p-3 text-xs text-bone tracking-wide font-mono placeholder:text-bone/30 focus:outline-none focus:border-bone/35"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[9px] tracking-widest text-bone/40 uppercase font-mono">
                              CVC Code
                            </label>
                            <input
                              type="text"
                              name="cvc"
                              placeholder="•••"
                              maxLength={4}
                              className="w-full bg-basalt/40 border border-bone/10 p-3 text-xs text-bone tracking-wide font-mono placeholder:text-bone/30 focus:outline-none focus:border-bone/35"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full py-4 bg-bone text-onyx hover:bg-crimson hover:text-bone text-[10px] tracking-[0.35em] uppercase font-bold transition-all duration-500 mt-6 shadow-lg hover:scale-[1.01]"
                        >
                          Complete Secure Allocation
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}
        </>
      ) : (
        /* Full Screen Checkout Success State */
        <section className="px-6 md:px-10 max-w-3xl mx-auto py-32 md:py-48 text-center animate-reveal">
          <CheckCircle2 className="size-20 mx-auto text-bone stroke-[1.2] mb-8 animate-pulse" />
          <h2 className="font-serif italic text-4xl md:text-6xl text-bone mb-6">
            Archive Secured.
          </h2>
          <p className="text-sm text-bone/60 max-w-[46ch] mx-auto leading-relaxed mb-12">
            Your transactions and allocation entries are fully authorized. 
            The secure courier dispatch protocol is now active. You will receive real-time courier geo-hashes at your registered nomad address.
          </p>

          <div className="border border-bone/10 bg-basalt/40 p-8 text-left font-mono space-y-4 max-w-md mx-auto mb-12">
            <div className="flex justify-between text-xs">
              <span className="text-bone/40">TRANSACTION HASH:</span>
              <span className="text-bone">{txnId}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-bone/40">COURIER SERVICE:</span>
              <span className="text-bone">EXPRESS AIR ROUTE 01</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-bone/40">TARGET SECURE VAULT:</span>
              <span className="text-bone">BERLIN-DE-VAULT-02</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-bone/40">NOMAD LEDGER STATUS:</span>
              <span className="text-crimson font-bold uppercase animate-pulse">Confirmed</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="px-8 py-4 border border-bone/20 hover:border-bone text-[10px] tracking-[0.3em] uppercase transition-colors font-semibold"
            >
              Return Home
            </Link>
            <Link
              to="/collections"
              className="px-8 py-4 bg-bone text-onyx hover:bg-crimson hover:text-bone text-[10px] tracking-[0.3em] uppercase transition-all duration-500 font-semibold"
            >
              Continue Exploring
            </Link>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
