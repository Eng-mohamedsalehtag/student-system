import axios from "axios";
import type { StudentType } from "../types/student";

const API = "http://localhost:5000/students";

export const getStudentsAPI = async () => {
  const response = await axios.get(API);

  return response.data;
};

export const getStudentAPI = async (id: string) => {
  const response = await axios.get(`${API}/${id}`);

  return response.data;
};

export const createStudentAPI = async (
  student: Omit<StudentType, "_id">,
) => {
  const response = await axios.post(API, student);

  return response.data.student;
};

export const updateStudentAPI = async (id: string, student: StudentType) => {
  const { name, email, age, class: studentClass } = student;
  const response = await axios.put(`${API}/${id}`, {
    name,
    email,
    age,
    class: studentClass,
  });

  return response.data.student;
};

export const deleteStudentAPI = async (id: string) => {
  const response = await axios.delete(`${API}/${id}`);

  return response.data;
};
