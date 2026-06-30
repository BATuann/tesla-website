import { companyInfo } from "../data/companyInfo";

/**
 * Logo TESLA riêng — KHÔNG liên quan tới Tesla Inc.
 * Icon là hai nét chéo song song (navy + vàng) gợi hình mũi tên bứt phá.
 */
export default function Logo({ withTagline = true, light = false, className = "" }) {
  const wordColor = light ? "text-white" : "text-navy";
  const taglineColor = light ? "text-white/70" : "text-navy-deep/55";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 46 44"
        className="h-8 w-8 shrink-0"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M2 42 L20 2 L29 2 L11 42 Z" fill="#FFC400" />
        <path d="M14 42 L32 2 L44 2 L26 42 Z" fill={light ? "#FFFFFF" : "#08266F"} />
      </svg>
      <div className="leading-none">
        <span className={`block text-xl font-extrabold tracking-[0.14em] ${wordColor}`}>
          {companyInfo.brand}
        </span>
        {withTagline && (
          <span className={`mt-1 block text-[10px] font-medium tracking-wide ${taglineColor}`}>
            {companyInfo.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
