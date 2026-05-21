import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Minus, Plus, Trash2, Loader2, CheckCircle2, ShoppingBag } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function CartDrawer() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    isCartOpen,
    setIsCartOpen,
    cartTotal,
    clearCart,
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<"idle" | "processing" | "success">("idle");
  const [progress, setProgress] = useState(0);

  const startCheckout = () => {
    setCheckoutStep("processing");
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((old) => {
        if (old >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setCheckoutStep("success");
            clearCart();
          }, 400);
          return 100;
        }
        return old + 8;
      });
    }, 150);
  };

  const handleClose = (open: boolean) => {
    setIsCartOpen(open);
    if (!open) {
      // Reset checkout state when closed
      setTimeout(() => {
        setCheckoutStep("idle");
        setProgress(0);
      }, 500);
    }
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={handleClose}>
      <SheetContent
        className="w-full sm:max-w-md bg-onyx border-l border-bone/15 p-6 flex flex-col text-bone"
        side="right"
      >
        <SheetHeader className="border-b border-bone/10 pb-4 text-left">
          <SheetTitle className="text-xl font-medium tracking-[0.1em] uppercase text-bone flex items-center gap-3">
            <ShoppingBag className="size-5 text-crimson" />
            Archive Vault
          </SheetTitle>
          <span className="text-[10px] tracking-[0.3em] uppercase text-bone/40">
            Selected Silhouettes
          </span>
        </SheetHeader>

        {checkoutStep === "idle" && (
          <>
            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                <div className="size-16 rounded-full border border-dashed border-bone/20 flex items-center justify-center mb-6">
                  <ShoppingBag className="size-6 text-bone/30" />
                </div>
                <p className="font-serif italic text-xl text-bone/80">Your archive is empty.</p>
                <p className="mt-3 text-xs text-bone/40 max-w-[28ch] mx-auto leading-relaxed">
                  No limited pieces selected. Enter the collections or explore details to begin.
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="mt-8 px-6 py-3 border border-bone/15 hover:border-bone text-[10px] tracking-[0.3em] uppercase transition-colors"
                >
                  Return to Lookbook
                </button>
              </div>
            ) : (
              <>
                {/* Scrollable list */}
                <div className="flex-1 overflow-y-auto pr-1 py-4 space-y-6 hide-scrollbar">
                  {cart.map((item) => (
                    <div
                      key={`${item.code}-${item.size}`}
                      className="flex gap-4 pb-6 border-b border-bone/5 items-start"
                    >
                      <div className="size-20 shrink-0 bg-basalt overflow-hidden border border-bone/10">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-xs font-semibold tracking-wide uppercase truncate">
                            {item.name}
                          </h4>
                          <span className="font-serif italic text-sm">{item.price}</span>
                        </div>
                        <p className="text-[9px] tracking-wider uppercase text-bone/40 mt-1">
                          Code: {item.code}
                        </p>
                        <p className="text-[10px] tracking-wider uppercase text-silver/80 mt-1">
                          Size: <span className="text-bone font-medium">{item.size}</span>
                        </p>

                        <div className="flex items-center justify-between mt-4">
                          {/* Quantity control */}
                          <div className="flex items-center border border-bone/15">
                            <button
                              onClick={() =>
                                updateQuantity(item.code, item.size, item.quantity - 1)
                              }
                              className="size-7 flex items-center justify-center hover:bg-basalt hover:text-bone text-bone/60 transition-colors"
                            >
                              <Minus className="size-3" />
                            </button>
                            <span className="w-8 text-center text-xs tabular-nums font-mono">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.code, item.size, item.quantity + 1)
                              }
                              className="size-7 flex items-center justify-center hover:bg-basalt hover:text-bone text-bone/60 transition-colors"
                            >
                              <Plus className="size-3" />
                            </button>
                          </div>

                          {/* Delete */}
                          <button
                            onClick={() => removeFromCart(item.code, item.size)}
                            className="text-bone/40 hover:text-crimson transition-colors p-1"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer details */}
                <div className="border-t border-bone/15 pt-6 mt-auto space-y-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[9px] tracking-[0.4em] uppercase text-bone/40 block mb-1">
                        Shipping
                      </span>
                      <span className="text-[10px] tracking-[0.2em] uppercase text-bone">
                        Free Express
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] tracking-[0.4em] uppercase text-bone/40 block mb-1">
                        Vault Total
                      </span>
                      <span className="font-serif italic text-2xl text-bone">
                        ${cartTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 grid grid-cols-2 gap-3">
                    <Link
                      to="/cart"
                      onClick={() => setIsCartOpen(false)}
                      className="flex items-center justify-center border border-bone/25 hover:border-bone text-[10px] tracking-[0.3em] uppercase py-4 text-center transition-colors"
                    >
                      View Cart
                    </Link>
                    <button
                      onClick={startCheckout}
                      className="bg-bone text-onyx hover:bg-crimson hover:text-bone text-[10px] tracking-[0.3em] uppercase py-4 font-semibold text-center transition-all duration-500"
                    >
                      Instant Check Out
                    </button>
                  </div>

                  <p className="text-[9px] text-center text-bone/30 tracking-wider">
                    Secure archival allocation · Strictly limited quantity
                  </p>
                </div>
              </>
            )}
          </>
        )}

        {checkoutStep === "processing" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 animate-fade">
            <Loader2 className="size-10 animate-spin text-crimson mb-6" />
            <p className="font-serif italic text-2xl">Securing Allocation...</p>
            <p className="mt-2 text-xs text-bone/40 tracking-widest uppercase">
              Establishing node link to vault
            </p>
            <div className="w-full max-w-xs bg-basalt border border-bone/10 h-2 mt-8 overflow-hidden rounded-full relative">
              <div
                className="h-full bg-bone transition-all duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] font-mono text-bone/50 mt-2">{progress}%</span>
          </div>
        )}

        {checkoutStep === "success" && (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 animate-reveal">
            <CheckCircle2 className="size-16 text-bone stroke-[1.25] mb-6 animate-pulse" />
            <p className="font-serif italic text-3xl">Archive Secured.</p>
            <p className="mt-4 text-xs text-bone/50 max-w-[32ch] leading-relaxed mx-auto">
              Your technical garments are reserved. An email with security tracking hash and delivery details is en route.
            </p>
            <div className="border border-bone/10 bg-basalt/60 p-5 mt-8 w-full text-left font-mono space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-bone/40">TRANSACTION INDEX:</span>
                <span className="text-bone">VOID-{(Math.random() * 9000 + 1000).toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-bone/40">NODE ALLOCATION:</span>
                <span className="text-bone">TOKYO-VAULT-01A</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-bone/40">STATUS:</span>
                <span className="text-crimson font-bold uppercase animate-pulse">Delivering</span>
              </div>
            </div>
            <button
              onClick={() => handleClose(false)}
              className="mt-10 px-8 py-4 bg-bone text-onyx hover:bg-crimson hover:text-bone text-[10px] tracking-[0.3em] uppercase transition-all duration-500 w-full"
            >
              Finish Session
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
