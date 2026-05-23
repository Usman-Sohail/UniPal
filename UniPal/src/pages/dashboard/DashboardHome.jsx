import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Avatar,
  Grid,
  Card,
  CardContent,
  LinearProgress,
} from "@mui/material";
import axios from "axios";

const HomeDashboard = () => {
  const [userData, setUserData] = useState(null);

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
        if (error.response) {
          console.log("Error Response:", error.response.data);
          console.log("Error Status:", error.response.status);
        }
      }
    };

    fetchUserData();
  }, []);

  if (!userData) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Box sx={{ flexGrow: 1, padding: 2 }}>
      {/* Profile Header */}
      <Box
        sx={{
          backgroundColor: "#edf2f7",
          padding: 3,
          borderRadius: 2,
          marginBottom: 3,
        }}
      >
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar
            alt={userData.user.name}
            src={userData.user.avatar || "path/to/default/avatar.jpg"}
            sx={{ width: 70, height: 70 }}
          />
          <Box>
            <Typography variant="h5">{userData.user.name}</Typography>
            <Typography variant="body2" color="textSecondary">
              {userData.user.email}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Metrics */}
      <Grid container spacing={3}>
        <Grid item xs={12} sm={4}>
          <Card
            sx={{
              height: 140,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="h6">Total Reviews Given</Typography>
              <Typography variant="h4">{userData.reviewCount}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card
            sx={{
              height: 140,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="h6">Loyalty Points</Typography>
              <Typography variant="h4">10,000</Typography>
              <LinearProgress
                variant="determinate"
                value={80}
                sx={{ width: "100%", marginTop: 1 }}
              />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card
            sx={{
              height: 140,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="h6">Logins</Typography>
              <Typography variant="h4">50,000</Typography>
              <Typography variant="body2" color="textSecondary">
                Time Spent: 84960
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Dummy Stats */}
      <Grid container spacing={3} sx={{ marginTop: 2 }}>
        {[
          { title: "Discussions Participated", value: 120 },
          { title: "Courses Enrolled", value: 15 },
          { title: "Mentorship Connections", value: 3 },
          { title: "Notes Shared", value: 45 },
          { title: "Books Donated", value: 8 },
          { title: "Alumni Stories Read", value: 25 },
        ].map((stat, index) => (
          <Grid item xs={12} sm={4} key={index}>
            <Card
              sx={{
                height: 140,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: 3,
              }}
            >
              <CardContent>
                <Typography variant="h6">{stat.title}</Typography>
                <Typography variant="h4">{stat.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default HomeDashboard;
