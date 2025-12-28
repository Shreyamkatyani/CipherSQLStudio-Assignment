import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AssignmentCard from '../components/AssignmentCard';
import '../styles/pages/_home.scss';

const Home = () => {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAssignments = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/assignments');
                setAssignments(res.data);
            } catch (err) {
                console.error('Error fetching assignments:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchAssignments();
    }, []);

    if (loading) return <div className="loader">Loading assignments...</div>;

    return (
        <div className="home-page">
            <div className="container">
                <h2 className="home-page__title">Available Assignments</h2>
                <div className="assignment-grid">
                    {assignments.map((assignment) => (
                        <AssignmentCard key={assignment._id} assignment={assignment} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
