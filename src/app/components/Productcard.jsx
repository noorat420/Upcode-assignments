"use client";
import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActions,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  TextField,
  Snackbar,
  Alert,
  Box,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct, deleteProduct } from "../../store/Productslice";
import EditIcon from "@mui/icons-material/Edit";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  const [ title, setTitle]= useState(product.title)
  const [price,setPrice]=useState(product.price)

  const [successMsg, setSuccessMsg] = useState(null);
  
  const [open, setOpen] = useState(false);

  const { loading_update, loading_dlt } = useSelector((state) => state.products);

  const handleClose = () => setOpen(false);


  // Open dialog for editing product
  const handleEdit = () => {
    setOpen(true);
    setTitle(product.title);
  setPrice(product.price);
  };


 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await dispatch(updateProduct({id: product.id, title, price})).unwrap();
    setSuccessMsg("Product updated successfully!");
    handleClose();
  } catch (err) {
    console.log("Product update failed:", err);
  }
};

  // Handle product delete
  const handleDelete = async () => {
    try {
      await dispatch(deleteProduct(product.id)).unwrap();
      setSuccessMsg("Product deleted successfully!");
    } catch (err) {
      console.log("Product delete failed:", err);
    }
  };

  return (
    <>
      <Box>
        <Card
          sx={{
            width: 280,
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: 3,
            transition: "transform 0.3s, box-shadow 0.3s",
            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: 8,
            },
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Product Image */}
          <CardMedia
            component="img"
            height="180"
            image={
              Array.isArray(product.images) ? product.images[0] : product.images
            }
            alt={product.title}
          />

          {/* Product Info */}
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography
              variant="subtitle2"
              color="text.secondary"
              gutterBottom
              sx={{ textTransform: "uppercase", fontSize: 12 }}
            >
              {product.category?.name}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                fontWeight: "bold",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {product.title}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {product.description}
            </Typography>
            <Typography
              variant="h6"
              color="primary"
              sx={{ fontWeight: "bold", mt: 1 }}
            >
              ${product.price}
            </Typography>
          </CardContent>

          {/* Actions */}
          <CardActions sx={{ justifyContent: "space-between", p: 2 }}>
            <IconButton color="secondary" onClick={handleEdit}>
              <EditIcon />
            </IconButton>
            
            <Button
              size="small"
              variant="contained"
              color="error"
              onClick={handleDelete}
              disabled={loading_dlt}
            >
              Delete
            </Button>
          </CardActions>
        </Card>
      </Box>

      {/* Edit Product Dialog */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>Edit Product</DialogTitle>
        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
        >
          <TextField
            name="title"
            label="Product Title"
            fullWidth
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
          />

          <TextField
            name="price"
            label="Price"
            type="number"
            fullWidth
            value={price}
            onChange={(e)=>setPrice(Number(e.target.value))}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={loading_update}
          >
            {loading_update ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for Success */}
      <Snackbar
        open={!!successMsg}
        autoHideDuration={3000}
        onClose={() => setSuccessMsg(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSuccessMsg(null)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {successMsg}
        </Alert>
      </Snackbar>
    </>
  );
}
