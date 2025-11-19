/** @format */

import React, { useState } from "react";
import Cart from "./Cart";
import Desserts from "./Desserts";
import styles from "./style.module.css";

export default function List() {
  const [cart, setCart] = useState([]);

  function handleAddToCart(product, index) {
    setCart((prev) => {
      const existing = prev.find((item) => item.index === index);
      if (existing) {
        // already in cart, increase count
        return prev.map((item) =>
          item.index === index ? { ...item, count: item.count + 1 } : item
        );
      } else {
        // add new item
        return [
          ...prev,
          {
            index,
            name: product.name,
            amount: product.amount,
            count: 1,
            thumb: product.thumb,
          },
        ];
      }
    });
  }

  function handleAdd(index) {
    setCart((prev) =>
      prev.map((item) =>
        item.index === index ? { ...item, count: item.count + 1 } : item
      )
    );
  }

  function handleMinus(index) {
    setCart(
      (prev) =>
        prev
          .map((item) =>
            item.index === index ? { ...item, count: item.count - 1 } : item
          )
          .filter((item) => item.count > 0) // remove if count is 0
    );
  }

  function Close() {
    setCart([]);
  }

  return (
    <div className={styles.container}>
      <div className={styles.list}>
        <h3>Desserts</h3>
        <Desserts
          cart={cart}
          handleAddToCart={handleAddToCart}
          handleAdd={handleAdd}
          handleMinus={handleMinus}
        />
      </div>

      <Cart cart={cart} setCart={setCart} Close={Close} />
    </div>
  );
}
