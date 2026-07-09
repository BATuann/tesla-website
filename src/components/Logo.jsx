import { companyInfo } from "../data/companyInfo";

/**
 * Logo TESLA riêng — KHÔNG liên quan tới Tesla Inc.
 * Icon là hai nét chéo song song (navy + vàng) gợi hình mũi tên bứt phá.
 */
export default function Logo({
  withTagline = true,
  headerVariant = false,
  className = "",
}) {
  const balancedVariant = headerVariant;
  const iconSrc = headerVariant ? "/logo-header.png" : "/favicon.png";
  const brandGap = balancedVariant ? "gap-2 sm:gap-2.5" : "gap-2.5";
  const iconSize = balancedVariant ? "h-9 w-9" : "h-8 w-8";
  const titleStyle = balancedVariant
    ? "text-[19px] tracking-[0.11em]"
    : "text-xl tracking-[0.14em]";
  const textLayout = balancedVariant ? "flex flex-col justify-center leading-none" : "leading-none";
  const subtitleStyle = balancedVariant
    ? "mt-0.5 text-[11px] leading-[1.2] tracking-[0.025em]"
    : "mt-1 text-[10px] tracking-wide";

  return (
    <div className={`flex items-center ${brandGap} ${className}`}>
      <img src={iconSrc} alt="" className={`${iconSize} shrink-0 object-contain`} />
      <div className={textLayout}>
        <span className={`block font-extrabold text-navy ${titleStyle}`}>
          {companyInfo.brand}
        </span>
        {withTagline && (
          <span className={`block font-medium text-navy-deep/55 ${subtitleStyle}`}>
            {companyInfo.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
