import React from "react";
import { useOutletContext } from "react-router";
import ItemInCart from "./ItemInCart";

function Cart() {
  const { shoppingCart, totalCost } = useOutletContext();

  return (
    <div>
      <h1>I am Cart</h1>
      {shoppingCart.map((item) => (
        <ItemInCart key={item.name} item={item}></ItemInCart>
      ))}

      {totalCost > 0 && (
        <p>
          <b>Your total is: {totalCost} Czk</b>
        </p>
      )}
    </div>
  );
}

export default Cart;
