import { IconBadge } from "./icons";
import { servicePreview } from "../data/services";

export default function ServicePreview() {
  return (
    <section className="bg-white">
      <div className="container-x -mt-8 grid gap-px overflow-hidden rounded-card bg-navy/[0.06] shadow-soft sm:grid-cols-2 lg:grid-cols-4">
        {servicePreview.map((item) => (
          <div
            key={item.title}
            className="group bg-white p-6 transition-colors hover:bg-light"
          >
            <IconBadge name={item.icon} />
            <h3 className="mt-4 text-base font-bold leading-snug text-navy">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-deep/60">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
