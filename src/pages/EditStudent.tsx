import { Box, Button, Paper, TextField, Typography } from "@mui/material";

import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import type { StudentType } from "../types/student";
import { useStudents } from "../context/StudentContext";

export default function EditStudent() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { students, editStudent } = useStudents();

  const student = students.find((s) => s.id === Number(id));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StudentType>({
    defaultValues: {
      id: student?.id,
      name: student?.name || "",
      email: student?.email || "",
      age: student?.age || 0,
      class: student?.class || "",
    },
  });

  function onSubmit(data: StudentType) {
    editStudent(Number(id), {
      id: Number(id),
      name: data.name || "",
      email: data.email || "",
      age: data.age || 0,
      class: data.class || "",
    });

    navigate("/students");
  }

  return (
    <Paper
      sx={{
        maxWidth: 500,
        mx: "auto",
        p: 4,
      }}
    >
      <Typography variant="h4" sx={{ mb: 3 }}>
        Edit Student
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <TextField
          label="Name"
          {...register("name", {
            required: "Name is required",
          })}
          error={!!errors.name}
          helperText={errors.name?.message}
        />

        <TextField
          label="Email"
          {...register("email", {
            required: "Email is required",
          })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

        <TextField
          label="Age"
          type="number"
          {...register("age", {
            required: "Age is required",
            valueAsNumber: true,
          })}
          error={!!errors.age}
          helperText={errors.age?.message}
        />

        <TextField
          label="Class"
          {...register("class", {
            required: "Class is required",
          })}
          error={!!errors.class}
          helperText={errors.class?.message}
        />

        <Button type="submit" variant="contained">
          Update Student
        </Button>
      </Box>
    </Paper>
  );
}
