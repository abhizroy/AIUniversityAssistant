import api from "./api";

// ==============================
// GET ALL STUDENTS
// ==============================

export const getStudents = async () => {
    const response = await api.get("/students");
    return response.data;
};

// ==============================
// ADD STUDENT
// ==============================

export const addStudent = async (student) => {
    const response = await api.post("/students", student);
    return response.data;
};

// ==============================
// UPDATE STUDENT
// ==============================

export const updateStudent = async (id, student) => {
    const response = await api.put(`/students/${id}`, student);
    return response.data;
};

// ==============================
// DELETE STUDENT
// ==============================

export const deleteStudent = async (id) => {
    const response = await api.delete(`/students/${id}`);
    return response.data;
};