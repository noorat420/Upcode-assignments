import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "https://api.escuelajs.co/api/v1/";

// Fetch Products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await fetch(`${API_URL}products`);
    if (!response.ok) throw new Error("Failed to fetch products");
    return await response.json();
  }
);

// Add Product
export const addProduct = createAsyncThunk(
  "products/addProduct",
  async (newProduct) => {
    const response = await fetch(`${API_URL}products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });
    if (!response.ok) throw new Error("Failed to add product");
    return await response.json();
  }
);

// Delete Product
export const deleteProduct = createAsyncThunk(
  "products/deleteProduct",
  async (id) => {
    const response = await fetch(`${API_URL}products/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete product");
    return id; // return deleted product id for reducer
  }
);

// Update Product
export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ( {id,title,price} ) => {
    console.log('Updating product:', {id, title, price}); 
 
      const response = await fetch(`${API_URL}products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({title,price}),
      });
      console.log('Response status:', response.status); 
      if (!response.ok) throw new Error("Failed to update product");
      console.log('Update result:',response.json()); 
      return await response.json();
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [],

    loading_products: false,
    error_products: null,

    loading_add: false,
    error_add: null,

    loading_dlt: false,
    error_dlt: null,

    loading_update: false,
    error_update: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.loading_products = true;
        state.error_products = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading_products = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading_products = false;
        state.error_products = action.error.message;
      })

      // addProduct
      .addCase(addProduct.pending, (state) => {
        state.loading_add = true;
        state.error_add = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.loading_add = false;
        state.products.push(action.payload);
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.loading_add = false;
        state.error_add = action.error.message;
      })

      // deleteProduct
      .addCase(deleteProduct.pending, (state) => {
        state.loading_dlt = true;
        state.error_dlt = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading_dlt = false;
        state.products = state.products.filter((p) => p.id !== action.payload);
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading_dlt = false;
        state.error_dlt = action.error.message;
      })

      // updateProduct
      .addCase(updateProduct.pending, (state) => {
        state.loading_update = true;
        state.error_update = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading_update = false;
        const index = state.products.findIndex(
          (p) => p.id === action.payload.id
        );
        if (index !== -1) {
          state.products[index] = {
            ...state.products[index],
            title:action.payload.title,
            price:action.payload.price
          }
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading_update = false;
        state.error_update = action.error.message;
      });
  },
});

export default productSlice.reducer;
