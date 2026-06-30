import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { companyInfo } from "../data/companyInfo";

const rows = [
  { icon: MapPin, label: "Địa chỉ", value: companyInfo.address },
  { icon: Phone, label: "Điện thoại", value: companyInfo.phone },
  { icon: Mail, label: "Email", value: companyInfo.email },
  { icon: Clock, label: "Thời gian làm việc", value: companyInfo.workingHours },
];

export default function ContactInfo() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-card bg-light p-7 sm:p-9">
      <h3 className="text-lg font-bold uppercase tracking-wider text-navy">Thông tin liên hệ</h3>

      <ul className="mt-7 space-y-6">
        {rows.map(({ icon: Icon, label, value }) => (
          <li key={label} className="flex gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-gold/40">
              <Icon className="h-5 w-5 text-navy" strokeWidth={2} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-gold-dark">{label}</p>
              <p className="mt-1 text-sm leading-relaxed text-navy-deep/75">{value}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* line art thành phố */}
      <svg
        className="mt-auto w-full text-navy/15"
        viewBox="0 0 320 90"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.5">
          <path d="M0 90 V60 H22 V40 H40 V90" />
          <path d="M44 90 V30 H66 V50 H82 V90" />
          <path d="M86 90 V46 H104 V20 H120 V46 H134 V90" />
          <path d="M138 90 V54 H158 V36 H176 V90" />
          <path d="M180 90 V24 H198 V44 H214 V90" />
          <path d="M218 90 V50 H236 V32 H254 V58 H270 V90" />
          <path d="M274 90 V40 H294 V60 H320 V90" />
        </g>
        <g fill="currentColor" opacity="0.5">
          <rect x="8" y="46" width="4" height="4" />
          <rect x="50" y="38" width="4" height="4" />
          <rect x="108" y="28" width="4" height="4" />
          <rect x="184" y="32" width="4" height="4" />
          <rect x="240" y="40" width="4" height="4" />
          <rect x="280" y="48" width="4" height="4" />
        </g>
      </svg>
    </div>
  );
}
