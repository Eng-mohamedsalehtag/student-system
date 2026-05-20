import {
  Box,
  Typography,
  Button,
  Stack,
  Card,
  CardContent,
} from "@mui/material";

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: "center",
          py: 8,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            mb: 2,
          }}
          gutterBottom
        >
          Student Management System
        </Typography>

        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ maxWidth: 700, mx: "auto", mb: 4 }}
        >
          A modern web application for managing student records, viewing
          details, and organizing student information efficiently.
        </Typography>

        <Stack direction="row" spacing={2} sx={{ justifyContent: "center" }}>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/students"
          >
            View Students
          </Button>

          <Button
            variant="outlined"
            size="large"
            component={Link}
            to="/students/add"
          >
            Add Student
          </Button>
        </Stack>
      </Box>

      {/* Features Section */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(3, 1fr)",
          },
          gap: 3,
          mt: 5,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Student Table
            </Typography>

            <Typography color="text.secondary">
              View all students in a responsive and organized table interface.
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Add Students
            </Typography>

            <Typography color="text.secondary">
              Easily create and manage new student records.
            </Typography>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              Student Details
            </Typography>

            <Typography color="text.secondary">
              Access detailed information for each individual student.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
