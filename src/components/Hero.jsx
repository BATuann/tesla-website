import Button from "./Button";
import { images } from "../data/companyInfo";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-light">
      {/* khối trang trí nền nhạt */}
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-navy/5 blur-3xl" />

      <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        {/* Text */}
        <div className="animate-fadeUp">
          <span className="eyebrow">Đồng hành cùng doanh nghiệp</span>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
            <span className="block text-navy">CHUYỂN ĐỔI SỐ</span>
            <span className="block text-gold-dark">BỨT PHÁ TƯƠNG LAI</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-navy-deep/70 sm:text-lg">
            TESLA cung cấp dịch vụ tư vấn toàn diện, giúp doanh nghiệp ứng dụng công nghệ,
            tối ưu vận hành và kiến tạo giá trị bền vững trong kỷ nguyên số.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/dich-vu" size="lg" withArrow>
              Khám phá dịch vụ
            </Button>
            <Button to="/lien-he" size="lg" variant="outline">
              Liên hệ tư vấn
            </Button>
          </div>
        </div>

        {/* Ảnh + overlay cong */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-[28px] shadow-card">
            <img
              src={images.hero}
              alt="Dashboard dữ liệu doanh nghiệp"
              className="h-[300px] w-full object-cover sm:h-[420px]"
              loading="eager"
            />
            {/* overlay cong vàng */}
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M0 100 L0 62 Q40 92 100 60 L100 100 Z" fill="#FFC400" opacity="0.92" />
              <path d="M0 0 L0 22 Q34 4 72 0 Z" fill="#08266F" opacity="0.9" />
            </svg>
          </div>
          {/* card nổi nhỏ */}
          <div className="absolute -bottom-5 left-5 rounded-2xl bg-white px-5 py-3 shadow-card sm:left-8">
            <p className="text-xs font-medium text-navy-deep/55">Đối tác chuyển đổi số</p>
            <p className="text-sm font-bold text-navy">Đồng hành — Thực tiễn — Hiệu quả</p>
          </div>
        </div>
      </div>
    </section>
  );
}
