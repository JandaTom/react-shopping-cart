import React from "react";
import { useOutletContext } from "react-router";

function Item({ name, price }) {
  const [quantity, setQuantity] = React.useState(0);
  const { handleItemAddition } = useOutletContext();

  return (
    <div>
      <p>{name}</p>
      <p>Price: {price}Czk</p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          handleItemAddition({ name, price, quantity });
          setQuantity(0);
        }}
      >
        <label htmlFor={name}>Quantity:</label>
        <input
          type="number"
          id={name}
          min={0}
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />
        <button>Přidat do košíku</button>
      </form>
    </div>
  );
}

export default Item;
