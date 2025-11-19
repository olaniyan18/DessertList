/** @format */
import waffle1 from "../assets/images/image-waffle-desktop.jpg";
import creme1 from "../assets/images/image-creme-brulee-desktop.jpg";
import macaron1 from "../assets/images/image-macaron-desktop.jpg";
import tiramisu1 from "../assets/images/image-tiramisu-desktop.jpg";
import baklava1 from "../assets/images/image-baklava-desktop.jpg";
import pie1 from "../assets/images/image-meringue-desktop.jpg";
import cake1 from "../assets/images/image-cake-desktop.jpg";
import brownie1 from "../assets/images/image-brownie-desktop.jpg";
import panna1 from "../assets/images/image-panna-cotta-desktop.jpg";

//tablet
import waffle2 from "../assets/images/image-waffle-tablet.jpg";
import creme2 from "../assets/images/image-creme-brulee-tablet.jpg";
import macaron2 from "../assets/images/image-macaron-tablet.jpg";
import tiramisu2 from "../assets/images/image-tiramisu-tablet.jpg";
import baklava2 from "../assets/images/image-baklava-tablet.jpg";
import pie2 from "../assets/images/image-meringue-tablet.jpg";
import cake2 from "../assets/images/image-cake-tablet.jpg";
import brownie2 from "../assets/images/image-brownie-tablet.jpg";
import panna2 from "../assets/images/image-panna-cotta-tablet.jpg";

//mobile
import waffle3 from "../assets/images/image-waffle-mobile.jpg";
import creme3 from "../assets/images/image-creme-brulee-mobile.jpg";
import macaron3 from "../assets/images/image-macaron-mobile.jpg";
import tiramisu3 from "../assets/images/image-tiramisu-mobile.jpg";
import baklava3 from "../assets/images/image-baklava-mobile.jpg";
import pie3 from "../assets/images/image-meringue-mobile.jpg";
import cake3 from "../assets/images/image-cake-mobile.jpg";
import brownie3 from "../assets/images/image-brownie-mobile.jpg";
import panna3 from "../assets/images/image-panna-cotta-mobile.jpg";

//thumbnail
import waffle4 from "../assets/images/image-waffle-thumbnail.jpg";
import creme4 from "../assets/images/image-creme-brulee-thumbnail.jpg";
import macaron4 from "../assets/images/image-macaron-thumbnail.jpg";
import tiramisu4 from "../assets/images/image-tiramisu-thumbnail.jpg";
import baklava4 from "../assets/images/image-baklava-thumbnail.jpg";
import pie4 from "../assets/images/image-meringue-thumbnail.jpg";
import cake4 from "../assets/images/image-cake-thumbnail.jpg";
import brownie4 from "../assets/images/image-brownie-thumbnail.jpg";
import panna4 from "../assets/images/image-panna-cotta-thumbnail.jpg";

import styles from "./style.module.css";
import cart1 from "../assets/images/icon-add-to-cart.svg";

export default function Desserts({
  cart,
  handleAddToCart,
  handleAdd,
  handleMinus,
}) {
  const list = [
    {
      img: waffle1,
      imgTablet: waffle2,
      imgMobile: waffle3,
      thumb: waffle4,
      treat_type: "Waffle",
      name: " Waffle with Berries",
      amount: "6.50",
    },

    {
      img: creme1,
      imgTablet: creme2,
      imgMobile: creme3,
      thumb: creme4,
      treat_type: "  Crème Brûlée",
      name: "Vanilla Bean Crème Brûlée",
      amount: "7.00",
    },

    {
      img: macaron1,
      imgTablet: macaron2,
      imgMobile: macaron3,
      thumb: macaron4,
      treat_type: "Macaron",
      name: "Macaron Mix of Five",
      amount: "8.00",
    },

    {
      img: tiramisu1,
      imgTablet: tiramisu2,
      imgMobile: tiramisu3,
      thumb: tiramisu4,
      treat_type: "Tiramisu",
      name: "Classic Tiramisu",
      amount: "5.50",
    },
    {
      img: baklava1,
      imgTablet: baklava2,
      imgMobile: baklava3,
      thumb: baklava4,
      treat_type: "Baklava",
      name: " Pistachio Baklava",
      amount: "4.00",
    },
    {
      img: pie1,
      imgTablet: pie2,
      imgMobile: pie3,
      thumb: pie4,
      treat_type: "Pie",
      name: "Lemon Meringue Pie",
      amount: "5.00",
    },
    {
      img: cake1,
      imgTablet: cake2,
      imgMobile: cake3,
      thumb: cake4,
      treat_type: "Red Velvet Cake",
      name: "Cake",
      amount: "4.50",
    },
    {
      img: brownie1,
      imgTablet: brownie2,
      imgMobile: brownie3,
      thumb: brownie4,
      treat_type: "Brownie",
      name: "Salted Caramel Brownie",
      amount: "4.50",
    },
    {
      img: panna1,
      imgTablet: panna2,
      imgMobile: panna3,
      thumb: panna4,
      treat_type: "Panna Cotta",
      name: "Vanilla Panna Cotta",
      amount: "6.50",
    },
  ];

  return (
    <div className={styles.dessert}>
      {list.map((data, index) => (
        <div key={index}>
          <picture>
            <source
              media='(max-width: 1110px) and (min-width: 768px)'
              srcSet={data.imgTablet}
            />
            <source media='(max-width: 768px)' srcSet={data.imgMobile} />
            <img
              className={cart.includes(index) ? styles.include : styles.image}
              src={data.img}
              alt=''
            />
          </picture>

          <div>
            {cart.find((item) => item.index === index) ? (
              <div className={styles.add}>
                <div onClick={() => handleMinus(index)}>
                  {" "}
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='10'
                    height='2'
                    fill='currentColor'
                    viewBox='0 0 10 2'
                  >
                    <path fill='currentColor' d='M0 .375h10v1.25H0V.375Z' />
                  </svg>{" "}
                </div>
                <span>{cart.find((item) => item.index === index).count}</span>
                <div
                  onClick={() => {
                    handleAdd(index);
                  }}
                >
                  {" "}
                  <svg
                    xmlns='http://www.w3.org/2000/svg'
                    width='10'
                    height='10'
                    fill='currentColor'
                    viewBox='0 0 10 10'
                  >
                    <path
                      fill='currentColor'
                      d='M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z'
                    />
                  </svg>{" "}
                </div>
              </div>
            ) : (
              <div
                onClick={() => handleAddToCart(data, index)}
                className={styles.cart}
              >
                {" "}
                <img src={cart1} alt='' />
                <span>Add to Cart</span>
              </div>
            )}
          </div>
          <div className={styles.span}>
            <span className={styles.treat}>{data.treat_type}</span>
            <span className={styles.name}>{data.name}</span>
            <span className={styles.amount}>${data.amount}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
