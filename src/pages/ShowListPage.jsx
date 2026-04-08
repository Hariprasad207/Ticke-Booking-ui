import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import SeatSelectionPage from './SeatSelectionPage';

export default function ShowListPage({ user, onLogout }) {
    const { eventId } = useParams();
    const navigate = useNavigate();

    const [event, setEvent] = useState(null);
    const [shows, setShows] = useState([]);
    const [selectedShow, setSelectedShow] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, [eventId]);

    const fetchData = async () => {
        try {
            // Get event details
            const eventsRes = await api.get('/api/events');
            const currentEvent = eventsRes.data.find(e => String(e.id || e._id) === String(eventId));
            setEvent(currentEvent);

            // Get shows for this event
            const showsRes = await api.get(`/api/shows?event_id=${eventId}`);
            setShows(showsRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSelectSeats = (show) => {
        setSelectedShow(show);
    };

    if (loading) return <div className="text-center py-5"><Spinner animation="border" /></div>;

    return (
        <Container className="py-4">
            <Button variant="link" onClick={() => navigate('/events')} className="mb-3">
                ← Back to Events
            </Button>

            <h3 className="mb-4">Shows for <strong>{event?.title}</strong></h3>

            <Row>
                {shows.map((show) => (
                    <Col md={4} key={show.id || show._id} className="mb-4">
                        <Card className="shadow-sm">
                            <Card.Body>
                                <Card.Title>{new Date(show.show_time).toLocaleDateString('en-IN')}</Card.Title>
                                <p className="text-muted small">
                                    {new Date(show.show_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                                <p className="text-success fw-bold">₹{show.price_tiers?.standard} onwards</p>
                                <Button variant="success" className="w-100 mt-3" onClick={() => handleSelectSeats(show)}>
                                    Select Seats
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Seat grid appears below on the same page */}
            {selectedShow && (
                <>
                    <hr className="my-5" />
                    <h5 className="mb-3">Seat Selection - {new Date(selectedShow.show_time).toLocaleString('en-IN')}</h5>
                    <SeatSelectionPage
                        show={selectedShow}
                        onBack={() => setSelectedShow(null)}
                        onProceedToBook={(seats) => alert(`Selected ${seats.length} seats!`)}
                    />
                </>
            )}
        </Container>
    );
}