// App.jsx
import React from "react";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  AppBar,
  Toolbar,
  Typography,
  Card,
  CardContent,
  Grid,
  Avatar,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import CategoryIcon from "@mui/icons-material/Category";
import InventoryIcon from "@mui/icons-material/Inventory";
import Link from "next/link";

const drawerWidth = 240;

const cardsData = [
  { title: "Users", value:15  },
  { title: "Products", value: 463 },
  { title: "Orders", value:49},
  { title: "Revenue", value: '$2000' },
];

export default function Dashboard() {
  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#85a5e5ff",
          },
        }}
      >
        <Toolbar />
        <List>
          <ListItemButton component={Link} href="/dashboard">
            <ListItemIcon>
              <DashboardIcon sx={{ color: "#07098bff" }} />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>

          <ListItemButton component={Link} href="/dashboard/users">
            <ListItemIcon>
              <PeopleIcon sx={{ color: "#07098bff" }} />
            </ListItemIcon>
            <ListItemText primary="Users" />
          </ListItemButton>

          <ListItemButton component={Link} href="/dashboard/categories">
            <ListItemIcon>
              <CategoryIcon sx={{ color: "#07098bff" }} />
            </ListItemIcon>
            <ListItemText primary="Categories" />
          </ListItemButton>

          <ListItemButton component={Link} href="/dashboard/products">
            <ListItemIcon>
              <InventoryIcon sx={{ color: "#07098bff" }} />
            </ListItemIcon>
            <ListItemText primary="Products" />
          </ListItemButton>
        </List>
      </Drawer>

      {/* Main content */}
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: "#f5f5f5", p: 3, minHeight: "100vh" }}
      >
        {/* AppBar */}
        <AppBar
          position="fixed"
          sx={{
            width: `calc(100% - ${drawerWidth}px)`,
            ml: `${drawerWidth}px`,
            backgroundColor: "#07098bff",
          }}
        >
          <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" noWrap>
              Welcome John
            </Typography>
            <Avatar sx={{ bgcolor: "orange" }}>JN</Avatar>
          </Toolbar>
        </AppBar>

  
        <Toolbar />

        {/* Cards */}
<Grid container spacing={3}>
  {cardsData.map((card, index) => (
    <Grid item xs={12} sm={6} md={3} key={index}>
      <Card
        sx={{
          minHeight: 140,
          textAlign: "center",
          borderRadius: 3,
          boxShadow: 4,
          p: 2,
          transition: "transform 0.3s, box-shadow 0.3s",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: 8,
          },
          background: "linear-gradient(135deg, #ffffff, #f0f4ff)",
        }}
      >
        <CardContent>
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", color: "text.secondary", mb: 1 }}
          >
            {card.title}
          </Typography>
          <Typography
            variant="h4"
            sx={{ fontWeight: "bold", color: "#1215b6ff" }}
          >
            {card.value}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  ))}
</Grid>
      </Box>
    </Box>
  );
}
