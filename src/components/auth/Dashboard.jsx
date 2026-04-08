import { Button, Card, Container } from 'react-bootstrap';

export default function Dashboard({ user, onLogout }) {
    return (
        <Container className="min-vh-100 d-flex align-items-center justify-content-center">
            <Card style={{ width: '420px' }} className="shadow">
                <Card.Body className="text-center p-5">
                    <h1 className="display-5 fw-bold text-primary">Welcome back!</h1>
                    <h4 className="text-muted mt-2">{user?.full_name}</h4>

                    <Card className="mt-4 bg-light">
                        <Card.Body>
                            <p><strong>Email:</strong> {user?.email}</p>
                            <p><strong>Role:</strong> {user?.role}</p>
                            <p><strong>User ID:</strong> {user?.id}</p>
                        </Card.Body>
                    </Card>

                    <Button
                        variant="danger"
                        size="lg"
                        className="w-100 mt-4"
                        onClick={onLogout}
                    >
                        Logout
                    </Button>
                </Card.Body>
            </Card>
        </Container>
    );
}