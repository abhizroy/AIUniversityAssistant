import { Search, Plus, Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

import StudentModal from "../../components/StudentModal/StudentModal";

import {
    getStudents,
    deleteStudent
} from "../../services/studentService";

import "./Students.css";

function Students() {

    const [students, setStudents] = useState([]);

    const [filteredStudents, setFilteredStudents] = useState([]);

    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);

    const [selectedStudent, setSelectedStudent] = useState(null);


    // ============================
    // Load Students
    // ============================

    const loadStudents = async () => {

        try {

            const data = await getStudents();

            setStudents(data);

            setFilteredStudents(data);

        }

        catch (error) {

            console.log(error);

        }

    };


    useEffect(() => {

        loadStudents();

    }, []);


    // ============================
    // Search
    // ============================

    const handleSearch = (value) => {

        setSearch(value);

        const filtered = students.filter(student =>

            student.name.toLowerCase().includes(value.toLowerCase()) ||

            student.email.toLowerCase().includes(value.toLowerCase())

        );

        setFilteredStudents(filtered);

    };


    // ============================
    // Delete Student
    // ============================

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this student?"))

            return;

        await deleteStudent(id);

        loadStudents();

    };


    // ============================
    // Edit Student
    // ============================

    const handleEdit = (student) => {

        setSelectedStudent(student);

        setOpenModal(true);

    };


    return (

        <div className="students-page">

            <div className="students-header">

                <h1>Students</h1>

                <button

                    onClick={() => {

                        setSelectedStudent(null);

                        setOpenModal(true);

                    }}

                >

                    <Plus size={18} />

                    Add Student

                </button>

            </div>

            <div className="toolbar">

                <div className="search-box">

                    <Search size={18} />

                    <input

                        value={search}

                        onChange={(e) => handleSearch(e.target.value)}

                        placeholder="Search Student..."

                    />

                </div>

            </div>

            <table>

                <thead>

                    <tr>

                        <th>Name</th>

                        <th>Email</th>

                        <th>Course</th>

                        <th>Year</th>

                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        filteredStudents.map(student => (

                            <tr key={student._id || student.id}>

                                <td>{student.name}</td>

                                <td>{student.email}</td>

                                <td>{student.course}</td>

                                <td>{student.year}</td>

                                <td>

                                    <button

                                        className="edit-btn"

                                        onClick={() => handleEdit(student)}

                                    >

                                        <Pencil size={17} />

                                    </button>

                                    <button

                                        className="delete-btn"

                                        onClick={() => handleDelete(student._id || student.id)}

                                    >

                                        <Trash2 size={17} />

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

            <StudentModal

                open={openModal}

                onClose={() => {

                    setOpenModal(false);

                    loadStudents();

                }}

                student={selectedStudent}

            />

        </div>

    );

}

export default Students;