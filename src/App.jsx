import React from "react";
import "./App.css";
import Navigation from "./components/Navigation";
import { Outlet } from "react-router";

function reducer(shoppingCart, action) {
  switch (action.type) {
    case "add-item": {
      const newCart = [...shoppingCart, action.newItem];
      return newCart;
    }
    case "increase-amount": {
      return shoppingCart.map((item, index) =>
        index === action.index
          ? {
              ...item,
              quantity: Number(item.quantity) + Number(action.quantity),
            }
          : item
      );
    }
    case "set-amount": {
      return shoppingCart.map((item) =>
        item.name === action.name
          ? {
              ...item,
              quantity: Number(action.quantity),
            }
          : item
      );
    }
    case "remove-item": {
      return shoppingCart.filter((item) => item.name !== action.name);
    }
  }
}

function App() {
  const [shoppingCart, dispatch] = React.useReducer(reducer, []);

  const itemCountInBasket =
    shoppingCart.length > 0
      ? shoppingCart.reduce(
          (accumulator, currentValue) =>
            accumulator + Number(currentValue.quantity),
          0
        )
      : 0;

  const totalCost =
    shoppingCart.length > 0
      ? shoppingCart.reduce(
          (accumulator, currentValue) =>
            accumulator + Number(currentValue.quantity) * currentValue.price,
          0
        )
      : 0;

  function handleItemAddition(addedItem) {
    const itemIndex = shoppingCart.findIndex(
      (element) => element.name === addedItem.name
    );

    // itemIndex === -1 means that no item with matching name has been found in shopping cart, default behavior of findIndex function
    if (itemIndex === -1) {
      dispatch({ type: "add-item", newItem: addedItem });
      return;
    }
    dispatch({
      type: "increase-amount",
      index: itemIndex,
      quantity: addedItem.quantity,
    });
  }

  function removeItemFromCart(name) {
    dispatch({ type: "remove-item", name });
  }

  function changeQuantity(name, quantity) {
    dispatch({ type: "set-amount", name, quantity });
  }

  return (
    <>
      <Navigation itemCount={itemCountInBasket}></Navigation>
      <Outlet
        context={{
          handleItemAddition,
          shoppingCart,
          totalCost,
          removeItemFromCart,
          changeQuantity,
        }}
      />
    </>
  );
}

export default App;
