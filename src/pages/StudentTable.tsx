// import { data } from "../utils/data";
import { Link, useNavigate } from "react-router-dom";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Button,
  Stack,
  TextField,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from "react";

import { useStudents } from "../context/StudentContext";
import { useEffect } from "react";

function StudentTable() {
  const [search, setSearch] = useState("");
  const { students, deleteStudent } = useStudents();
  const navigate = useNavigate();
  useEffect(() => {
    if (students.length === 5) {
      alert("You have reached the maximum number of students");
    }
  }, [students]);

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()) ||
      student.age.toString().includes(search) ||
      student.class.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
        Students List
      </Typography>

      <TextField
        label="Search Student"
        variant="outlined"
        fullWidth
        sx={{ mb: 3 }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>

              <TableCell>Name</TableCell>

              <TableCell>Age</TableCell>

              <TableCell>Department</TableCell>

              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredStudents.map((student) => (
              <TableRow key={student._id}>
                <TableCell>{student._id.slice(-6)}</TableCell>

                <TableCell>{student.name}</TableCell>

                <TableCell>{student.age}</TableCell>

                <TableCell>{student.class}</TableCell>

                <TableCell align="center">
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => navigate(`/students/${student._id}`)}
                    >
                      View
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => navigate(`/students/edit/${student._id}`)}
                    >
                      Edit
                    </Button>
                    <Button
                      startIcon={<DeleteIcon />}
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => deleteStudent(student._id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Button
        variant="contained"
        size="large"
        component={Link}
        to="/students/add"
        sx={{
          mt: 2,
        }}
      >
        Add Student
      </Button>
    </>
  );
}

export default StudentTable;
