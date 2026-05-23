import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Drawer,
  IconButton,
  AppBar,
  Toolbar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu"; // Hamburger Icon
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary"; // Book Donation Icon
import { Link, useNavigate, Route, Routes } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";
import unipalLogo from "../../assets/unipallogo.svg";
import HomeDashboard from "./DashboardHome";
import Profile from "./Profile";
import Settings from "./Settings";
import DonateBook from "./DonateBook";

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:5000/api/dashboard/dashboard_data",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setUserData(response.data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [navigate]);

  if (!userData) {
    return <Typography>Loading...</Typography>;
  }

  const drawerContent = (
    <Box
      sx={{
        width: 250,
        height: "100%",
        background: "linear-gradient(180deg, #4e54c8, #8f94fb)",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "20px",
      }}
      role="presentation"
      onClick={() => setMobileOpen(false)} // Close on click (for mobile)
    >
      <Box>
        <Box sx={{ textAlign: "center", padding: 2, backgroundColor: "#fff" }}>
          <img src={unipalLogo} alt="Logo" style={{ width: "40px" }} />
          <Typography variant="h6" color="black">
            UniPal
          </Typography>
        </Box>
        <List>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard">
              <ListItemIcon sx={{ color: "#fff" }}>
                <DashboardIcon />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard/profile">
              <ListItemIcon sx={{ color: "#fff" }}>
                <AccountCircleIcon />
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard/settings">
              <ListItemIcon sx={{ color: "#fff" }}>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/my-reviews">
              <ListItemIcon sx={{ color: "#fff" }}>
                <EditIcon />
              </ListItemIcon>
              <ListItemText primary="My Reviews" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard/donate-book">
              <ListItemIcon sx={{ color: "#fff" }}>
                <LocalLibraryIcon />
              </ListItemIcon>
              <ListItemText primary="Donate a Book" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
      <Box>
        <ListItemButton onClick={handleLogout}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <ExitToAppIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      {/* Top AppBar for small screens */}
      <AppBar position="fixed" sx={{ display: { sm: "none" } }}>
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            UniPal Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar (Fixed for large screens, Drawer for small screens) */}
      <Box component="nav">
        {/* Sidebar for large screens */}
        <Box
          sx={{
            width: 250,
            height: "100vh",
            display: { xs: "none", sm: "block" },
            position: "fixed", // Keeps sidebar fixed
            top: 0,
            left: 0,
            background: "linear-gradient(180deg, #4e54c8, #8f94fb)",
            color: "#fff",
            overflowY: "auto",
          }}
        >
          {drawerContent}
        </Box>

        {/* Drawer for small screens */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }} // Improves performance on mobile
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              width: 250,
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, padding: 3, ml: { sm: "250px" }, mt: 0 }}> 
  <Routes>
    <Route path="/" element={<HomeDashboard />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="/donate-book" element={<DonateBook />} />
  </Routes>
</Box>
    </Box>
  );
};

export default Dashboard;
