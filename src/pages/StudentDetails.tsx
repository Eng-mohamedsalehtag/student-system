import {
  Avatar,
  Box,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import SchoolIcon from "@mui/icons-material/School";
import CakeIcon from "@mui/icons-material/Cake";

import { useParams } from "react-router-dom";
import { useStudents } from "../context/StudentContext";

export default function StudentDetails() {
  const { id } = useParams();

  const { students } = useStudents();

  const student = students.find((student) => student._id === id);

  if (!student) {
    return <Typography variant="h5">Student not found</Typography>;
  }

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 5,
      }}
    >
      <Card
        sx={{
          width: 450,
          borderRadius: 4,
          boxShadow: 5,
          p: 2,
        }}
      >
        <CardContent>
          {/* Header */}
          <Stack sx={{ alignItems: "center", spacing: 2, mb: 3 }}>
            <Avatar
              sx={{
                width: 90,
                height: 90,
                fontSize: 32,
              }}
            >
              {student.name.charAt(0)}
            </Avatar>

            <Box sx={{ textAlign: "center" }}>
              <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                {student.name}
              </Typography>

              <Typography variant="body1" color="text.secondary">
                Student Profile
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ mb: 3 }} />

          {/* Details */}
          <Stack spacing={3}>
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <EmailIcon color="primary" />

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Email
                </Typography>

                <Typography variant="body1">{student.email}</Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <CakeIcon color="primary" />

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Age
                </Typography>

                <Typography variant="body1">{student.age}</Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <SchoolIcon color="primary" />

              <Box>
                <Typography variant="body2" color="text.secondary">
                  Class
                </Typography>

                <Typography variant="body1">{student.class}</Typography>
              </Box>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
