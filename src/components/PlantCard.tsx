// Question 5
import React from 'react';
import type { Plant } from '../types';

interface PlantCardProps {
  plant: Plant;
}

const PlantCard: React.FC<PlantCardProps> = ({ plant }) => {
  return (
    <div className="card mt-3">
      <div className="card-body">
        <h2 className="card-title">
          {plant.name} <small className="text-muted">({plant.scientific})</small>
        </h2>
        <p className="card-text">{plant.description}</p>
        
        <div className="mb-3">
            <span className="badge bg-secondary me-2">{plant.difficulty}</span>
            {plant.rarity && <span className="badge bg-warning text-dark">{plant.rarity}</span>}
        </div>

        <div className="row mb-3">
            <div className="col">
                <strong>Light</strong><br/>
                {/*Emojis as simple icons */}
                ☀️ {plant.light}
            </div>
            <div className="col">
                <strong>Water</strong><br/>
                💧💧 {plant.water}
            </div>
        </div>

        <div className="d-grid gap-2 d-md-block">
            <button className="btn btn-outline-primary me-2" disabled>View</button>
            <button className="btn btn-outline-success" disabled>Buy (UI-only)</button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;