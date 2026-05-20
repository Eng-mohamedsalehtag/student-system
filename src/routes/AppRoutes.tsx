import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Students from "../pages/StudentTable";
import AddStudent from "../pages/AddStudent";
import StudentDetails from "../pages/StudentDetails";
import EditStudent from "../pages/EditStudent";
import MainLayout from "../layouts/MainLayout";

export default function AppRoutes() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/students" element={<Students />} />

        <Route path="/students/add" element={<AddStudent />} />

        <Route path="/students/:id" element={<StudentDetails />} />
        <Route path="/students/edit/:id" element={<EditStudent />} />
      </Routes>
    </MainLayout>
  );
}
