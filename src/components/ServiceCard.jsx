import { ArrowRight } from "lucide-react";
import { iconMap } from "./icons";

export default function ServiceCard({ service, onOpen }) {
  const Icon = iconMap[service.icon];
  const wide = service.wide;

  return (
    <article
      className={`group relative flex flex-col rounded-card border border-navy/[0.07] bg-white p-7 shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      {/* số thứ tự mờ lớn */}
      <span className="pointer-events-none absolute right-6 top-5 text-4xl font-black leading-none text-navy/[0.06]">
        {service.id}
      </span>

      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-light ring-1 ring-gold/40">
        <Icon className="h-6 w-6 text-navy" strokeWidth={1.8} />
      </span>

      <h3 className="mt-5 max-w-[88%] text-lg font-bold leading-snug text-navy">
        {service.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-navy-deep/65">{service.summary}</p>

      {/* card rộng: hiện bullet 2 cột ngay trên card */}
      {wide && (
        <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {service.details.map((d) => (
            <li key={d} className="flex items-start gap-2 text-sm text-navy-deep/70">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={() => onOpen(service)}
        className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy transition-colors hover:text-gold-dark"
      >
        Xem chi tiết
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
      </button>
    </article>
  );
}
