import React from "react";
import Navigation from "./Navigation";
import Item from "./Item";

function Shop() {
  const tempItems = [
    {
      name: "jablko",
      price: 12.9,
    },
    {
      name: "mandarinka",
      price: 17.5,
    },
    {
      name: "broskev",
      price: 22.0,
    },
    {
      name: "meloun",
      price: 17.2,
    },
  ];

  return (
    <div>
      <h1>I am shop</h1>
      <div>
        {tempItems.map((item) => (
          <Item name={item.name} price={item.price} key={item.name}></Item>
        ))}
      </div>
    </div>
  );
}

export default Shop;
