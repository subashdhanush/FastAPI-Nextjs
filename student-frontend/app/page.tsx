
"use client";

import { useEffect, useState } from "react";

import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

export default function Home() {

  const [students, setStudents] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
  });

  const [editId, setEditId] = useState(null);

  const [message, setMessage] = useState("");

  // GET STUDENTS
  const fetchStudents = async () => {

    try {

      const response = await getStudents();

      setStudents(response.data);

    } catch (error) {

      console.log(error);
      setMessage("Unable to load students");

    }

  };

  useEffect(() => {
    fetchStudents();
  }, []);


  // HANDLE INPUT
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  // CREATE / UPDATE STUDENT
  const handleSubmit = async (e) => {

    e.preventDefault();

    const data = {
      ...formData,
      age: Number(formData.age),
    };

    try {

      if (editId) {

        await updateStudent(editId, data);

        setMessage("Student updated successfully");

      } else {

        await createStudent(data);

        setMessage("Student created successfully");

      }

      setFormData({
        name: "",
        email: "",
        age: "",
        course: "",
      });

      setEditId(null);

      fetchStudents();

    } catch (error) {

      setMessage(
        error.response?.data?.detail || "Something went wrong"
      );

    }

  };


  // EDIT STUDENT
  const handleEdit = (student) => {

    setFormData({
      name: student.name,
      email: student.email,
      age: student.age,
      course: student.course,
    });

    setEditId(student.id);

    setMessage("");

  };


  // DELETE STUDENT
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {

      await deleteStudent(id);

      setMessage("Student deleted successfully");

      fetchStudents();

    } catch (error) {

      setMessage("Unable to delete student");

    }

  };


  // FRONTEND DESIGN
  return (

    <div className="container mt-5">

      <h2 className="text-center mb-4">
        Student Management System
      </h2>

      {message && (
        <div className="alert alert-info">
          {message}
        </div>
      )}

      {/* STUDENT FORM */}

      <div className="card shadow mb-4">

        <div className="card-header bg-primary text-white">

          <h5>
            {editId ? "Update Student" : "Add Student"}
          </h5>

        </div>

        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">

                <label>Name</label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="col-md-6 mb-3">

                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="col-md-6 mb-3">

                <label>Age</label>

                <input
                  type="number"
                  name="age"
                  className="form-control"
                  placeholder="Enter age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />

              </div>


              <div className="col-md-6 mb-3">

                <label>Course</label>

                <input
                  type="text"
                  name="course"
                  className="form-control"
                  placeholder="Enter course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>


            <button className="btn btn-success me-2" type="submit">

              {editId ? "Update Student" : "Save Student"}

            </button>


            {editId && (

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {

                  setEditId(null);

                  setFormData({
                    name: "",
                    email: "",
                    age: "",
                    course: "",
                  });

                }}
              >
                Cancel
              </button>

            )}

          </form>

        </div>

      </div>


      {/* STUDENT TABLE */}

      <div className="card shadow">

        <div className="card-header bg-dark text-white">

          <h5>Student List</h5>

        </div>

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead className="table-light">

                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>

              </thead>


              <tbody>

                {students.map((student) => (

                  <tr key={student.id}>

                    <td>{student.id}</td>

                    <td>{student.name}</td>

                    <td>{student.email}</td>

                    <td>{student.age}</td>

                    <td>{student.course}</td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(student)}
                      >
                        Edit
                      </button>


                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(student.id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

                {students.length === 0 && (

                  <tr>
                    <td colSpan="6" className="text-center">
                      No students found
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );

}
