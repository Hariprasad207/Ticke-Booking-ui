import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Card, Button } from 'react-bootstrap';

export default function BookingConfirmationPage({ user, onLogout }) {
    const location = useLocation();
    const navigate = useNavigate();
    const bookingData = location.state?.bookingData;

    if (!bookingData) {
        return (
            <Container className="py-5 text-center">
                <h4>No booking data found</h4>
                <Button variant="primary" onClick={() => navigate('/events')}>
                    Back to Events
                </Button>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <Card className="shadow-sm mx-auto" style={{ maxWidth: '500px' }}>
                <Card.Body className="text-center p-5">
                    <h2 className="text-success mb-4">✅ Booking Confirmed!</h2>

                    <div className="mb-4">
                        <img
                            src={`data:image/png;base64,${bookingData.qr_code}`}
                            alt="QR Code"
                            style={{ width: '260px', height: '260px', border: '10px solid #333', borderRadius: '12px' }}
                        />
                    </div>

                    <h5 className="mb-3">Your Ticket Details</h5>
                    <p><strong>Seats:</strong> {bookingData.seats.join(", ")}</p>
                    <p><strong>Total Amount:</strong> ₹{bookingData.total_amount}</p>
                    <p><strong>Booking ID:</strong> {bookingData.id}</p>

                    <Button variant="success" className="mt-4 w-100" onClick={() => navigate('/events')}>
                        Back to Events
                    </Button>
                </Card.Body>
            </Card>
        </Container>
    );
}