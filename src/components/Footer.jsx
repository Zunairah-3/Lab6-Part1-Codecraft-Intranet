import { Box, Typography } from "@mui/material";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
   <Box
  component="footer"
  sx={{
    width: "100vw",
    ml: "calc(50% - 50vw)",
    bgcolor: "primary.main",
    color: "#fff",
    textAlign: "center",
    py: 2,
    mt: 4,   
  }}
>
      <Typography variant="body2">© {year}</Typography>
    </Box>
  );
}
