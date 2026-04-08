import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function SeatSelectionPage({ show, onBack }) {
    const [seats, setSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (show?.id) fetchSeats();
    }, [show]);

    const fetchSeats = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.get(`/api/shows/${show.id}/seats`);
            setSeats(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to load seats");
        } finally {
            setLoading(false);
        }
    };

    const toggleSeat = (seat) => {
        if (seat.status !== 'available') return;

        const seatId = String(seat.id || seat._id);

        setSelectedSeats(prev => {
            const exists = prev.find(s => String(s.id || s._id) === seatId);
            if (exists) {
                return prev.filter(s => String(s.id || s._id) !== seatId);
            } else {
                return [...prev, seat];
            }
        });
    };

    const isSelected = (seat) => {
        const seatId = String(seat.id || seat._id);
        return selectedSeats.some(s => String(s.id || s._id) === seatId);
    };

    const totalPrice = selectedSeats.reduce((sum, seat) => {
        const price = seat.price_tier === 'premium' ? 500 : 150;
        return sum + price;
    }, 0);

    const handleProceedToBook = async () => {
        if (selectedSeats.length === 0) return;

        try {
            const seatIds = selectedSeats.map(s => String(s.id || s._id));

            const res = await api.post('/api/book', {
                show_id: show.id || show._id,
                seat_ids: seatIds
            });

            // Navigate to confirmation page with booking data
            navigate('/booking-confirmation', {
                state: { bookingData: res.data }
            });
        } catch (err) {
            alert(err.response?.data?.detail || "Booking failed. Please try again.");
        }
    };

    return (
        <Container className="py-3">
            <Button variant="link" onClick={onBack} className="mb-3">
                ← Back to Shows
            </Button>

            <Card className="mb-4 shadow-sm">
                <Card.Body>
                    <h4>{show?.event?.title}</h4>
                    <p className="text-muted">
                        {new Date(show?.show_time).toLocaleString('en-IN')}
                    </p>
                    <p className="text-muted small">{show?.venue?.name}</p>
                </Card.Body>
            </Card>

            <div className="text-center mb-4">
                <div className="bg-dark text-white py-2 px-5 d-inline-block rounded fw-bold">SCREEN</div>
            </div>

            {loading ? (
                <div className="text-center py-5">
                    <Spinner animation="border" />
                    <p className="mt-3">Loading seats...</p>
                </div>
            ) : (
                <div className="mb-5">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(10, 1fr)',
                        gap: '8px',
                        maxWidth: '620px',
                        margin: '0 auto'
                    }}>
                        {seats.map((seat) => {
                            const selected = isSelected(seat);
                            return (
                                <Button
                                    key={seat.id || seat._id}
                                    variant={selected ? "success" : seat.status === "available" ? "outline-primary" : "secondary"}
                                    className="fw-bold"
                                    style={{ aspectRatio: '1 / 1', fontSize: '0.85rem' }}
                                    disabled={seat.status !== "available"}
                                    onClick={() => toggleSeat(seat)}
                                >
                                    {seat.seat_label}
                                </Button>
                            );
                        })}
                    </div>
                </div>
            )}

            <div className="d-flex justify-content-center gap-4 mb-4 flex-wrap">
                <div><Badge bg="outline-primary">Available</Badge></div>
                <div><Badge bg="success">Selected</Badge></div>
                <div><Badge bg="secondary">Booked</Badge></div>
            </div>

            {selectedSeats.length > 0 && (
                <Card className="shadow-sm mt-4">
                    <Card.Body>
                        <Row className="align-items-center">
                            <Col>
                                <h5>Selected Seats</h5>
                                <p className="fs-5 fw-bold text-primary mb-0">
                                    {selectedSeats.map(s => s.seat_label).join(", ")}
                                </p>
                            </Col>
                            <Col className="text-end">
                                <h5>Total</h5>
                                <p className="fs-4 fw-bold text-success mb-0">₹{totalPrice}</p>
                            </Col>
                        </Row>

                        <Button
                            variant="success"
                            size="lg"
                            className="w-100 mt-3"
                            onClick={handleProceedToBook}
                        >
                            Proceed to Book ({selectedSeats.length} seats)
                        </Button>
                    </Card.Body>
                </Card>
            )}
        </Container>
    );
}