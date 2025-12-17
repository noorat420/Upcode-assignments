import React from "react";
import { Card, CardActions, CardContent, CardMedia, Typography ,IconButton} from "@mui/material";
import { deleteCategory } from "../../store/Categoryslice";
import { useDispatch } from "react-redux";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";
export default function CategoryCard({ category }) {
  const dispatch= useDispatch()

  

  const [open, setOpen] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
      id: null,
      title: "",
      price: "",
      description: "",
      categoryId: "",
      images: [],
    });

  return (
    <Card sx={{ width: 250, borderRadius: 2, boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="140"
        image={category.image || "https://placehold.co/600x400"}
        alt={category.name}
      />
      <CardContent>

        <Typography variant="h6">{category.name}</Typography>
      </CardContent>
      <CardActions>
         <IconButton color="error" size="small"onClick={() => dispatch(deleteCategory(category.id))}>
            <DeleteIcon />
          </IconButton>
      </CardActions>
    </Card>
  );
}
