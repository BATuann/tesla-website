import Button from "./Button";

export default function CTASection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-card bg-navy px-7 py-10 shadow-card sm:px-12 sm:py-12">
          {/* họa tiết nền */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-gold/15 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 right-24 h-56 w-56 rounded-full bg-white/5 blur-2xl" />

          <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
                Sẵn sàng bắt đầu hành trình chuyển đổi số?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                Đội ngũ chuyên gia của chúng tôi luôn sẵn sàng lắng nghe và tư vấn giải pháp
                phù hợp cho doanh nghiệp của bạn.
              </p>
            </div>
            <Button to="/lien-he" size="lg" withArrow className="shrink-0">
              Liên hệ tư vấn ngay
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
