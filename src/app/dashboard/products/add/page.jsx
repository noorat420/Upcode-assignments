"use client";
import React, { useState } from "react";
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../../../../store/Productslice";
import { useRouter } from "next/navigation";

export default function AddProductPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const { loading_add, error_add } = useSelector((state) => state.products);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: "",
    images: "",
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newProduct = {
      
      title: formData.title,
      price: Number(formData.price),
      description: formData.description,
      categoryId: Number(formData.categoryId) || 1,
      images: [formData.images || "https://placehold.co/600x400"],
    };

    try {
      await dispatch(addProduct(newProduct)).unwrap();
      setSuccess(true);
      setFormData({
        title: "",
        price: "",
        description: "",
        categoryId: "",
        images: "",
      });

      // Redirect back to product list after success
      setTimeout(() => router.push("/dashboard/products"), 1200);
    } catch (err) {
      console.log("Product add failed:", err);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Add New Product
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          name="title"
          label="Product Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <TextField
          name="images"
          label="Image URL"
          value={formData.images}
          onChange={handleChange}
          required
        />
        <TextField
          name="description"
          label="Description"
          multiline
          rows={3}
          value={formData.description}
          onChange={handleChange}
          required
        />
        <TextField
          name="price"
          label="Price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <TextField
          name="categoryId"
          label="Category ID"
          type="number"
          value={formData.categoryId}
          onChange={handleChange}
          required
        />

        <Button
          type="submit"
          variant="contained"
          disabled={loading_add}
          sx={{ mt: 2 }}
        >
          {loading_add ? <CircularProgress size={24} /> : "Add Product"}
        </Button>
      </Box>

      {/* Snackbar for success */}
      <Snackbar
        open={success}
        autoHideDuration={2000}
        onClose={() => setSuccess(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          onClose={() => setSuccess(false)}
          variant="filled"
        >
          Product added successfully!
        </Alert>
      </Snackbar>

      {/* Error alert */}
      {error_add && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error_add}
        </Alert>
      )}
    </Container>
  );
}
