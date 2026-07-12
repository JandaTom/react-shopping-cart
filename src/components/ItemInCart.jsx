import React from "react";
import { useOutletContext } from "react-router";

function ItemInCart({ item }) {
  const { removeItemFromCart, changeQuantity } = useOutletContext();

  return (
    <div>
      <p>Item: {item.name}</p>
      <p>Amount: {item.quantity} </p>
      <p>Item total cost: {Number(item.price) * Number(item.quantity)} Czk</p>
      <button onClick={() => removeItemFromCart(item.name)}>Remove item</button>
    </div>
  );
}

export default ItemInCart;
