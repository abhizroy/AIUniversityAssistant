import { useEffect, useState } from "react";

import {
    addStudent,
    updateStudent
} from "../../services/studentService";

import "./StudentModal.css";

function StudentModal({

    open,

    onClose,

    student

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

                name: student.name || "",

                email: student.email || "",

                course: student.course || "",

                year: student.year || "",

                roll_number: student.roll_number || ""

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

    }, [student]);



    if (!open) return null;



    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    };



    const handleSubmit = async () => {

        try {

            if (student) {

                await updateStudent(

                    student._id || student.id,

                    formData

                );

            }

            else {

                await addStudent(formData);

            }

            onClose();

        }

        catch (error) {

            console.error(error);

            alert("Something went wrong.");

        }

    };



    return (

        <div className="modal-overlay">

            <div className="student-modal">

                <h2>

                    {student ? "Update Student" : "Add Student"}

                </h2>



                <input

                    name="name"

                    placeholder="Student Name"

                    value={formData.name}

                    onChange={handleChange}

                />



                <input

                    name="email"

                    placeholder="Student Email"

                    value={formData.email}

                    onChange={handleChange}

                />



                <input

                    name="course"

                    placeholder="Course"

                    value={formData.course}

                    onChange={handleChange}

                />



                <input

                    name="year"

                    placeholder="Year (2026-2030)"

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

                        className="cancel-btn"

                        onClick={onClose}

                    >

                        Cancel

                    </button>



                    <button

                        className="save-btn"

                        onClick={handleSubmit}

                    >

                        {

                            student

                                ? "Update Student"

                                : "Add Student"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}

export default StudentModal;