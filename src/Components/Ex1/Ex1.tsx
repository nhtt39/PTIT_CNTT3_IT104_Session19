import React, { useMemo } from "react";

const cartItems = [
  { id: 1, name: "sản phẩm A", price: 100000, quantity: 2 },
  { id: 2, name: "sản phẩm B", price: 200000, quantity: 1 },
];

export default function Ex01 () {
  const total = useMemo(() => {
    console.log("Recalculating total");
    return cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,0
    );
  }, [cartItems]);

  return (
    <div>
      <h2>danh sách sản phẩm trong giỏ hàng</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.name} - Giá: {item.price.toLocaleString()} - SL: {item.quantity}
          </li>
        ))}
      </ul>
      <h3>giá trị đơn hàng là: {total.toLocaleString()}</h3>
    </div>
  );
}
