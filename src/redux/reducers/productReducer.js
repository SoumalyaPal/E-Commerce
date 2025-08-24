import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const INITIAL_STATE = {
  products: [],
  isLoading: false,
  error: false,
  filteredProducts: [],
  searchQuery: "",
  priceFilter: 1000,
  selectedCategories: []
};

// Async thunk to fetch products from API
export const getItems = createAsyncThunk(
  "products/getItems",
  async (_, thunkAPI) => {
    try {
      const response = await fetch("https://fakestoreapi.com/products");
      if (!response.ok) {
        throw new Error("Failed to fetch products.");
      }
      const data = await response.json();
      return data; // Return data for fulfilled case
    } catch (error) {
      toast.error("Product fetch error. Please check your API.");
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: INITIAL_STATE,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setPriceFilter: (state, action) => {
      state.priceFilter = action.payload;
    },
    setSelectedCategories: (state, action) => {
      state.selectedCategories = action.payload;
    },
    setFilteredProducts: (state) => {
      state.filteredProducts = state.products.filter((product) => {
        const matchesSearch = product.title
          .toLowerCase()
          .includes(state.searchQuery.toLowerCase());
        const matchesPrice = product.price <= state.priceFilter;
        const matchesCategory =
          state.selectedCategories.length === 0 ||
          state.selectedCategories.some(
            (cat) => product.category.toLowerCase() === cat.toLowerCase()
          );
        return matchesSearch && matchesPrice && matchesCategory;
      });
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getItems.pending, (state) => {
        state.isLoading = true;
        state.error = false;
      })
      .addCase(getItems.fulfilled, (state, action) => {
        state.products = action.payload;
        state.isLoading = false;
        state.error = false;
      })
      .addCase(getItems.rejected, (state) => {
        state.isLoading = false;
        state.error = true;
      });
  }
});

export const productReducer = productSlice.reducer;

export const {
  setSearchQuery,
  setPriceFilter,
  setSelectedCategories,
  setFilteredProducts
} = productSlice.actions;

// Selector to get product state from store
export const productSelector = (state) => state.product;
