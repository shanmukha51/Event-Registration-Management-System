import { useEffect, useState } from "react";

import RegistrationForm from "./components/RegistrationForm";
import ParticipantTable from "./components/ParticipantTable";
import EventSummary from "./components/EventSummary";

import {
    getRegistrations,
    addRegistration,
    updateRegistration,
    deleteRegistration,
    getEventCounts
} from "./services/api";

import "./App.css";

function App() {

    const [registrations, setRegistrations] = useState([]);
    const [counts, setCounts] = useState([]);
    const [editingData, setEditingData] = useState(null);
    const [filter, setFilter] = useState("");
    const [message, setMessage] = useState("");

    // Load registrations and event counts
    const loadData = async () => {
        try {
            const [registrationResponse, countResponse] =
                await Promise.all([
                    getRegistrations(filter),
                    getEventCounts()
                ]);

            setRegistrations(registrationResponse.data);
            setCounts(countResponse.data);

        } catch (error) {
            setMessage("Unable to load data. Check the backend.");
        }
    };

    useEffect(() => {
        loadData();
    }, [filter]);

    // Add or update registration
    const handleSubmit = async (data) => {

        try {

            if (editingData) {

                await updateRegistration(editingData.id, data);
                setMessage("Registration updated successfully!");

            } else {

                await addRegistration(data);
                setMessage("Registration added successfully!");

            }

            setEditingData(null);
            await loadData();

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Unable to save registration"
            );
        }
    };

    // Select registration for editing
    const handleEdit = (student) => {
        setEditingData(student);
        window.scrollTo(0, 0);
    };

    // Delete registration
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete?")) {
            return;
        }

        try {

            await deleteRegistration(id);

            setMessage("Registration deleted successfully!");

            if (editingData?.id === id) {
                setEditingData(null);
            }

            await loadData();

        } catch (error) {

            setMessage("Unable to delete registration");

        }
    };

    return (

        <div className="app">

            <header>
                <h1>College Event Registration</h1>
                <p>Manage Student Event Registrations</p>
            </header>

            <main>

                {message && (
                    <div className="message">
                        {message}
                        <button onClick={() => setMessage("")}>
                            ×
                        </button>
                    </div>
                )}

                <RegistrationForm
                    onSubmit={handleSubmit}
                    editingData={editingData}
                    onCancel={() => setEditingData(null)}
                />

                <EventSummary counts={counts} />

                <div className="filter-container">

                    <h2>Filter Participants</h2>

                    <input
                        type="text"
                        placeholder="Search by event name"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    />

                    <button onClick={() => setFilter("")}>
                        Clear Filter
                    </button>

                </div>

                <ParticipantTable
                    registrations={registrations}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

            </main>

            <footer>
                <p>Event Registration Management System</p>
            </footer>

        </div>

    );
}

export default App;