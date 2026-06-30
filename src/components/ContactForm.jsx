import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Button from "./Button";

const fields = [
  { name: "name", label: "Họ và tên", type: "text", required: true },
  { name: "phone", label: "Số điện thoại", type: "tel", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "company", label: "Doanh nghiệp", type: "text", required: false },
];

const empty = { name: "", phone: "", email: "", company: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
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

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // TODO: kết nối API / email service thật tại đây.
    setSent(true);
    setForm(empty);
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
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name}>
            <label htmlFor={f.name} className="mb-1.5 block text-sm font-medium text-navy-deep/80">
              {f.label} {f.required && <span className="text-gold-dark">*</span>}
            </label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              value={form[f.name]}
              onChange={update}
              placeholder={f.label}
              className={inputClass(f.name)}
            />
            {errors[f.name] && <p className="mt-1 text-xs text-red-500">{errors[f.name]}</p>}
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

      <Button type="submit" size="lg" withArrow className="mt-2">
        Gửi yêu cầu tư vấn
      </Button>
    </form>
  );
}
