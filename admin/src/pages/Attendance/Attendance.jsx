import { useEffect, useState } from "react";
import { Search, Edit2 } from "lucide-react";

import AttendanceModal from "../../components/AttendanceModal/AttendanceModal";

import { getAttendance } from "../../services/attendanceService";

import "./Attendance.css";

function Attendance() {

    const [students, setStudents] = useState([]);

    const [filteredStudents, setFilteredStudents] = useState([]);

    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);

    const [selectedStudent, setSelectedStudent] = useState(null);

    // ===========================
    // Load Attendance
    // ===========================

    const loadStudents = async () => {

        try {

            const data = await getAttendance();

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

    // ===========================
    // Search
    // ===========================

    const handleSearch = (value) => {

        setSearch(value);

        const filtered = students.filter(student =>

            student.name.toLowerCase().includes(value.toLowerCase()) ||

            student.course.toLowerCase().includes(value.toLowerCase())

        );

        setFilteredStudents(filtered);

    };

    // ===========================
    // Attendance Status
    // ===========================

    const getStatus = (attendance = 0) => {

        if (attendance >= 90) return "Excellent";

        if (attendance >= 75) return "Good";

        if (attendance >= 65) return "Average";

        return "Critical";

    };

    return (

        <div className="attendance-page">

            <div className="attendance-header">

                <div>

                    <h1>Attendance Management</h1>

                    <p>Update Student Attendance</p>

                </div>

            </div>

            <div className="toolbar">

                <div className="search-box">

                    <Search size={18} />

                    <input

                        placeholder="Search Student..."

                        value={search}

                        onChange={(e) => handleSearch(e.target.value)}

                    />

                </div>

            </div>

            <div className="attendance-table">

                <table>

                    <thead>

                        <tr>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Course</th>

                            <th>Attendance</th>

                            <th>Status</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filteredStudents.map(student => (

                                <tr key={student.id}>

                                    <td>{student.name}</td>

                                    <td>{student.email}</td>

                                    <td>{student.course}</td>

                                    <td>{student.attendance ?? 0}%</td>

                                    <td>

                                        <span

                                            className={`status ${getStatus(student.attendance ?? 0).toLowerCase()}`}

                                        >

                                            {getStatus(student.attendance ?? 0)}

                                        </span>

                                    </td>

                                    <td>

                                        <button

                                            className="update-btn"

                                            onClick={() => {

                                                setSelectedStudent(student);

                                                setOpenModal(true);

                                            }}

                                        >

                                            <Edit2 size={17} />

                                            Update

                                        </button>

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            <AttendanceModal

                open={openModal}

                student={selectedStudent}

                onClose={() => {

                    setOpenModal(false);

                    loadStudents();

                }}

            />

        </div>

    );

}

export default Attendance;