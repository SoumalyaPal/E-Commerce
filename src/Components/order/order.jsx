import styles from './order.module.css';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

import { authSelector, deserializeUser } from '../../redux/reducers/authReducer';
import { orderSelector } from '../../redux/reducers/orderReducer';

const Order = () => {
  const { currentUser } = useSelector(authSelector);
  const user = deserializeUser(currentUser);

  const { orders } = useSelector(orderSelector);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const calculateOrderTotal = (orderItems) => {
    return orderItems.reduce((sum, item) => sum + item.price * item.count, 0).toFixed(2);
  };

  return (
    <div className={styles.container}>
      <h1>My Orders</h1>

      {orders.map((order) => (
        <div className={styles.orderDetails} key={order.id}>
          <h2>Order placed on: {order.date}</h2>

          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total Price</th>
              </tr>
            </thead>

            <tbody>
              {order.order.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.price.toFixed(2)}</td>
                  <td className={styles.count}>{item.count}</td>
                  <td>{(item.price * item.count).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan={3}></td>
                <th>Total: &#x20B9; {calculateOrderTotal(order.order)}/-</th>
              </tr>
            </tfoot>
          </table>
        </div>
      ))}
    </div>
  );
};

export default Order;