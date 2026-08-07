import { useEffect, useState } from "react";

import {
    Search,
    Plus,
    Edit2,
    Trash2
} from "lucide-react";

import CourseModal from "../../components/CourseModal/CourseModal";

import {
    getStudents,
    deleteStudent
} from "../../services/courseService";

import "./Courses.css";

function Courses() {

    const [students, setStudents] = useState([]);

    const [filteredStudents, setFilteredStudents] = useState([]);

    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);

    const [selectedStudent, setSelectedStudent] = useState(null);



    // ===================================
    // Load Students
    // ===================================

    const loadStudents = async () => {

        try {

            const data = await getStudents();

            setStudents(data);

            setFilteredStudents(data);

        }

        catch (err) {

            console.log(err);

        }

    };



    useEffect(() => {

        loadStudents();

    }, []);



    // ===================================
    // Search
    // ===================================

    const handleSearch = (value) => {

        setSearch(value);

        const filtered = students.filter(student =>

            student.name.toLowerCase().includes(value.toLowerCase()) ||

            student.email.toLowerCase().includes(value.toLowerCase()) ||

            student.course.toLowerCase().includes(value.toLowerCase())

        );

        setFilteredStudents(filtered);

    };



    // ===================================
    // Add Student
    // ===================================

    const handleAddStudent = () => {

        setSelectedStudent(null);

        setOpenModal(true);

    };



    // ===================================
    // Edit Student
    // ===================================

    const handleUpdateStudent = (student) => {

        setSelectedStudent(student);

        setOpenModal(true);

    };



    // ===================================
    // Delete Student
    // ===================================

    const handleDeleteStudent = async (id) => {

        if (!window.confirm("Delete this student?"))

            return;

        try {

            await deleteStudent(id);

            loadStudents();

        }

        catch (err) {

            console.log(err);

        }

    };



    return (

        <div className="courses-page">

            <div className="courses-header">

                <div>

                    <h1>

                        Student Management

                    </h1>

                    <p>

                        Register and manage students.

                    </p>

                </div>

                <button

                    className="add-btn"

                    onClick={handleAddStudent}

                >

                    <Plus size={18} />

                    Add Student

                </button>

            </div>



            <div className="toolbar">

                <div className="search-box">

                    <Search size={18} />

                    <input

                        type="text"

                        placeholder="Search Student..."

                        value={search}

                        onChange={(e) =>

                            handleSearch(e.target.value)

                        }

                    />

                </div>

            </div>



            <div className="course-table">

                <table>

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Course</th>

                            <th>Roll Number</th>

                            <th>Academic Year</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredStudents.length > 0 ?

                                filteredStudents.map(student => (

                                    <tr key={student.id}>

                                        <td>

                                            {student.name}

                                        </td>

                                        <td>

                                            {student.email}

                                        </td>

                                        <td>

                                            {student.course}

                                        </td>

                                        <td>

                                            {student.roll_number}

                                        </td>

                                        <td>

                                            {student.year}

                                        </td>

                                        <td>

                                            <div className="action-buttons">

                                                <button

                                                    className="update-btn"

                                                    onClick={() =>

                                                        handleUpdateStudent(student)

                                                    }

                                                >

                                                    <Edit2 size={16} />

                                                </button>

                                                <button

                                                    className="delete-btn"

                                                    onClick={() =>

                                                        handleDeleteStudent(student.id)

                                                    }

                                                >

                                                    <Trash2 size={16} />

                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))

                                :

                                <tr>

                                    <td

                                        colSpan="6"

                                        style={{

                                            textAlign: "center",

                                            padding: "40px"

                                        }}

                                    >

                                        No Students Found

                                    </td>

                                </tr>

                        }

                    </tbody>

                </table>

            </div>



            <CourseModal

                open={openModal}

                onClose={() => {

                    setOpenModal(false);

                    loadStudents();

                }}

                student={selectedStudent}

                refreshStudents={loadStudents}

            />

        </div>

    );

}

export default Courses;