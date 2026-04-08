import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function EventsPage({ user, onLogout }) {
    const [events, setEvents] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        const res = await api.get('/api/events');
        setEvents(res.data);
    };

    const fetchShowsForEvent = async (event) => {
        const eventId = event.id || event._id;
        if (!eventId) {
            alert("Error: Event ID not found!");
            return;
        }
        navigate(`/events/${eventId}/shows`);
    };

    return (
        <Container className="py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="display-6 fw-bold">🎟️ Upcoming Events</h1>
                <div className="d-flex align-items-center gap-3">
                    <span className="me-3">Welcome, {user?.full_name}</span>

                    {/* Admin / Eventer Button - Visible only for admin and eventer */}
                    {(user?.role === "admin" || user?.role === "eventer") && (
                        <Button
                            variant="warning"
                            size="sm"
                            onClick={() => navigate('/admin')}
                        >
                            New Event / Venue
                        </Button>
                    )}

                    <Button variant="outline-danger" size="sm" onClick={onLogout}>
                        Logout
                    </Button>
                </div>
            </div>

            <Row>
                {events.map((event) => (
                    <Col md={4} key={event.id || event._id} className="mb-4">
                        <Card className="h-100 shadow-sm">
                            <Card.Body>
                                <Badge bg="primary" className="mb-2">{event.category?.toUpperCase()}</Badge>
                                <Card.Title>{event.title}</Card.Title>
                                <Card.Text className="text-muted small">
                                    {event.description?.substring(0, 100)}...
                                </Card.Text>
                                <Button
                                    variant="primary"
                                    className="w-100 mt-3"
                                    onClick={() => fetchShowsForEvent(event)}
                                >
                                    View Shows
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}