import React, { useState } from "react";

const quotes = [
  "Học, học nữa, học mãi.",
  "Thất bại là mẹ thành công",
  "Không gì là không thể.",
  "Kiến tha lâu đầy tổ.",
  "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
];

export default function Ex5() {
  const [quote, setQuote] = useState<string>(quotes[0]);

  const handleNewQuote = () => {
    const randomIndex =Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div>
      <h3> câu nói truyền cảm hứng hôm nay:</h3>
      <blockquote> "{quote}" </blockquote>
      <button onClick={handleNewQuote}> lấy câu nói mới </button>
    </div>
  );
}