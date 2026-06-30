import { useEffect } from "react";
import { X } from "lucide-react";
import { iconMap } from "./icons";

export default function ServiceModal({ service, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!service) return null;
  const Icon = iconMap[service.icon];

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={service.title}
    >
      <div
        className="absolute inset-0 bg-navy-deep/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-card bg-white p-7 shadow-card-hover animate-fadeUp sm:p-9">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-navy-deep/50 transition-colors hover:bg-light hover:text-navy"
          aria-label="Đóng"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-4">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-light ring-1 ring-gold/40">
            <Icon className="h-7 w-7 text-navy" strokeWidth={1.8} />
          </span>
          <div>
            <span className="text-xs font-bold tracking-wider text-gold-dark">
              Dịch vụ {service.id}
            </span>
            <h3 className="text-xl font-bold leading-snug text-navy">{service.title}</h3>
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-navy-deep/70">{service.summary}</p>

        <div className="mt-6 rounded-2xl bg-light p-5">
          <h4 className="text-sm font-bold uppercase tracking-wider text-navy">Nội dung tư vấn</h4>
          <ul className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {service.details.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-sm text-navy-deep/75">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
