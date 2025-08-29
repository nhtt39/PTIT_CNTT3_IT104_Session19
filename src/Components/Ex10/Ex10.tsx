import React, { useMemo } from "react";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

const mockCart: CartItem[] = [
  { id: 1, name: "Laptop", price: 1500, quantity: 1 },
  { id: 2, name: "Chuột", price: 25, quantity: 2 },
  { id: 3, name: "Bàn phím", price: 45, quantity: 1 },
];

export default function ShoppingCart() {
  const [cartItems] = React.useState<CartItem[]>(mockCart);
  const total = useMemo(() => {
    console.log("Recalculating total..."); 
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]); 

  return (
    <div style={{ padding: "20px" }}>
      <h2> Giỏ hàng</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.name} - {item.price}$ × {item.quantity}
          </li>
        ))}
      </ul>
      <h3>Tổng cộng: {total}$</h3>
    </div>
  );
}