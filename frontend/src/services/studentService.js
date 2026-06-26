import axios from "axios";

const API = "http://localhost:5000/api/students";

export const getStudents = () =>
  axios.get(API);

export const addStudent = (data) =>
  axios.post(API, data);

export const updateAttendance = (id, attendance) =>
  axios.put(`${API}/${id}`, { attendance });

export const deleteStudent = (id) =>
  axios.delete(`${API}/${id}`);
