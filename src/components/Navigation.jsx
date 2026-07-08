import React from "react";
import { Link } from "react-router";

function Navigation({ itemCount }) {
  return (
    <div>
      <Link to="/">Homepage</Link> <Link to="/shop">Shop</Link>{" "}
      <Link to="/cart">Cart</Link> <p>Items in basket: {itemCount}</p>
    </div>
  );
}

export default Navigation;
