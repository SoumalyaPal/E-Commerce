// GETTING STYLE
import styles from "./Home.module.css";

// GETTING LOADER
import Loader from "../Loader/Loader";

// HOOKS
import { useEffect, useState, useCallback } from "react";

// REDUX
import { useDispatch, useSelector } from "react-redux";

// PRODUCT REDUCER
import {
  setSearchQuery,
  setPriceFilter,
  setSelectedCategories,
  setFilteredProducts,
  getItems,
  productSelector
} from "../../redux/reducers/productReducer";

// CART REDUCER
import { cartSelector, addToCart } from "../../redux/reducers/cartReducer";

// AUTH REDUCER
import { authSelector, deserializeUser } from "../../redux/reducers/authReducer";

// ROUTER
import { NavLink } from "react-router-dom";

// Debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

const Home = () => {
  const dispatch = useDispatch();

  const {
    products,
    isLoading,
    filteredProducts,
    priceFilter, // ✅ FIXED typo (was `pricefilter`)
    selectedCategories,
    searchQuery
  } = useSelector(productSelector);

  const { currentUser } = useSelector(authSelector);
  const User = currentUser ? deserializeUser(currentUser) : null;

  const { carts } = useSelector(cartSelector);

  const [searchTerm, setSearchTerm] = useState(searchQuery);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const isCategorySelected = useCallback(
    (category) => selectedCategories.includes(category),
    [selectedCategories]
  );

  // Fetch products on mount
  useEffect(() => {
    dispatch(getItems());
  }, [dispatch]);

  // Update search query
  useEffect(() => {
    dispatch(setSearchQuery(debouncedSearchTerm));
  }, [debouncedSearchTerm, dispatch]);

  // Filter products when any relevant state changes
  useEffect(() => {
    dispatch(setFilteredProducts());
  }, [products, priceFilter, selectedCategories, searchQuery, dispatch]); // ✅ ADDED `products`

  if (isLoading) return <Loader />;

  const handlePriceFilter = (e) => {
    dispatch(setPriceFilter(Number(e.target.value)));
  };

  const handleCategoryFilter = (e) => {
    const category = e.target.value;
    const updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];
    dispatch(setSelectedCategories(updatedCategories));
  };

  const handleSearchQuery = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className={styles.container}>
      <aside className={styles.filterContainer}>
        <h2>Filter</h2>
        <form>
          <label htmlFor="price" className={styles.pricel}>
            Price: {priceFilter}
          </label>
          <input
            type="range"
            id="price"
            name="price"
            min="1"
            max="1000"
            step="20"
            value={priceFilter}
            className={styles.pricei}
            onChange={handlePriceFilter}
            aria-label="Filter products by price"
          />

          <h2>Category</h2>
          <div className={styles.categoryContainer}>
            {[
              { label: "Men's Clothing", value: "Men's Clothing" },
              { label: "Women's Clothing", value: "Women's Clothing" },
              { label: "Jewelery", value: "jewelery" },
              { label: "Electronics", value: "Electronics" },
            ].map((cat) => (
              <div key={cat.value} className={styles.category}>
                <input
                  type="checkbox"
                  id={cat.value}
                  value={cat.value}
                  onChange={handleCategoryFilter}
                  checked={isCategorySelected(cat.value)}
                />
                <label htmlFor={cat.value}>{cat.label}</label>
              </div>
            ))}
          </div>
        </form>
      </aside>

      <form className={styles.searchContainer} role="search">
        <input
          type="search"
          placeholder="Search your item here..."
          value={searchTerm}
          onChange={handleSearchQuery}
          aria-label="Search products"
        />
      </form>

      <div className={styles.productContainerGrid}>
        {filteredProducts.length === 0 ? (
          <div style={{ marginTop: "2rem", fontWeight: "bold" }}>
            No products match your filters.
          </div>
        ) : (
          filteredProducts.map((item) => (
            <div className={styles.productContainer} key={item.id}>
              <div className={styles.productImageContainer}>
                <img src={item.image} alt={item.title} />
              </div>
              <div className={styles.productDetailContainer}>
                <div className={styles.name}>
                  <p>{item.title}</p>
                </div>
                <div className={styles.price}>
                  <p>&#x20B9; {item.price}</p>
                </div>
                {User ? (
                  <button
                    onClick={() =>
                      dispatch(
                        addToCart({
                          products,
                          carts,
                          id: item.id,
                          user: currentUser,
                        })
                      )
                    }
                    className={styles.btn}
                  >
                    Add to Cart
                  </button>
                ) : (
                  <NavLink to="/login" className={styles.btn}>
                    Add to Cart
                  </NavLink>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
