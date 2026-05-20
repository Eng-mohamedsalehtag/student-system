import { Box, Container, Stack, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 5,
        py: 3,
        backgroundColor: "primary.main",
        color: "white",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{
            xs: "column",
            sm: "row",
          }}
          sx={{ justifyContent: "space-between", alignItems: "center" }}
          spacing={1}
        >
          <Typography variant="body1">
            © {new Date().getFullYear()} Student Management System
          </Typography>

          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            Built with React + MUI
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
