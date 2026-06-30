import ServicesGrid from "../components/ServicesGrid";
import CTASection from "../components/CTASection";

export default function Services() {
  return (
    <>
      <section className="bg-light py-14 sm:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Dịch vụ tư vấn</span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              Đồng hành trên hành trình chuyển đổi số
            </h1>
            <p className="mt-5 text-base leading-relaxed text-navy-deep/65">
              Chúng tôi cung cấp các nhóm dịch vụ tư vấn từ chiến lược, quy trình, công nghệ, dữ
              liệu đến quản lý dự án, đào tạo và đo lường hiệu quả.
            </p>
          </div>

          <div className="mt-12">
            <ServicesGrid />
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
