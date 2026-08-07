import { useEffect, useState } from "react";

import { updateAttendance } from "../../services/attendanceService";

import "./AttendanceModal.css";

function AttendanceModal({

    open,

    onClose,

    student

}) {

    const [attendance, setAttendance] = useState(0);

    useEffect(() => {

        if (student) {

            setAttendance(student.attendance ?? 0);

        }

    }, [student]);

    if (!open) return null;

    const handleSave = async () => {

        try {

            await updateAttendance(

                student.id,

                Number(attendance)

            );

            onClose();

        }

        catch (error) {

            console.log(error);

            alert("Unable to update attendance.");

        }

    };

    return (

        <div className="modal-overlay">

            <div className="attendance-modal">

                <h2>

                    Update Attendance

                </h2>

                <label>

                    Student

                </label>

                <input

                    value={student?.name || ""}

                    disabled

                />

                <label>

                    Course

                </label>

                <input

                    value={student?.course || ""}

                    disabled

                />

                <label>

                    Attendance %

                </label>

                <input

                    type="number"

                    min="0"

                    max="100"

                    value={attendance}

                    onChange={(e) => setAttendance(e.target.value)}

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

                        onClick={handleSave}

                    >

                        Update Attendance

                    </button>

                </div>

            </div>

        </div>

    );

}

export default AttendanceModal;