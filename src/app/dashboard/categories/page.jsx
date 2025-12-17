"use client";
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Container,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import { fetchCategories, addCategory } from "../../../store/Categoryslice";
import CategoryCard from "../../components/Categorycard";

export default function CategoryList() {
  const dispatch = useDispatch();
  const {
    categories,
    loading_list,
    error_list,
    loading_add,
    error_add,
  } = useSelector((state) => state.categories);

  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    image: "",
  });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const newCategory = {
      name: formData.name,
      image: formData.image || "https://placehold.co/600x400",
    };

    try {
      await dispatch(addCategory(newCategory)).unwrap();
      setSuccess(true);
      setFormData({
        name: "",
        image: "",
      });
      handleClose();
    } catch (err) {
      console.error("Category adding failed:", err);
    }
  };

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <Container>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {/* Header */}
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h5">Categories</Typography>
          <Tooltip title="Add Category">
            <IconButton color="primary" onClick={handleOpen}>
              <AddCircleIcon fontSize="large" />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Add Category Dialog */}
        <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
          <DialogTitle>Add New Category</DialogTitle>
          <DialogContent
            sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
          >
            <TextField
              name="name"
              label="Category Name"
              fullWidth
              value={formData.name}
              onChange={handleChange}
            />
            <TextField
              name="image"
              label="Image URL"
              fullWidth
              value={formData.image}
              onChange={handleChange}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button variant="contained" onClick={handleSubmit}>
              Add
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar for Success */}
        <Snackbar
          open={success}
          autoHideDuration={3000}
          onClose={() => setSuccess(false)}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setSuccess(false)}
            severity="success"
            variant="filled"
            sx={{ width: "100%" }}
          >
            Category added successfully!
          </Alert>
        </Snackbar>

        {/* Loading & Error States */}
        {loading_add && <CircularProgress sx={{ alignSelf: "center", mt: 2 }} />}
        {error_add && <Alert severity="error">{error_add}</Alert>}
        {loading_list && <CircularProgress sx={{ alignSelf: "center", mt: 2 }} />}
        {error_list && <Alert severity="error">{error_list}</Alert>}

        {/* Categories List */}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          {!loading_list &&
            !error_list &&
            categories.map((c) => (
              <CategoryCard key={c.id || c.name} category={c} />
            ))}
        </Box>
      </Box>
    </Container>
  );
}
