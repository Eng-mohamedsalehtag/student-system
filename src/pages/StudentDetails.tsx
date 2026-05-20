import { Box, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import { useStudents } from "../context/StudentContext";
export default function StudentDetails() {
  const { id } = useParams();
  const { students } = useStudents();
  const student = students.find((student) => student._id === (id as string));
  return (
    <Box>
      <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
        Student Details
      </Typography>
      <Typography variant="body1" component="p" sx={{ mb: 2 }}>
        Name: {student?.name}
      </Typography>
      <Typography variant="body1" component="p" sx={{ mb: 2 }}>
        Email: {student?.email}
      </Typography>
      <Typography variant="body1" component="p" sx={{ mb: 2 }}>
        Age: {student?.age}
      </Typography>
      <Typography variant="body1" component="p" sx={{ mb: 2 }}>
        Class: {student?.class}
      </Typography>
    </Box>
  );
}
