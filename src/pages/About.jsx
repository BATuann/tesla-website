import AboutSection from "../components/AboutSection";
import CTASection from "../components/CTASection";

export default function About() {
  return (
    <>
      <section className="bg-light py-12 sm:py-16">
        <div className="container-x text-center">
          <span className="eyebrow">Về chúng tôi</span>
          <h1 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
            Đối tác công nghệ đồng hành cùng doanh nghiệp Việt
          </h1>
        </div>
      </section>
      <AboutSection />
      <CTASection />
    </>
  );
}
