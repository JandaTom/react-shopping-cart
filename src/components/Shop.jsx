import React from "react";
import Navigation from "./Navigation";
import Item from "./Item";

function Shop() {
  const areDataFetched = React.useRef(null);
  const [products, setProducts] = React.useState([]);

  React.useEffect(() => {
    if (areDataFetched.current === "fetched") {
      return;
    }
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts([...data]));

    areDataFetched.current = "fetched";
  }, []);

  return (
    <div>
      <h1>I am shop</h1>
      <div>
        {products.map((item) => (
          <Item name={item.title} price={item.price} key={item.title}></Item>
        ))}
      </div>
    </div>
  );
}

export default Shop;
