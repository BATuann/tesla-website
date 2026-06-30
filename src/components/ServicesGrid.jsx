import { useState } from "react";
import ServiceCard from "./ServiceCard";
import ServiceModal from "./ServiceModal";
import { services } from "../data/services";

export default function ServicesGrid() {
  const [active, setActive] = useState(null);

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} onOpen={setActive} />
        ))}
      </div>
      {active && <ServiceModal service={active} onClose={() => setActive(null)} />}
    </>
  );
}
