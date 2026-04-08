import { useState, useEffect } from 'react';
import { Container, Tabs, Tab, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import api from '../services/api';

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState('event');
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('success');
    const [loading, setLoading] = useState(false);

    // Lists for dropdowns
    const [events, setEvents] = useState([]);
    const [venues, setVenues] = useState([]);

    // Form States
    const [eventForm, setEventForm] = useState({
        title: '',
        description: '',
        category: 'movie',
        duration_minutes: 120,
        cast: ''
    });

    const [venueForm, setVenueForm] = useState({
        name: '',
        location: '',
        capacity: 200,
        facilities: ''
    });

    const [showForm, setShowForm] = useState({
        event_id: '',
        venue_id: '',
        show_time: '',
        price_standard: 150,
        price_premium: 500
    });

    // Fetch Events and Venues when page loads
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [eventsRes, venuesRes] = await Promise.all([
                    api.get('/api/events'),
                    api.get('/api/venues')
                ]);
                setEvents(eventsRes.data);
                setVenues(venuesRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    const handleSubmit = async (type) => {
        setLoading(true);
        setMessage('');

        try {
            if (type === 'event') {
                await api.post('/api/events', {
                    ...eventForm,
                    cast: eventForm.cast ? eventForm.cast.split(',').map(s => s.trim()) : []
                });
                setMessage('Event created successfully');
            }
            else if (type === 'venue') {
                await api.post('/api/venues', {
                    ...venueForm,
                    facilities: venueForm.facilities ? venueForm.facilities.split(',').map(s => s.trim()) : []
                });
                setMessage('Venue created successfully');
            }
            else if (type === 'show') {
                await api.post('/api/shows', {
                    event_id: showForm.event_id,
                    venue_id: showForm.venue_id,
                    show_time: showForm.show_time,
                    price_tiers: {
                        standard: Number(showForm.price_standard),
                        premium: Number(showForm.price_premium)
                    },
                    total_seats: 100
                });
                setMessage('Show created successfully');
            }
            setMessageType('success');
        } catch (err) {
            const msg = err.response?.data?.detail || 'Failed to create';
            setMessage(msg);
            setMessageType('danger');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="py-5">
            <h1 className="text-center mb-4">Admin Dashboard</h1>

            {message && <Alert variant={messageType} className="mb-4">{message}</Alert>}

            <Tabs activeKey={activeTab} onSelect={setActiveTab} className="mb-4">

                {/* Add Event */}
                <Tab eventKey="event" title="Add Event">
                    <Card>
                        <Card.Body>
                            <Form>
                                <Form.Group className="mb-3">
                                    <Form.Label>Title</Form.Label>
                                    <Form.Control value={eventForm.title} onChange={e => setEventForm({ ...eventForm, title: e.target.value })} required />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Description</Form.Label>
                                    <Form.Control as="textarea" value={eventForm.description} onChange={e => setEventForm({ ...eventForm, description: e.target.value })} />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label>Category</Form.Label>
                                    <Form.Select value={eventForm.category} onChange={e => setEventForm({ ...eventForm, category: e.target.value })}>
                                        <option value="movie">Movie</option>
                                        <option value="concert">Concert</option>
                                        <option value="sports">Sports</option>
                                        <option value="event">Event</option>
                                    </Form.Select>
                                </Form.Group>
                                <Button variant="primary" onClick={() => handleSubmit('event')} disabled={loading}>
                                    {loading ? 'Creating...' : 'Create Event'}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Tab>

                {/* Add Venue */}
                <Tab eventKey="venue" title="Add Venue">
                    <Card>
                        <Card.Body>
                            <Form>
                                <Form.Group className="mb-3"><Form.Label>Name</Form.Label><Form.Control value={venueForm.name} onChange={e => setVenueForm({ ...venueForm, name: e.target.value })} /></Form.Group>
                                <Form.Group className="mb-3"><Form.Label>Location</Form.Label><Form.Control value={venueForm.location} onChange={e => setVenueForm({ ...venueForm, location: e.target.value })} /></Form.Group>
                                <Form.Group className="mb-3"><Form.Label>Capacity</Form.Label><Form.Control type="number" value={venueForm.capacity} onChange={e => setVenueForm({ ...venueForm, capacity: e.target.value })} /></Form.Group>
                                <Button variant="primary" onClick={() => handleSubmit('venue')} disabled={loading}>
                                    {loading ? 'Creating...' : 'Create Venue'}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Tab>

                {/* Add Show - With Dropdowns */}
                <Tab eventKey="show" title="Add Show">
                    <Card>
                        <Card.Body>
                            <Form>
                                <Form.Group className="mb-3">
                                    <Form.Label>Select Event</Form.Label>
                                    <Form.Select value={showForm.event_id} onChange={e => setShowForm({ ...showForm, event_id: e.target.value })}>
                                        <option value="">-- Select Event --</option>
                                        {events.map(event => (
                                            <option key={event.id || event._id} value={event.id || event._id}>
                                                {event.title}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Select Venue</Form.Label>
                                    <Form.Select value={showForm.venue_id} onChange={e => setShowForm({ ...showForm, venue_id: e.target.value })}>
                                        <option value="">-- Select Venue --</option>
                                        {venues.map(venue => (
                                            <option key={venue.id || venue._id} value={venue.id || venue._id}>
                                                {venue.name} ({venue.location})
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Show Time</Form.Label>
                                    <Form.Control type="datetime-local" value={showForm.show_time} onChange={e => setShowForm({ ...showForm, show_time: e.target.value })} />
                                </Form.Group>

                                <Button variant="primary" onClick={() => handleSubmit('show')} disabled={loading}>
                                    {loading ? 'Creating...' : 'Create Show'}
                                </Button>
                            </Form>
                        </Card.Body>
                    </Card>
                </Tab>
            </Tabs>
        </Container>
    );
}