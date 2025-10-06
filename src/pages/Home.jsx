import React, { useState } from "react";
import {
  Box, Paper, Typography, List, ListItem, ListItemText, TextField, Button, Stack, Grid,
} from "@mui/material";
import { useTitle } from "../context/TitleContext.jsx";


export default function Home() {
  const [name, setName] = useState("");
  const { updateTitle } = useTitle();

  return (
    <Box sx={{ p: 2 }}>
      {/* Highlights Section */}
      <Paper
        sx={{
          p: 2,
          borderRadius: 2,
          mb: 3,
          bgcolor: "background.paper",
          width: "100%",
          boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
        }}
      >
        <Typography variant="h6" fontWeight="bold" color="#1a237e" mb={1}>
          Highlights
        </Typography>

        <Typography variant="subtitle1" sx={{ color: "#d35400", mb: 1 }}>
          Remember to live out our values
        </Typography>
        <List dense>
          <ListItem sx={{ py: 0 }}>
            <ListItemText primary="1. Relentless Learning and Growth" />
          </ListItem>
          <ListItem sx={{ py: 0 }}>
            <ListItemText primary="2. Creative Problem Solving" />
          </ListItem>
          <ListItem sx={{ py: 0 }}>
            <ListItemText primary="3. Curiosity-Driven Exploration" />
          </ListItem>
        </List>

        <Typography variant="subtitle1" sx={{ color: "#d35400", mt: 2, mb: 1 }}>
          Upcoming Events
        </Typography>
        <List dense>
          <ListItem sx={{ py: 0 }}>
            <ListItemText primary="• Feb 7: Employee Hack-a-ston" />
          </ListItem>
          <ListItem sx={{ py: 0 }}>
            <ListItemText primary="• Mar 7: Food Bank Volunteering" />
          </ListItem>
          <ListItem sx={{ py: 0 }}>
            <ListItemText primary="• Apr 4: Company Retreat" />
          </ListItem>
        </List>
      </Paper>

      {/* Latest Event Section */}
      <Paper
        sx={{
          p: 2,
          borderRadius: 2,
          mb: 3,
          bgcolor: "background.paper",
          width: "100%",
          boxShadow: "0px 2px 6px rgba(0,0,0,0.2)",
        }}
      >
        <Typography variant="h6" fontWeight="bold" color="#1a237e" mb={1}>
          Latest Event
        </Typography>

        <Typography variant="body2" mb={1} color="text.primary">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis animi
          laudantium eos atque sed debitis eum deleniti cumque saepe aut
          voluptates, dolores commodi corporis quibusdam numquam perferendis.
        </Typography>

        {/* Small Thumbnails */}
        <Grid container spacing={2} justifyContent="center" alignItems="center">
          <Grid item>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1531297484001-80022131f5a1"
              alt="Event 1"
              sx={{
                width: 120,
                height: 80,
                borderRadius: 2,
                objectFit: "cover",
                mr: 1,
              }}
            />
          </Grid>
          <Grid item>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              alt="Event 2"
              sx={{
                width: 120,
                height: 80,
                borderRadius: 2,
                objectFit: "cover",
              }}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Input + Button */}
      <Box textAlign="center" mt={2}>
        <TextField
          label="Enter your name"
          variant="outlined"
          size="small"
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mr: 2, bgcolor: "#fff", borderRadius: 1 }}
        />
        <Button
          variant="contained"
          sx={{
            bgcolor: "#1976d2",
            "&:hover": { bgcolor: "#1565c0" },
          }}
          onClick={() => updateTitle(name)}
        >
          UPDATE HEADER
        </Button>
      </Box>
    </Box>
  );
}
