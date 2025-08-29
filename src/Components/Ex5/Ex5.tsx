import React, { useState } from "react";

const QUOTES = [
  "Học, học nữa, học mãi.",
  "Có em là có tất cả.",
  "Tương tư khiến ta ngủ ngon hơn.",
  "Kiên trì sẽ dẫn đến thành công.",
  "Nhớ người yêu cũ."
];

export default function Ex5() {
  const [quote, setQuote] = useState<string>(QUOTES[0]);

  const handleNewQuote = () => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[randomIndex]);
  };

  return (
    <div>
      <h3>🧠 Câu nói truyền cảm hứng hôm nay:</h3>
      <blockquote>
        "{quote}"
      </blockquote>

      <button onClick={handleNewQuote}>
        Lấy câu nói mới
      </button>
    </div>
  );
}