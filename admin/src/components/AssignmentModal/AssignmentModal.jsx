import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { updateStudentAssignments } from "../../services/studentService";

import "./AssignmentModal.css";

function AssignmentModal({

    open,

    onClose,

    student

}) {

    const [assignments, setAssignments] = useState([]);

    const [assignmentInput, setAssignmentInput] = useState("");

    useEffect(() => {

        if (student) {

            setAssignments(student.assignments || []);

        } else {

            setAssignments([]);

        }

        setAssignmentInput("");

    }, [student, open]);

    if (!open || !student) return null;

    // ==========================================
    // Add Assignment
    // ==========================================

    const addAssignment = () => {

        const title = assignmentInput.trim();

        if (!title) return;

        if (assignments.includes(title)) {

            alert("Assignment already exists.");

            return;

        }

        setAssignments((prev) => [

            ...prev,

            title

        ]);

        setAssignmentInput("");

    };

    // ==========================================
    // Remove Assignment
    // ==========================================

    const removeAssignment = (index) => {

        setAssignments(

            assignments.filter((_, i) => i !== index)

        );

    };

    // ==========================================
    // Save to MongoDB
    // ==========================================

    const handleUpdate = async (e) => {

        e.preventDefault();

        try {

            await updateStudentAssignments(

                student.id,

                assignments

            );

            alert("Assignments Updated Successfully");

            onClose(true);

        }

        catch (error) {

            console.error(error);

            alert("Unable to update assignments.");

        }

    };

    return (

        <div className="modal-overlay">

            <div className="assignment-modal">

                <h2>

                    Update Assignments

                </h2>

                <form onSubmit={handleUpdate}>

                    <label>

                        Student Name

                    </label>

                    <input

                        value={student.name}

                        disabled

                    />

                    <label>

                        Email

                    </label>

                    <input

                        value={student.email}

                        disabled

                    />

                    <label>

                        Course

                    </label>

                    <input

                        value={student.course}

                        disabled

                    />

                    <label>

                        Add Assignment

                    </label>

                    <div className="assignment-input">

                        <input

                            type="text"

                            placeholder="Enter Assignment"

                            value={assignmentInput}

                            onChange={(e) =>

                                setAssignmentInput(

                                    e.target.value

                                )

                            }

                            onKeyDown={(e) => {

                                if (e.key === "Enter") {

                                    e.preventDefault();

                                    addAssignment();

                                }

                            }}

                        />

                        <button

                            type="button"

                            className="add-assignment-btn"

                            onClick={addAssignment}

                        >

                            <Plus size={18} />

                        </button>

                    </div>

                    <div className="assignment-preview">

                        {

                            assignments.length === 0

                                ?

                                (

                                    <p>

                                        No Assignments Added

                                    </p>

                                )

                                :

                                (

                                    assignments.map((item, index) => (

                                        <div

                                            key={index}

                                            className="assignment-chip"

                                        >

                                            <span>

                                                {item}

                                            </span>

                                            <button

                                                type="button"

                                                onClick={() =>

                                                    removeAssignment(index)

                                                }

                                            >

                                                <Trash2 size={16} />

                                            </button>

                                        </div>

                                    ))

                                )

                        }

                    </div>

                    <div className="modal-buttons">

                        <button

                            type="button"

                            className="cancel-btn"

                            onClick={() =>

                                onClose(false)

                            }

                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="save-btn"

                        >

                            Update Assignments

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default AssignmentModal;