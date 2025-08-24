// GETTING LOGO AND ICONS
import logoImg from "./icons/logo.png";
import homeImg from "./icons/home.png";
import cartImg from "./icons/cart.png";
import myorderImg from "./icons/myorder.png";
import logoutImg from "./icons/logout.png";
import signinImg from "./icons/signin.png";

// GETTING STYLES
import styles from "./Navbar.module.css";

// NAVLINK TO ROUTE THE PAGES
import { NavLink } from "react-router-dom";

// REACT-REDUX COMPONENTS
import { useDispatch, useSelector } from "react-redux";

// AUTH REDUCER
import {
  authSelector,
  deserializeUser,
  setCurrentUser,
} from "../../redux/reducers/authReducer";

// FIREBASE/AUTH
import { signOut } from "firebase/auth";
import { auth } from "../../firebaseinit";

// TOAST
import { toast } from "react-toastify";

const Navbar = () => {
  const { currentUser } = useSelector(authSelector);
  const user = deserializeUser(currentUser); // renamed from User to user

  const dispatch = useDispatch();

  const logout = async () => {
    try {
      await signOut(auth);
      dispatch(setCurrentUser(null));
      toast.success("Logged out Successfully");
    } catch {
      toast.error("Logout failed. Please try again.");
    }
  };

  return (
    <>
      <nav className={styles.nav}>
        <div className={styles.wrapper}>
          <NavLink to="/" className={styles.logo}>
            <img src={logoImg} alt="logo" />
            <h4>Busy Buy</h4>
          </NavLink>

          <div className={styles.buttons}>
            {user ? (
              <>
                <NavLink to="/" className={styles.btn}>
                  <span>
                    <img src={homeImg} alt="home" className={styles.img} />
                  </span>
                  <span className={styles.text}>Home</span>
                </NavLink>

                <NavLink to="/orders" className={styles.btn}>
                  <span>
                    <img
                      src={myorderImg}
                      alt="myorder"
                      className={styles.img}
                    />
                  </span>
                  <span className={styles.text}>My Orders</span>
                </NavLink>

                <NavLink to="/cart" className={styles.btn}>
                  <span>
                    <img src={cartImg} alt="cart" className={styles.img} />
                  </span>
                  <span className={styles.text}>Cart</span>
                </NavLink>

                <NavLink onClick={logout} to="/" className={styles.btn}>
                  <span>
                    <img
                      src={logoutImg}
                      alt="logout"
                      className={styles.img}
                    />
                  </span>
                  <span className={styles.text}>Logout</span>
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/" className={styles.btn}>
                  <span>
                    <img src={homeImg} alt="home" className={styles.img} />
                  </span>
                  <span className={styles.text}>Home</span>
                </NavLink>

                <NavLink to="/login" className={styles.btn}>
                  <span>
                    <img src={signinImg} alt="login" className={styles.img} />
                  </span>
                  <span className={styles.text}>LogIn</span>
                </NavLink>
              </>
            )}
          </div>

          <div className={styles.profile}>
            <img
              src={user?.photoURL || logoImg}
              alt="Profile"
              className={styles.img}
            />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
