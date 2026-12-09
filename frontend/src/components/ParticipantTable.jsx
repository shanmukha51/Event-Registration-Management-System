function ParticipantTable({ registrations, onEdit, onDelete }) {

    return (
        <div className="table-container">

            <h2>Registered Participants</h2>

            <div className="table-scroll">

                <table>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Student ID</th>
                            <th>Student Name</th>
                            <th>Email</th>
                            <th>Event Name</th>
                            <th>Category</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {registrations.length === 0 ? (

                            <tr>
                                <td colSpan="7">No registrations found</td>
                            </tr>

                        ) : (

                            registrations.map((student) => (

                                <tr key={student.id}>

                                    <td>{student.id}</td>
                                    <td>{student.student_id}</td>
                                    <td>{student.student_name}</td>
                                    <td>{student.email}</td>
                                    <td>{student.event_name}</td>
                                    <td>{student.event_category}</td>

                                    <td>
                                        <button
                                            className="edit-btn"
                                            onClick={() => onEdit(student)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => onDelete(student.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>
        </div>
    );
}

export default ParticipantTable;