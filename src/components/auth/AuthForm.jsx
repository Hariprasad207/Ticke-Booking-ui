import { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import api from '../../services/api';

export default function AuthForm({ isLogin, onSuccess }) {
    const [form, setForm] = useState({ fullName: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('danger');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            let res;

            if (isLogin) {
                const formData = new URLSearchParams();
                formData.append('username', form.email);
                formData.append('password', form.password);

                res = await api.post('/api/auth/login', formData, {
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
                });
            } else {
                res = await api.post('/api/auth/signup', {
                    email: form.email,
                    password: form.password,
                    full_name: form.fullName,
                });
            }

            const token = res.data.access_token;
            localStorage.setItem('token', token);
            onSuccess(token);

            setMessage(isLogin ? 'Login successful!' : 'Account created successfully!');
            setMessageType('success');
        } catch (err) {
            console.error(err);
            let errorMsg = 'Something went wrong';

            if (err.response?.data?.detail) {
                if (typeof err.response.data.detail === 'string') {
                    errorMsg = err.response.data.detail;
                } else if (Array.isArray(err.response.data.detail)) {
                    errorMsg = err.response.data.detail.map(item => item.msg || item).join(', ');
                }
            }

            setMessage(errorMsg);
            setMessageType('danger');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form onSubmit={handleSubmit}>
            {!isLogin && (
                <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter full name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        required
                    />
                </Form.Group>
            )}

            <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                    type="email"
                    placeholder="Enter email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                />
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                    type="password"
                    placeholder="Enter password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required
                />
            </Form.Group>

            <Button
                variant="primary"
                type="submit"
                disabled={loading}
                className="w-100 py-3"
            >
                {loading ? 'Please wait...' : isLogin ? 'Login' : 'Sign Up'}
            </Button>

            {message && <Alert variant={messageType} className="mt-3">{message}</Alert>}
        </Form>
    );
}