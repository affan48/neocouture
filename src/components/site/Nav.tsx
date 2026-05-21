import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/hooks/useCart";
import { CartDrawer } from "./CartDrawer";

const navLinks = [
  { to: "/collections", label: "Collections" },
  { to: "/editorial", label: "Editorial" },
  { to: "/stylist", label: "Stylist" },
  { to: "/culture", label: "Culture" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsCartOpen(true);
  };

  return (
    <>
      <nav
        className={`fixed top-0 z-40 w-full px-6 md:px-10 flex justify-between items-end mix-blend-difference transition-all duration-700 ${
          scrolled ? "py-4 bg-black/10 backdrop-blur-sm" : "py-7"
        }`}
      >
        <Link to="/" className="flex flex-col leading-none">
          <span className="text-xs tracking-[0.3em] font-medium uppercase text-bone">Void</span>
          <span className="text-[10px] tracking-[0.2em] text-bone/40 mt-1">Archive 01—A</span>
        </Link>
        <div className="hidden md:flex gap-10 text-[11px] tracking-[0.25em] font-medium uppercase">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{ className: "text-crimson" }}
              className="text-bone hover:text-bone/50 transition-colors duration-500"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <a
          href="/cart"
          onClick={handleCartClick}
          className="flex items-center gap-3 group cursor-pointer text-[11px] tracking-[0.25em] font-medium uppercase text-bone"
        >
          <span>Cart</span>
          <span className="size-5 bg-bone text-onyx rounded-full flex items-center justify-center text-[9px] font-mono group-hover:bg-crimson group-hover:text-bone transition-colors duration-500 font-bold">
            {cartCount}
          </span>
        </a>
      </nav>
      {/* Include the sliding drawer in the layout */}
      <CartDrawer />
    </>
  );
}
