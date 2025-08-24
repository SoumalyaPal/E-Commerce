// cartReducer.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebaseinit";
import { deserializeUser } from "./authReducer";

const initialState = {
  carts: [],
};

export const addToCart = createAsyncThunk(
  "carts/addToCart",
  async ({ products, carts, id, user }, thunkAPI) => {
    const itemToAdd = products.find((product) => product.id === id);
    const itemInCart = carts.find((cartItem) => cartItem.id === id);

    if (!itemInCart) {
      thunkAPI.dispatch(addNewItem(itemToAdd));
      toast.success("1x item added");
    } else {
      thunkAPI.dispatch(incrementItem(id));
      toast.success(`${itemInCart.count + 1}x item added`);
    }

    await syncCartWithDatabase(thunkAPI.getState().cart.carts, user);
  }
);

export const increaseItemQuantity = createAsyncThunk(
  "carts/increaseItem",
  async ({ id, user }, thunkAPI) => {
    thunkAPI.dispatch(incrementItem(id));
    await syncCartWithDatabase(thunkAPI.getState().cart.carts, user);
  }
);

export const decreaseItemQuantity = createAsyncThunk(
  "carts/decreaseItem",
  async ({ id, user }, thunkAPI) => {
    thunkAPI.dispatch(decrementItem(id));
    await syncCartWithDatabase(thunkAPI.getState().cart.carts, user);
  }
);

export const removeItemFromCart = createAsyncThunk(
  "carts/removeItem",
  async ({ id, user }, thunkAPI) => {
    thunkAPI.dispatch(removeItem(id));
    await syncCartWithDatabase(thunkAPI.getState().cart.carts, user);
  }
);

async function syncCartWithDatabase(carts, currentUser) {
  if (!currentUser) return; // safety check
  const user = deserializeUser(currentUser);
  if (!user?.user?.uid) return;

  const userId = user.user.uid;
  const userRef = doc(db, "users", userId);

  try {
    await updateDoc(userRef, { carts });
  } catch (error) {
    console.error("Failed to update cart in database:", error);
  }
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action) => {
      state.carts = action.payload;
    },
    addNewItem: (state, action) => {
      const newItem = { ...action.payload, count: 1 };
      state.carts.push(newItem);
    },
    incrementItem: (state, action) => {
      const item = state.carts.find((i) => i.id === action.payload);
      if (item) item.count += 1;
    },
    decrementItem: (state, action) => {
      const item = state.carts.find((i) => i.id === action.payload);
      if (item) {
        item.count -= 1;
        if (item.count <= 0) {
          state.carts = state.carts.filter((i) => i.id !== action.payload);
        }
      }
    },
    removeItem: (state, action) => {
      state.carts = state.carts.filter((i) => i.id !== action.payload);
    },
  },
});

export const cartReducer = cartSlice.reducer;
export const { addNewItem, incrementItem, decrementItem, removeItem, setCart } = cartSlice.actions;

// **IMPORTANT:** selector matches store key "cart"
export const cartSelector = (state) => state.cart;
