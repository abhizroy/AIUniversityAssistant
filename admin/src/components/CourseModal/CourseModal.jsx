import { useEffect, useState } from "react";

import {
    addStudent,
    updateStudent
} from "../../services/courseService";

import "./CourseModal.css";

function CourseModal({

    open,
    onClose,
    student,
    refreshStudents

}) {

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        course: "",
        year: "",
        roll_number: ""

    });

    useEffect(() => {

        if (student) {

            setFormData({

                name: student.name,
                email: student.email,
                course: student.course,
                year: student.year,
                roll_number: student.roll_number

            });

        }

        else {

            setFormData({

                name: "",
                email: "",
                course: "",
                year: "",
                roll_number: ""

            });

        }

    }, [student, open]);



    if (!open) return null;



    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };



    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            if (student) {

                await updateStudent(

                    student.id,

                    formData

                );

            }

            else {

                await addStudent(formData);

            }

            await refreshStudents();

            onClose();

        }

        catch (err) {

            console.log(err);

            alert("Unable to save student.");

        }

    };



    return (

        <div className="modal-overlay">

            <div className="course-modal">

                <h2>

                    {

                        student

                            ? "Update Student"

                            : "Add Student"

                    }

                </h2>

                <form onSubmit={handleSubmit}>

                    <input

                        name="name"

                        placeholder="Student Name"

                        value={formData.name}

                        onChange={handleChange}

                    />

                    <input

                        name="email"

                        placeholder="Email"

                        value={formData.email}

                        onChange={handleChange}

                        disabled={student}

                    />

                    <input

                        name="course"

                        placeholder="Course"

                        value={formData.course}

                        onChange={handleChange}

                    />

                    <input

                        name="year"

                        placeholder="Academic Year"

                        value={formData.year}

                        onChange={handleChange}

                    />

                    <input

                        name="roll_number"

                        placeholder="Roll Number"

                        value={formData.roll_number}

                        onChange={handleChange}

                    />

                    <div className="modal-buttons">

                        <button

                            type="button"

                            className="cancel-btn"

                            onClick={onClose}

                        >

                            Cancel

                        </button>

                        <button

                            className="save-btn"

                            type="submit"

                        >

                            {

                                student

                                    ? "Update"

                                    : "Add Student"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default CourseModal;