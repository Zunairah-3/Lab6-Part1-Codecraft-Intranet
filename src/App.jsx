import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import EmployeeManagement from "./pages/EmployeeManagement.jsx";
import { ThemeProvider, createTheme, CssBaseline, Box } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#d35400" },
    background: {
      default: "#3b3b3b",   // ✅ softer neutral dark gray
      paper: "#f2f2f2",     // ✅ slightly lighter for contrast
    },
  },
  typography: {
    fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header />
      <Box sx={{ minHeight: "100vh", px: { xs: 2, sm: 6, md: 10 }, py: 2 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/employees" element={<EmployeeManagement />} />
        </Routes>
      </Box>
      <Footer />
    </ThemeProvider>
  );
}
