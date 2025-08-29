import React, { useRef, useState } from "react";

export default function Ex3() {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div>
      <h2> Component Render Counter</h2>

      <label>
        Input:
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Nhập vào đây"
        />
      </label>

      <p>Component đã render: <b>{renderCount.current}</b> lần</p>
    </div>
  );
}