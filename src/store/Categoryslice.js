import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "https://api.escuelajs.co/api/v1/";

// Fetch categories
export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async () => {
    const response = await fetch(`${API_URL}categories`, {
      next: { revalidate: 60 },
    });
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    return await response.json();
  }
);

// Add category
export const addCategory = createAsyncThunk(
  "categories/addCategory",
  async (newCategory) => {
    const res = await fetch(`${API_URL}categories/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCategory),
    });

    if (!res.ok) throw new Error("Failed to add category");
    return await res.json();
  }
);

// Delete category
export const deleteCategory = createAsyncThunk(
  "categories/deleteCategory",
  async (id) => {
    const res = await fetch(`${API_URL}categories/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) throw new Error("Failed to delete category");
    return id; // return id so we can remove it from state
  }
);

const categorySlice = createSlice({
  name: "categories",
  initialState: {
    categories: [],
    loading_list: false,
    error_list: null,

    loading_add: false,
    error_add: null,

    loading_delete: false,
    error_delete: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchCategories
      .addCase(fetchCategories.pending, (state) => {
        state.loading_list = true;
        state.error_list = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading_list = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading_list = false;
        state.error_list = action.error.message;
      })

      // addCategory
      .addCase(addCategory.pending, (state) => {
        state.loading_add = true;
        state.error_add = null;
      })
      .addCase(addCategory.fulfilled, (state, action) => {
        state.loading_add = false;
        state.categories.push(action.payload);
      })
      .addCase(addCategory.rejected, (state, action) => {
        state.loading_add = false;
        state.error_add = action.error.message;
      })

      // deleteCategory
      .addCase(deleteCategory.pending, (state) => {
        state.loading_delete = true;
        state.error_delete = null;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.loading_delete = false;
        state.categories = state.categories.filter(
          (c) => c.id !== action.payload
        );
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.loading_delete = false;
        state.error_delete = action.error.message;
      });
  },
});

export default categorySlice.reducer;
