import { useState } from "react";
import { AlertCircle, CheckCircle2, LoaderCircle } from "lucide-react";
import Button from "./Button";
import { companyInfo } from "../data/companyInfo";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/maqgzgne";

const fields = [
  {
    name: "name",
    label: "Họ và tên",
    type: "text",
    required: true,
    autoComplete: "name",
  },
  {
    name: "phone",
    label: "Số điện thoại",
    type: "tel",
    required: true,
    autoComplete: "tel",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    autoComplete: "email",
  },
  {
    name: "company",
    label: "Doanh nghiệp",
    type: "text",
    required: false,
    autoComplete: "organization",
  },
];

const empty = { name: "", phone: "", email: "", company: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setSubmitError("");
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Vui lòng nhập họ và tên.";
    if (!form.phone.trim()) next.phone = "Vui lòng nhập số điện thoại.";
    if (!form.email.trim()) next.email = "Vui lòng nhập email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Email chưa hợp lệ.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (isSubmitting || !validate()) return;

    const formData = new FormData(e.currentTarget);
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) throw new Error("Formspree request failed");

      setSent(true);
      setForm(empty);
    } catch {
      setSubmitError(
        `Không thể gửi yêu cầu lúc này. Vui lòng thử lại hoặc liên hệ qua email ${companyInfo.email}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-card bg-light p-10 text-center">
        <CheckCircle2 className="h-14 w-14 text-gold-dark" strokeWidth={1.6} />
        <h3 className="mt-4 text-xl font-bold text-navy">Đã gửi yêu cầu thành công</h3>
        <p className="mt-2 max-w-sm text-sm text-navy-deep/65">
          Cảm ơn bạn đã liên hệ. Đội ngũ TESLA sẽ phản hồi trong thời gian sớm nhất.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
          Gửi yêu cầu khác
        </Button>
      </div>
    );
  }

  const inputClass = (name) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-deep placeholder:text-navy-deep/40 transition-colors focus:border-navy focus:outline-none ${
      errors[name] ? "border-red-400" : "border-navy/15"
    }`;

  return (
    <form
      action={FORMSPREE_ENDPOINT}
      method="POST"
      onSubmit={submit}
      noValidate
      className="space-y-4"
    >
      <input type="hidden" name="_subject" value="Yêu cầu tư vấn mới từ website TESLA Việt Nam" />
      <input type="hidden" name="form_type" value="Liên hệ / Trao đổi dự án" />

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="mb-1.5 block text-sm font-medium text-navy-deep/80"
            >
              {field.label} {field.required && <span className="text-gold-dark">*</span>}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              required={field.required}
              autoComplete={field.autoComplete}
              value={form[field.name]}
              onChange={update}
              placeholder={field.label}
              aria-invalid={Boolean(errors[field.name])}
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
              className={inputClass(field.name)}
            />
            {errors[field.name] && (
              <p id={`${field.name}-error`} className="mt-1 text-xs text-red-500">
                {errors[field.name]}
              </p>
            )}
          </div>
        ))}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy-deep/80">
          Nội dung cần tư vấn
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={update}
          placeholder="Mô tả ngắn gọn nhu cầu của bạn..."
          className={inputClass("message")}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        withArrow={!isSubmitting}
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="mt-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
            Đang gửi...
          </>
        ) : (
          "Gửi yêu cầu tư vấn"
        )}
      </Button>
    </form>
  );
}
