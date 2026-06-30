import { IconBadge } from "./icons";
import Button from "./Button";
import { coreValues } from "../data/services";
import { images } from "../data/companyInfo";

export default function AboutSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        {/* Ảnh */}
        <div className="relative">
          <div className="overflow-hidden rounded-[28px] shadow-card">
            <img
              src={images.about}
              alt="Văn phòng làm việc TESLA"
              className="h-[320px] w-full object-cover sm:h-[440px]"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-4 right-4 rounded-2xl bg-navy px-5 py-3 text-white shadow-card sm:right-6">
            <p className="text-2xl font-extrabold leading-none text-gold">2017</p>
            <p className="mt-1 text-xs text-white/70">Năm thành lập</p>
          </div>
        </div>

        {/* Nội dung */}
        <div>
          <span className="eyebrow">Về chúng tôi</span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
            TESLA – Đối tác tin cậy trên hành trình chuyển đổi số
          </h2>
          <p className="mt-5 text-base leading-relaxed text-navy-deep/70">
            TESLA Việt Nam là đơn vị tư vấn công nghệ và chuyển đổi số, đồng hành cùng doanh
            nghiệp trong việc ứng dụng công nghệ, tối ưu quy trình vận hành và nâng cao năng lực
            quản trị. Chúng tôi tập trung vào những giải pháp thực tiễn, phù hợp với mục tiêu kinh
            doanh và khả năng triển khai của từng tổ chức.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {coreValues.map((v) => (
              <div key={v.title} className="flex gap-4">
                <IconBadge name={v.icon} className="shrink-0" />
                <div>
                  <h3 className="text-[15px] font-bold text-navy">{v.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-navy-deep/60">{v.text}</p>
                </div>
              </div>
            ))}
          </div>

          <Button to="/dich-vu" className="mt-9" withArrow>
            Tìm hiểu dịch vụ của chúng tôi
          </Button>
        </div>
      </div>
    </section>
  );
}
