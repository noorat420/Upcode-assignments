"use client";
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Box,
  Typography,
  CircularProgress,
  Container,
  IconButton,
  Tooltip,
  Alert,
} from "@mui/material";
import ProductCard from "../../components/Productcard";
import { fetchProducts } from "../../../store/Productslice";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { useRouter } from "next/navigation";

export default function ProductList() {
  const dispatch = useDispatch();
  const router = useRouter();

  const {
    products,
    loading_products,
    error_products,
  } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <Container>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h5">Products</Typography>

          {/* Add Product Button → navigates to /products/add page */}
          <Tooltip title="Add Product">
            <IconButton
              color="primary"
              onClick={() => router.push("/dashboard/products/add")}
            >
              <AddCircleIcon fontSize="large" />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Loading & Error States */}
        {loading_products && <CircularProgress sx={{ alignSelf: "center", mt: 2 }} />}
        {error_products && <Alert severity="error">{error_products}</Alert>}

        {/* Products List */}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          {!loading_products &&
            !error_products &&
            products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </Box>
      </Box>
    </Container>
  );
}
