import {
  Target,
  Workflow,
  MonitorCog,
  BarChart3,
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
  Gauge,
  Handshake,
  Compass,
  Briefcase,
  Users,
  BadgeCheck,
} from "lucide-react";

// Bảng icon dùng chung cho dịch vụ / giá trị cốt lõi.
// Dùng line style đồng bộ; màu set bằng className phía ngoài.
export const iconMap = {
  strategy: Target,
  process: Workflow,
  tech: MonitorCog,
  data: BarChart3,
  project: ClipboardCheck,
  training: GraduationCap,
  security: ShieldCheck,
  measure: Gauge,
  partner: Handshake,
  experience: Briefcase,
  team: Users,
  commit: BadgeCheck,
  compass: Compass,
};

/** Icon tròn nền nhạt, viền vàng — dùng cho preview & core values. */
export function IconBadge({ name, className = "" }) {
  const Icon = iconMap[name] ?? Target;
  return (
    <span
      className={`inline-flex h-12 w-12 items-center justify-center rounded-full bg-light ring-1 ring-gold/40 ${className}`}
    >
      <Icon className="h-6 w-6 text-navy" strokeWidth={1.8} />
    </span>
  );
}
