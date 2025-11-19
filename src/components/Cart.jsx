/** @format */

import React, { useState } from "react";
import styles from "./style.module.css";
import empty from "../assets/images/illustration-empty-cart.svg";
import remove from "../assets/images/icon-remove-item.svg";
import carbon from "../assets/images/icon-carbon-neutral.svg";
import Confirm from "./Confirm";
export default function Cart({ cart, setCart, Close }) {
  const totalCount = cart.reduce((acc, item) => acc + item.count, 0);
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.amount * item.count,
    0
  );

  const [success, setSuccess] = useState(false);
  function Delete(index) {
    setCart((prev) => prev.filter((item) => item.index !== index));
  }

  function handleConfirm() {
    setSuccess(true);
  }

  console.log(cart);
  return (
    <div className={styles.item}>
      <h3>Your Cart ({totalCount})</h3>

      {totalCount > 0 ? (
        <div>
          <div className={styles.container1}>
            {cart.map((data) => (
              <div className={styles.each} key={data.index}>
                <div className={styles.label}>
                  <label htmlFor=''>{data.name}</label>
                  <div>
                    <span className={styles.amount}>{data.count}x</span>

                    <span className={styles.first}>@ ${data.amount}</span>
                    <span className={styles.second}>
                      ${(data.amount * data.count).toFixed(2)}
                    </span>
                  </div>
                </div>
                <div onClick={() => Delete(data.index)} className={styles.img}>
                  {" "}
                  <img src={remove} alt='' />
                </div>
              </div>
            ))}
          </div>
          <div className={styles.order}>
            <span>Order Total</span>
            <span className={styles.total}>${totalAmount.toFixed(2)}</span>
          </div>

          <div className={styles.carbon}>
            {" "}
            <img src={carbon} alt='' />
            <span>
              This is a <b>carbon-neutral</b> delivery
            </span>
          </div>

          <button onClick={handleConfirm} type='button'>
            Confirm Order
          </button>
          {success && (
            <Confirm
              cart={cart}
              totalAmount={totalAmount}
              onClose={() => {
                setSuccess(false);
              }}
              Close={Close}
            />
          )}
        </div>
      ) : (
        <>
          <img src={empty} alt='' />
          <span>Your added items will appear here</span>
        </>
      )}
    </div>
  );
}
