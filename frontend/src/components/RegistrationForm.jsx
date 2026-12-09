import { useEffect, useState } from "react";

function RegistrationForm({ onSubmit, editingData, onCancel }) {

    const [form, setForm] = useState({
        student_id: "",
        student_name: "",
        email: "",
        event_name: "",
        event_category: "Technical"
    });

    useEffect(() => {
        if (editingData) {
            setForm({
                student_id: editingData.student_id,
                student_name: editingData.student_name,
                email: editingData.email,
                event_name: editingData.event_name,
                event_category: editingData.event_category
            });
        } else {
            setForm({
                student_id: "",
                student_name: "",
                email: "",
                event_name: "",
                event_category: "Technical"
            });
        }
    }, [editingData]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <div className="form-container">

            <h2>
                {editingData ? "Update Registration" : "Student Registration"}
            </h2>

            <form onSubmit={handleSubmit}>

                <label>Student ID</label>
                <input
                    type="text"
                    name="student_id"
                    value={form.student_id}
                    onChange={handleChange}
                    required
                />

                <label>Student Name</label>
                <input
                    type="text"
                    name="student_name"
                    value={form.student_name}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <label>Event Name</label>
                <input
                    type="text"
                    name="event_name"
                    value={form.event_name}
                    onChange={handleChange}
                    placeholder="Example: Hackathon"
                    required
                />

                <label>Event Category</label>
                <select
                    name="event_category"
                    value={form.event_category}
                    onChange={handleChange}
                >
                    <option value="Technical">Technical</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Sports">Sports</option>
                    <option value="Workshop">Workshop</option>
                </select>

                <button type="submit">
                    {editingData ? "Update Registration" : "Register"}
                </button>

                {editingData && (
                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>
                )}

            </form>
        </div>
    );
}

export default RegistrationForm;