import styles from './SignUp.module.css';

import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

import { auth, db } from '../../firebaseinit';
import { setCurrentUser } from '../../redux/reducers/authReducer';
import { setCart } from '../../redux/reducers/cartReducer';
import { setOrders } from '../../redux/reducers/orderReducer';

const SignUp = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const emptyCart = [];
      const emptyOrders = [];

      await setDoc(doc(db, 'users', user.uid), {
        displayName: name,
        email,
        carts: emptyCart,
        orders: emptyOrders,
      });

      dispatch(setCurrentUser(userCredential));
      dispatch(setCart(emptyCart));
      dispatch(setOrders(emptyOrders));

      toast.success('Account created successfully');
      navigate('/');
    } catch (error) {
      toast.error('Sign up failed. Please check your input.');
    }
  };

  return (
    <div className={styles.container}>
      <h2>Sign Up</h2>
      <form onSubmit={handleSignUp} className={styles.form}>
        <div className={styles.inputContainer}>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" placeholder="Enter your name" required />
        </div>
        <div className={styles.inputContainer}>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="Enter your email" required />
        </div>
        <div className={styles.inputContainer}>
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="Enter your password" required />
        </div>
        <button type="submit" className={styles.button}>Sign Up</button>
        <p className={styles.text}>
          Already have an account?{' '}
          <NavLink to="/login" className={styles.link}>
            Login
          </NavLink>
        </p>
      </form>
    </div>
  );
};

export default SignUp;