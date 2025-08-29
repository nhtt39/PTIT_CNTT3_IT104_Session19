import React, { useRef, useState } from "react";

export default function Ex3() {
  const [value, setValue] = useState("");
  const renderCount = useRef(0);
  const handleChange=(e:any)=>{
    renderCount.current += 1;
    setValue(e.target.value)
  }
  return (
    <div>
      <h2> Component Render Counter</h2>

      <label>
        Input:
        <input
          value={value}
          onChange={handleChange}
          placeholder="Nhập vào đây"
        />
      </label>

      <p>components đã render: {renderCount.current} lần</p>
    </div>
  );
}