import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components/_assignment-card.scss';

const AssignmentCard = ({ assignment }) => {
    return (
        <div className={`assignment-card assignment-card--${assignment.difficulty.toLowerCase()}`}>
            <div className="assignment-card__header">
                <h3 className="assignment-card__title">{assignment.title}</h3>
                <span className={`assignment-card__badge assignment-card__badge--${assignment.difficulty.toLowerCase()}`}>
                    {assignment.difficulty}
                </span>
            </div>
            <p className="assignment-card__description">{assignment.description}</p>
            <Link to={`/assignment/${assignment._id}`} className="assignment-card__button">
                Attempt Assignment
            </Link>
        </div>
    );
};

export default AssignmentCard;
