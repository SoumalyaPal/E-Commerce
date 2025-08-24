import styles from './Login.module.css';

import { useNavigate, NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';

import { auth, db } from '../../firebaseinit';

import { setCurrentUser } from '../../redux/reducers/authReducer';
import { setCart } from '../../redux/reducers/cartReducer';
import { setOrders } from '../../redux/reducers/orderReducer';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (event) => {
    event.preventDefault();

    const email = event.target.email.value;
    const password = event.target.password.value;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      dispatch(setCurrentUser(userCredential));

      const userDocs = await getDocs(collection(db, 'users'));
      const matchedUser = userDocs.docs.find((doc) => doc.id === user.uid);

      if (matchedUser) {
        const { carts = [], orders = [] } = matchedUser.data();
        dispatch(setCart(carts));
        dispatch(setOrders(orders));
      }

      toast.success('Successfully logged in!');
      navigate('/');
    } catch (err) {
      toast.error('Invalid email or password');
    }
  };

  return (
    <div className={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleLogin} className={styles.form}>
        <div className={styles.inputContainer}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>
        <div className={styles.inputContainer}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>
        <button type="submit" className={styles.button}>
          Login
        </button>
        <p className={styles.text}>
          New here?{' '}
          <NavLink to="/signup" className={styles.link}>
            Sign Up
          </NavLink>
        </p>
      </form>
    </div>
  );
};

export default Login;