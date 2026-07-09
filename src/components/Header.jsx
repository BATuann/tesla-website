import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import Button from "./Button";
import { navItems } from "../data/companyInfo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Đóng menu mobile khi đổi trang.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Khóa scroll nền khi mở menu mobile.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const linkClass = ({ isActive }) =>
    `relative py-1 text-sm font-semibold transition-colors ${
      isActive ? "text-navy" : "text-navy-deep/65 hover:text-navy"
    } after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:rounded-full after:bg-gold after:transition-all after:duration-300 ${
      isActive ? "after:w-full" : "after:w-0"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white/95 shadow-header backdrop-blur">
      <div className="container-x flex h-[72px] items-center justify-between">
        <NavLink to="/" aria-label="TESLA - Trang chủ">
          <Logo headerVariant />
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/lien-he" withArrow>
            Liên hệ tư vấn
          </Button>
        </div>

        {/* Hamburger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-navy lg:hidden"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-navy/5 bg-white transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="container-x flex flex-col gap-1 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `rounded-lg px-3 py-3 text-base font-semibold transition-colors ${
                  isActive ? "bg-light text-navy" : "text-navy-deep/70 hover:bg-light"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button to="/lien-he" withArrow fullWidth className="mt-2">
            Liên hệ tư vấn
          </Button>
        </nav>
      </div>
    </header>
  );
}
