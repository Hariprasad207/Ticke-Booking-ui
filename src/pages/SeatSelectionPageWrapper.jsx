import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import SeatSelectionPage from './SeatSelectionPage';
import api from '../services/api';

export default function SeatSelectionPageWrapper({ user, onLogout }) {
    const { showId } = useParams();
    const navigate = useNavigate();
    const [show, setShow] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log("Seat Page opened with showId =", showId);
        if (showId) fetchShow();
    }, [showId]);

    const fetchShow = async () => {
        try {
            // Directly fetch the specific show by ID instead of loading all shows
            const res = await api.get(`/api/shows/${showId}`);
            console.log("Show found successfully");
            setShow(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to load show");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center py-5">Loading show details...</div>;
    if (error) return <div className="text-center py-5 text-danger">{error}</div>;

    return <SeatSelectionPage show={show} onBack={() => navigate('/events')} onProceedToBook={() => { }} />;
}