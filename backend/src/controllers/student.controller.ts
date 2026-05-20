import { Request, Response } from "express";
import { Student } from "../models/student.model";

// GET all students
export const getStudents = async (req: Request, res: Response) => {
  const students = await Student.find();
  res.json(students);
};
// CREATE student
export const createStudent = async (req: Request, res: Response) => {
  try {
    // check email first
    const existingStudent = await Student.findOne({
      email: req.body.email,
    });
    if (existingStudent) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }
    // create student
    const newStudent = await Student.create(req.body);
    res.status(201).json({
      message: "Student created successfully",
      student: newStudent,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error,
    });
  }
};
// GET student by id
export const getStudentById = async (req: Request, res: Response) => {
  const student = await Student.findById(req.params.id);
  res.json(student);
};
// UPDATE student
export const updateStudent = async (req: Request, res: Response) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
  });
  res.json({
    message: "Student updated successfully",
    student,
  });
};
// DELETE student
export const deleteStudent = async (req: Request, res: Response) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Student deleted successfully" });
};
