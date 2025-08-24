import styles from './cart.module.css';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink, Navigate } from 'react-router-dom';

import { authSelector, deserializeUser } from '../../redux/reducers/authReducer';
import {
  cartSelector,
  increaseItemQuantity,
  decreaseItemQuantity,
  removeItemFromCart,
} from '../../redux/reducers/cartReducer';
import { orderSelector, purchase } from '../../redux/reducers/orderReducer';

const Cart = () => {
  const dispatch = useDispatch();

  const { currentUser } = useSelector(authSelector);
  const user = deserializeUser(currentUser);

  const { carts } = useSelector(cartSelector);
  const { orders } = useSelector(orderSelector);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const calculateTotal = () =>
    carts.reduce((sum, item) => sum + item.price * item.count, 0).toFixed(2);

  const handlePurchase = () => {
    dispatch(purchase({ carts, orders }));
  };

  const handleUpdateQuantity = (id, type) => {
    const action =
      type === 'increase' ? increaseItemQuantity : decreaseItemQuantity;
    dispatch(action({ id, user: currentUser }));
  };

  const handleRemoveItem = (id) => {
    dispatch(removeItemFromCart({ id, user: currentUser }));
  };

  return (
    <div className={styles.container}>
      <h1>Your Shopping Cart</h1>

      <aside className={styles.cartTotalPrice}>
        <p>Total Price: &#x20B9; {calculateTotal()}/-</p>
        <NavLink to="/orders" onClick={handlePurchase} className={styles.button}>
          Purchase
        </NavLink>
      </aside>

      <div className={styles.productContainerGrid}>
        {carts.map(({ id, image, title, price, count }) => (
          <div className={styles.productContainer} key={id}>
            <div className={styles.productImageContainer}>
              <img src={image} alt={title} />
            </div>

            <div className={styles.productDetailContainer}>
              <p className={styles.name}>{title}</p>
              <p className={styles.price}>&#x20B9; {price}</p>

              <div className={styles.minusplus}>
                <button onClick={() => handleUpdateQuantity(id, 'decrease')}>
                  <i className="fa-solid fa-minus"></i>
                </button>
                <span>{count}</span>
                <button onClick={() => handleUpdateQuantity(id, 'increase')}>
                  <i className="fa-solid fa-plus"></i>
                </button>
              </div>

              <button
                onClick={() => handleRemoveItem(id)}
                className={styles.btn}
              >
                Remove from Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;