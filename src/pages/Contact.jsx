import ContactForm from "../components/ContactForm";
import ContactInfo from "../components/ContactInfo";

export default function Contact() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Trái: form */}
        <div>
          <span className="eyebrow">Liên hệ tư vấn</span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
            Đội ngũ TESLA sẵn sàng lắng nghe và hỗ trợ bạn
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-deep/65">
            Vui lòng để lại thông tin, chúng tôi sẽ liên hệ lại trong thời gian sớm nhất.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>

        {/* Phải: thông tin */}
        <ContactInfo />
      </div>
    </section>
  );
}
