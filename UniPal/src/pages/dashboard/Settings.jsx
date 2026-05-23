import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Switch,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  FormGroup,
  FormControlLabel,
  Grid,
  Container,
} from "@mui/material";

const SettingsPage = () => {
  // States for managing settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [profileVisibility, setProfileVisibility] = useState("public");
  const [dataSharing, setDataSharing] = useState(true);
  const [trackingOptIn, setTrackingOptIn] = useState(true);
  const [theme, setTheme] = useState("light");
  const [fontSize, setFontSize] = useState("medium");
  const [language, setLanguage] = useState("en");
  const [currency, setCurrency] = useState("USD");

  // Handle setting changes
  const handleThemeChange = (event) => setTheme(event.target.value);
  const handleFontSizeChange = (event) => setFontSize(event.target.value);
  const handleLanguageChange = (event) => setLanguage(event.target.value);
  const handleCurrencyChange = (event) => setCurrency(event.target.value);

  return (
    <Container maxWidth="lg" sx={{ padding: 2, height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <Typography variant="h3" gutterBottom color="primary" textAlign="center">
        User Settings
      </Typography>

      <Grid container spacing={2}>
        {/* Notification Preferences */}
        <Grid item xs={12} sm={6}>
          <Card variant="outlined" sx={{ padding: 2 }}>
            <CardContent>
              <Typography variant="h5" color="secondary" gutterBottom>
                Notification Preferences
              </Typography>
              <FormGroup>
                <FormControlLabel
                  control={
                    <Switch
                      checked={emailNotifications}
                      onChange={() => setEmailNotifications(!emailNotifications)}
                    />
                  }
                  label="Enable Email Notifications"
                />
              </FormGroup>
            </CardContent>
          </Card>
        </Grid>

        {/* Privacy Settings */}
        <Grid item xs={12} sm={6}>
          <Card variant="outlined" sx={{ padding: 2 }}>
            <CardContent>
              <Typography variant="h5" color="secondary" gutterBottom>
                Privacy Settings
              </Typography>
              <FormControl fullWidth sx={{ marginBottom: 2 }}>
                <InputLabel>Profile Visibility</InputLabel>
                <Select
                  value={profileVisibility}
                  onChange={(e) => setProfileVisibility(e.target.value)}
                  label="Profile Visibility"
                >
                  <MenuItem value="public">Public</MenuItem>
                  <MenuItem value="private">Private</MenuItem>
                  <MenuItem value="friends">Friends Only</MenuItem>
                </Select>
              </FormControl>

              <FormGroup>
                <FormControlLabel
                  control={
                    <Switch
                      checked={dataSharing}
                      onChange={() => setDataSharing(!dataSharing)}
                    />
                  }
                  label="Share Data with Third Parties"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={trackingOptIn}
                      onChange={() => setTrackingOptIn(!trackingOptIn)}
                    />
                  }
                  label="Allow Analytics & Tracking"
                />
              </FormGroup>
            </CardContent>
          </Card>
        </Grid>

        {/* Appearance & Themes */}
        <Grid item xs={12} sm={6}>
          <Card variant="outlined" sx={{ padding: 2 }}>
            <CardContent>
              <Typography variant="h5" color="secondary" gutterBottom>
                Appearance & Themes
              </Typography>
              <FormControl fullWidth sx={{ marginBottom: 2 }}>
                <InputLabel>Theme</InputLabel>
                <Select value={theme} onChange={handleThemeChange} label="Theme">
                  <MenuItem value="light">Light Mode</MenuItem>
                  <MenuItem value="dark">Dark Mode</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth sx={{ marginBottom: 2 }}>
                <InputLabel>Font Size</InputLabel>
                <Select value={fontSize} onChange={handleFontSizeChange} label="Font Size">
                  <MenuItem value="small">Small</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="large">Large</MenuItem>
                </Select>
              </FormControl>
            </CardContent>
          </Card>
        </Grid>

        {/* Language & Region Settings */}
        <Grid item xs={12} sm={6}>
          <Card variant="outlined" sx={{ padding: 2 }}>
            <CardContent>
              <Typography variant="h5" color="secondary" gutterBottom>
                Language & Region
              </Typography>
              <FormControl fullWidth sx={{ marginBottom: 2 }}>
                <InputLabel>Preferred Language</InputLabel>
                <Select value={language} onChange={handleLanguageChange} label="Preferred Language">
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="es">Spanish</MenuItem>
                  <MenuItem value="fr">French</MenuItem>
                  <MenuItem value="de">German</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth sx={{ marginBottom: 2 }}>
                <InputLabel>Country</InputLabel>
                <Select value={currency} onChange={handleCurrencyChange} label="Currency">
                  <MenuItem value="PAK">Pakistan</MenuItem>
                  <MenuItem value="INDIA">INDIA</MenuItem>
                  <MenuItem value="GERMANY">GERMANY</MenuItem>
                  <MenuItem value="USA">USA</MenuItem>
                </Select>
              </FormControl>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Save Changes Button */}
      <Box sx={{ marginTop: 2 }}>
        <Button variant="contained" color="primary" size="large" fullWidth>
          Save Changes
        </Button>
      </Box>
    </Container>
  );
};

export default SettingsPage;
