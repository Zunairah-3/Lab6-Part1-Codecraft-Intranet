import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Box } from "@mui/material";
import { Link } from "react-router-dom";
import { useTitle } from "../context/TitleContext.jsx";

const Header = () => {
  const { title } = useTitle(); 

  return (
    <AppBar
      position="static"
      color="primary"
      elevation={2}
      sx={{
        width: "100vw",
        left: 0,
        right: 0,
        top: 0,
        borderRadius: 0,
        margin: 0,
        padding: 0,
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          px: { xs: 2, sm: 4 },
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          {title} {/* ✅ dynamic title */}
        </Typography>
        <Box>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/employees">
            Employee Management
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
