import type { StudentType } from "../types/student";
import type { ReactNode } from "react";

import { createContext, useContext, useEffect, useState } from "react";

import {
  getStudentsAPI,
  createStudentAPI,
  deleteStudentAPI,
  updateStudentAPI,
} from "../services/student.service";

interface StudentContextType {
  students: StudentType[];

  addStudent: (student: Omit<StudentType, "_id">) => Promise<void>;

  deleteStudent: (id: string) => Promise<void>;

  editStudent: (student: StudentType) => Promise<void>;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<StudentType[]>([]);

  // =========================
  // GET STUDENTS
  // =========================

  async function fetchStudents() {
    try {
      const data = await getStudentsAPI();

      setStudents(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  // =========================
  // ADD STUDENT
  // =========================

  async function addStudent(student: Omit<StudentType, "_id">) {
    try {
      const newStudent = await createStudentAPI(student);

      setStudents((prev) => [...prev, newStudent]);
    } catch (error) {
      console.log(error);
    }
  }

  // =========================
  // DELETE STUDENT
  // =========================

  async function deleteStudent(id: string) {
    try {
      await deleteStudentAPI(id);

      setStudents((prev) => prev.filter((student) => student._id !== id));
    } catch (error) {
      console.log(error);
    }
  }

  // =========================
  // EDIT STUDENT
  // =========================

  async function editStudent(student: StudentType) {
    try {
      const updatedStudent = await updateStudentAPI(student._id, student);

      setStudents((prev) =>
        prev.map((s) => (s._id === updatedStudent._id ? updatedStudent : s)),
      );
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        deleteStudent,
        editStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

// =========================
// CUSTOM HOOK
// =========================

export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error("useStudents must be used within StudentProvider");
  }

  return context;
}
