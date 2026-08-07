import { useEffect, useState } from "react";
import { Search, Edit2, Trash2, Eye } from "lucide-react";

import AssignmentModal from "../../components/AssignmentModal/AssignmentModal";

import {
    getStudents,
    updateStudentAssignments
} from "../../services/studentService";

import "./Assignments.css";

function Assignments() {

    const [records, setRecords] = useState([]);

    const [filteredRecords, setFilteredRecords] = useState([]);

    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);

    const [selectedStudent, setSelectedStudent] = useState(null);

    const [expandedId, setExpandedId] = useState(null);

    // ==========================================
    // Load Students
    // ==========================================

    const loadStudents = async () => {

        try {

            const data = await getStudents();

            setRecords(data);

            setFilteredRecords(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {

        loadStudents();

    }, []);

    // ==========================================
    // Search
    // ==========================================

    const handleSearch = (value) => {

        setSearch(value);

        const filtered = records.filter(

            (student) =>

                student.name.toLowerCase().includes(value.toLowerCase()) ||

                student.course.toLowerCase().includes(value.toLowerCase())

        );

        setFilteredRecords(filtered);

    };

    // ==========================================
    // Delete Assignments
    // ==========================================

    const handleDelete = async (studentId) => {

        if (

            !window.confirm(

                "Delete all assignments of this student?"

            )

        ) return;

        try {

            await updateStudentAssignments(

                studentId,

                []

            );

            loadStudents();

        }

        catch (error) {

            console.log(error);

            alert("Unable to delete assignments.");

        }

    };

    return (

        <div className="assignments-page">

            <div className="assignments-header">

                <div>

                    <h1>Assignment Management</h1>

                    <p>

                        Manage Student Assignments

                    </p>

                </div>

            </div>

            <div className="toolbar">

                <div className="search-box">

                    <Search size={18} />

                    <input

                        placeholder="Search Student..."

                        value={search}

                        onChange={(e) =>

                            handleSearch(e.target.value)

                        }

                    />

                </div>

            </div>

            <div className="assignment-table">

                <table>

                    <thead>

                        <tr>

                            <th>Student</th>

                            <th>Email</th>

                            <th>Course</th>

                            <th>Assignments</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredRecords.map((student) => (

                                <>

                                    <tr key={student.id}>

                                        <td>{student.name}</td>

                                        <td>{student.email}</td>

                                        <td>{student.course}</td>

                                        <td>

                                            {

                                                student.assignments?.length || 0

                                            } Assignments

                                        </td>

                                        <td>

                                            <div className="action-buttons">

                                                <button

                                                    className="view-btn"

                                                    onClick={() =>

                                                        setExpandedId(

                                                            expandedId === student.id

                                                                ? null

                                                                : student.id

                                                        )

                                                    }

                                                >

                                                    <Eye size={16} />

                                                    View

                                                </button>

                                                <button

                                                    className="update-btn"

                                                    onClick={() => {

                                                        setSelectedStudent(student);

                                                        setOpenModal(true);

                                                    }}

                                                >

                                                    <Edit2 size={16} />

                                                    Update

                                                </button>

                                                <button

                                                    className="delete-btn"

                                                    onClick={() =>

                                                        handleDelete(student.id)

                                                    }

                                                >

                                                    <Trash2 size={16} />

                                                    Delete

                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                    {

                                        expandedId === student.id && (

                                            <tr className="assignment-list-row">

                                                <td colSpan="5">

                                                    <div className="assignment-list">

                                                        {

                                                            student.assignments?.length === 0

                                                                ?

                                                                <p>No Assignments</p>

                                                                :

                                                                student.assignments.map(

                                                                    (

                                                                        assignment,

                                                                        index

                                                                    ) => (

                                                                        <div key={index}>

                                                                            • {assignment}

                                                                        </div>

                                                                    )

                                                                )

                                                        }

                                                    </div>

                                                </td>

                                            </tr>

                                        )

                                    }

                                </>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            <AssignmentModal

                open={openModal}

                student={selectedStudent}

                onClose={(refresh = false) => {

                    setOpenModal(false);

                    if (refresh) {

                        loadStudents();

                    }

                }}

            />

        </div>

    );

}

export default Assignments;