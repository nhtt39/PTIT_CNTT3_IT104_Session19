import React, { useRef } from "react";

export default function Ex7() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "system-ui, sans-serif" }}>
      <div
        style={{
          background: "#1677ff",
          color: "#fff",
          padding: "40px 20px",
          textAlign: "center",
        }}
      >
        <h1>🧭 Cuộn tới nội dung</h1>
        <button
          onClick={handleScroll}
          style={{
            marginTop: 20,
            padding: "10px 16px",
            background: "#fff",
            color: "#1677ff",
            border: "2px solid #1677ff",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Đi tới phần nội dung
        </button>
      </div>
      <div style={{ padding: "30px 20px", lineHeight: 1.6, background: "white" }}>
        <p style={{color:"black"}}>Đây là nội dung giả lập để tạo khoảng cách cho trang...</p>
        <p style={{color:"black"}}>
          Bạn có thể thêm nhiều đoạn như thế này để tăng chiều dài và tạo hiệu ứng
          cuộn mượt mà.
        </p>
        <p style={{color:"black"}}>
          Cuộn trang sẽ mượt mà hơn khi có nhiều nội dung, ví dụ đoạn văn bản giả lập
          hoặc box chứa hình ảnh.
        </p>
        <p style={{color:"black"}}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin sed lacus id
          quam iaculis consequat.
        </p>
        <p style={{color:"black"}}>
          Duis nec nulla sit amet libero dapibus ultricies sit amet nec sapien. Etiam
          volutpat urna sed lacus feugiat, sit amet vulputate nisl fermentum.
        </p>
        <p style={{color:"black"}}>Thêm nhiều đoạn văn bản giả để có thể cuộn xuống...</p>
        <p style={{color:"black"}}>Thêm nhiều đoạn văn bản giả để có thể cuộn xuống...</p>
        <p style={{color:"black"}}>Thêm nhiều đoạn văn bản giả để có thể cuộn xuống...</p>
      </div>
    </div>
  );
}