import type { StudentType } from "../types/student";
import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";

import { data } from "../utils/data";

interface StudentContextType {
  students: StudentType[];
  addStudent: (student: Omit<StudentType, "id">) => void;
  deleteStudent: (id: number) => void;
  editStudent: (id: number, student: StudentType) => void;
}

const StudentContext = createContext<StudentContextType | undefined>(undefined);

export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<StudentType[]>(data);

  // ➕ Add Student
  function addStudent(student: Omit<StudentType, "id">) {
    const newStudent: StudentType = {
      id: students[students.length - 1].id + 1, // unique id
      ...student,
    };

    setStudents((prev) => [...prev, newStudent]);
  }

  // ❌ Delete Student
  function deleteStudent(id: number) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }
  // ✏️ Edit Student
  function editStudent(id: number, student: StudentType) {
    setStudents((prev) => prev.map((s) => (s.id === id ? student : s)));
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

// 🔥 Custom Hook
export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error("useStudents must be used within StudentProvider");
  }

  return context;
}
