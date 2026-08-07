import api from "./api";


// ============================
// Get All Students
// ============================

export const getStudents = async () => {

    const response = await api.get("/students");

    return response.data;

};


// ============================
// Add Student
// ============================

export const addStudent = async (student) => {

    const response = await api.post(

        "/students",

        student

    );

    return response.data;

};


// ============================
// Update Student
// ============================

export const updateStudent = async (

    id,

    student

) => {

    const response = await api.put(

        `/students/${id}`,

        student

    );

    return response.data;

};


// ============================
// Update Assignments
// ============================

export const updateStudentAssignments = async (

    studentId,

    assignments

) => {

    const response = await api.put(

        `/students/${studentId}`,

        {

            assignments

        }

    );

    return response.data;

};


// ============================
// Update Attendance
// ============================

export const updateStudentAttendance = async (

    studentId,

    attendance

) => {

    const response = await api.put(

        `/students/${studentId}`,

        {

            attendance

        }

    );

    return response.data;

};


// ============================
// Delete Student
// ============================

export const deleteStudent = async (

    id

) => {

    const response = await api.delete(

        `/students/${id}`

    );

    return response.data;

};