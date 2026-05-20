import type { StudentType } from "../types/student";
import { Box, Button, Paper, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { useStudents } from "../context/StudentContext";
import { useNavigate } from "react-router-dom";

export default function AddStudent() {
  const navigate = useNavigate();
  const { addStudent } = useStudents();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Omit<StudentType, "_id">>();

  async function onSubmit(data: Omit<StudentType, "_id">) {
    await addStudent(data);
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
      <Typography
        variant="h4"
        sx={{
          mb: 3,
        }}
      >
        Add Student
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
          type="email"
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

        <Button type="submit" variant="contained" size="large">
          Add Student
        </Button>
      </Box>
    </Paper>
  );
}
