import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: (email: string) => {
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        },
        message: "Invalid email address",
      },
    },
    age: {
      type: Number,
      required: true,
    },
    class: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const Student = mongoose.model("Student", studentSchema);
