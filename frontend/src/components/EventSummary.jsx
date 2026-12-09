function EventSummary({ counts }) {

    return (
        <div className="summary-container">

            <h2>Event-wise Participant Count</h2>

            <div className="summary-list">

                {counts.length === 0 ? (

                    <p>No event registrations available</p>

                ) : (

                    counts.map((event, index) => (

                        <div className="summary-card" key={index}>

                            <h3>{event.event_name}</h3>

                            <p>
                                Total Participants:
                                <strong> {event.total_participants}</strong>
                            </p>

                        </div>

                    ))

                )}

            </div>
        </div>
    );
}

export default EventSummary;