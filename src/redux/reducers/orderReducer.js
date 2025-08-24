// Imports from Redux Toolkit and Firebase
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { setCart } from "./cartReducer";
import { db } from "../../firebaseinit";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";

// Initial state for orders slice
const initialState = {
  orders: []
};

// Async thunk for purchasing items in cart
export const purchase = createAsyncThunk(
  "orders/purchase",
  async ({ carts, orders }, thunkAPI) => {
    // Format current date as DD/MM/YYYY
    const now = new Date();
    const orderDate = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;

    // Create new order object
    const newOrder = { date: orderDate, order: carts };

    // Add new order to Redux state
    thunkAPI.dispatch(addOrder(newOrder));
    toast.success("Item Purchased");

    // Append new order to existing orders and update Firestore
    const updatedOrders = [...orders, newOrder];
    const usersCollection = collection(db, "users");
    const querySnapshot = await getDocs(usersCollection);

    // Update all users? (This might be unintended - typically update current user only)
    querySnapshot.forEach(async (userDoc) => {
      const userRef = doc(db, "users", userDoc.id);
      await updateDoc(userRef, {
        orders: updatedOrders,
        carts: []
      });
    });

    // Clear cart in Redux store after purchase
    thunkAPI.dispatch(setCart([]));
  }
);

// Slice with reducers
const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    setOrders: (state, action) => {
      state.orders = action.payload;
    },
    addOrder: (state, action) => {
      state.orders.push(action.payload);
    }
  }
});

// Exports
export const orderReducer = orderSlice.reducer;
export const { addOrder, setOrders } = orderSlice.actions;
export const orderSelector = (state) => state.order;
