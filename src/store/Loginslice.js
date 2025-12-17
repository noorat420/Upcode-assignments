import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const loginUser = createAsyncThunk(
  "auth/login",
   async (credentials) => {
  try {
    const response = await fetch("https://api.escuelajs.co/api/v1/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      
      },
      body: JSON.stringify(credentials),
    });
   

    if (!response.ok) {
      throw new Error("Invalid credentials");
     }

    const data = await response.json();
    console.log("Login Success:", data);
    return data;
    localStorage.setItem("token", data.access_token);
    
  } catch (error) {
    throw error;
  }
});

// Initial state
const initialState = {
  userdata: null,
  token: null,
  status: "idle",
  error: null,
};

// Slice
const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    logout: (state) => {
      state.userdata = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "successful";
        state.token = action.payload.access_token;
        state.userdata = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { logout } = loginSlice.actions;
export default loginSlice.reducer;
