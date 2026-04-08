import { useState } from 'react';
import AuthForm from '../components/auth/AuthForm';

function Home({ onAuthSuccess }) {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center p-4">
            <div className="auth-container">
                <h1 className="text-center display-5 fw-bold mb-2">
                    {isLogin ? 'Login' : 'Create Account'}
                </h1>

                <p className="text-center text-muted mb-4">
                    Ticket Booking System - Phase 1
                </p>

                <AuthForm isLogin={isLogin} onSuccess={onAuthSuccess} />

                <p className="text-center mt-4 text-muted">
                    {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
                    <span
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-primary fw-semibold"
                        style={{ cursor: 'pointer' }}
                    >
                        {isLogin ? 'Sign up' : 'Login'}
                    </span>
                </p>
            </div>
        </div>
    );
}

export default Home;