/** @format */

import React from "react";
import styles from "./style.module.css";
import order from "../assets/images/icon-order-confirmed.svg";

export default function Confirm({ cart, totalAmount, onClose, Close }) {
  return (
    <div className={styles.dropdown}>
      <div className={styles.overlay} onClick={onClose}></div>
      <div className={styles.overlayConfirm}>
        <div className={styles.confirmh3}>
          <img src={order} alt='' />
          <h3>Order Confirmed</h3>
          <span>We hope you enjoy your food!</span>
        </div>
        <div className={styles.confirmcontainer}>
          {cart.map((item) => (
            <div className={styles.confirmamount}>
              <div className={styles.confirmimg}>
                <img src={item.thumb} alt='' />
                <div className={styles.confirmname}>
                  <span className={styles.name1}>{item.name}</span>
                  <div>
                    <span className={styles.amount}>{item.count}x</span>
                    <span className={styles.first}>@ ${item.amount}</span>
                  </div>
                </div>
              </div>
              <span className={styles.second}>
                ${(item.amount * item.count).toFixed(2)}
              </span>
            </div>
          ))}

          <div className={styles.order}>
            <span>Order Total</span>
            <span className={styles.total}>${totalAmount.toFixed(2)}</span>
          </div>
        </div>
        <button
          onClick={() => {
            onClose();
            Close();
          }}
          type='button'
        >
          Start New Order
        </button>
      </div>
    </div>
  );
}
