import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import Logo from "./Logo";
import { companyInfo, navItems } from "../data/companyInfo";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo
            headerVariant
            className="w-fit rounded-xl bg-white px-3.5 py-2.5 shadow-[0_12px_28px_-16px_rgba(0,0,0,0.65)]"
          />
          <p className="mt-5 max-w-sm text-sm font-medium leading-relaxed text-white/70">
            {companyInfo.legalName}
          </p>
          <p className="mt-3 text-sm text-white/55">MST: {companyInfo.taxCode}</p>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-sm font-bold uppercase tracking-wider text-gold">Liên kết</h4>
          <ul className="mt-4 space-y-3">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-gold">Liên hệ</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
              <span>{companyInfo.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
              <span>{companyInfo.phone}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 shrink-0 text-gold" strokeWidth={2} />
              <span>{companyInfo.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <span>© 2026 Tesla Việt Nam. All rights reserved.</span>
          <span>Thành lập {companyInfo.founded}</span>
        </div>
      </div>
    </footer>
  );
}
