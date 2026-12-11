import axios from "axios";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/students/`;

const api = axios.create({
  baseURL: API_URL,
});

// Get all students
export const getStudents = () => {
  return api.get("/");
};

// Create student
export const createStudent = (data) => {
  return api.post("/", data);
};

// Update student
export const updateStudent = (id, data) => {
  return api.put(`/${id}`, data);
};

// Delete student
export const deleteStudent = (id) => {
  return api.delete(`/${id}`);
};