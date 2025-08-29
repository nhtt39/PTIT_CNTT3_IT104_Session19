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
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
    if (!e.trim()) next.email = "Trường này là bắt buộc";
    else if (!emailOk) next.email = "Email không hợp lệ";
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
      alert(`Gửi thành công!\nName: ${name}\nEmail: ${email}`);

    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 3px",
    borderRadius: 8,
    border: "1px solid #333",
    background: "#2b2b2b",
    color: "#fff",
    outline: "none",
  };
  const errorStyle: React.CSSProperties = {
    color: "#ff9a00",
    marginTop: 6,
    fontSize: 14,
  };

  return (
    <div
      style={{
        maxWidth: 420,
        margin: "24px auto",
        padding:26,
        borderRadius: 16,
        background: "#3b3c3eff",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h2 style={{ marginTop: 0 }}>📝 Đăng ký thông tin</h2>

      <form onSubmit={handleSubmit} noValidate>
        {/* Họ tên */}
        <div style={{ marginBottom: 18 }}>
          <label htmlFor="name" style={{ display: "block", marginBottom: 8 }}>
            Họ tên
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            onBlur={() => handleBlur("name")}
            placeholder="Nhập họ tên..."
            style={inputStyle}
          />
          {touched.name && errors.name && (
            <div style={errorStyle}>⚠ {errors.name}</div>
          )}
        </div>

        {/* Email */}
        <div style={{ marginBottom: 18 }}>
          <label htmlFor="email" style={{ display: "block", marginBottom: 8 }}>
            Email
          </label>
          <input
            id="email"
            value={email}
            onChange={(e) => handleEmailChange(e.target.value)}
            onBlur={() => handleBlur("email")}
            placeholder="example@gmail.com"
            style={inputStyle}
            inputMode="email"
          />
          {touched.email && errors.email && (
            <div style={errorStyle}>⚠ {errors.email}</div>
          )}
        </div>

        <button type="submit">
          Gửi
        </button>
      </form>
    </div>
  );
}