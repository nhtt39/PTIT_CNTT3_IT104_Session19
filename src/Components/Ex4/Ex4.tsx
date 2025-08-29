import React, { useState } from "react";

type Errors = {
  name?: string;
  email?: string;
};

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState<{ name: boolean; email: boolean }>({
    name: false,
    email: false,
  });
  const [errors, setErrors] = useState<Errors>({});

  const validate = (n: string, e: string): Errors => {
    const next: Errors = {};
    if (!n.trim()) next.name = "Trường này là bắt buộc";
    const email1 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
    if (!e.trim()) next.email = "Trường này là bắt buộc";
    else if (!email1) next.email = "Email không hợp lệ";
    return next;
  };

  const handleNameChange = (v: string) => {
    setName(v);
    setErrors(validate(v, email));
  };
  const handleEmailChange = (v: string) => {
    setEmail(v);
    setErrors(validate(name, v));
  };

  const handleBlur = (field: "name" | "email") =>
    setTouched((t) => ({ ...t, [field]: true }));

  const handleSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    const next = validate(name, email);
    setErrors(next);
    setTouched({ name: true, email: true });
    if (Object.keys(next).length === 0) {
      alert(`gửi thành công!\nName: ${name}\nEmail: ${email}`);

    }
  };


  return (
    <div>
      <h2> Đăng ký thông tin</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="name">
            Họ tên
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            onBlur={() => handleBlur("name")}
            placeholder="Nhập họ tên"
          />
          {touched.name && errors.name && (
            <div> {errors.name}</div>
          )}
        </div>

        <div>
          <label htmlFor="email">
            Email
          </label>
          <input
            id="email"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            onBlur={() => handleBlur("email")}
            placeholder="example@gmail.com"
            inputMode="email"
          />
          {touched.email && errors.email && (
            <div> {errors.email}</div>
          )}
        </div>

        <button type="submit">
          gửi
        </button>
      </form>
    </div>
  );
}